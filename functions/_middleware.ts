/**
 * Cloudflare Pages Middleware for Markdown Content Negotiation
 * Enables the "Markdown for Agents" standard at the edge for rymthos.dev
 *
 * Requirements:
 * - When Accept includes 'text/markdown', returns markdown representation
 * - Content-Type: text/markdown; charset=utf-8
 * - HTML remains default for standard browser requests
 * - Includes x-markdown-tokens header with estimated token count
 * - Includes Vary: Accept for edge/CDN cache safety
 *
 * See: https://isitagentready.com/.well-known/agent-skills/markdown-negotiation/SKILL.md
 * See: https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/
 */

import {
  HOME_MARKDOWN,
  SERVICES_MARKDOWN,
  LLMS_TXT,
  LLMS_FULL_TXT,
  ESTIMATED_ORIGINAL_HTML_TOKENS,
  LINK_HEADER_VALUE,
  estimateTokens,
} from '../src/content/siteMarkdown.ts';
import {
  API_CATALOG,
  OPENAPI_SPEC_MAIN,
  OPENAPI_SPEC_LEAD,
  OPENAPI_SPEC_AUDIT,
  API_DOCS_HTML,
  API_DOCS_MARKDOWN,
} from '../src/content/apiCatalog.ts';

interface EventContext {
  request: Request;
  next: (input?: Request | string, init?: RequestInit) => Promise<Response>;
}

export async function onRequest(context: EventContext): Promise<Response> {
  const request = context.request;
  const method = request.method.toUpperCase();
  const acceptHeader = request.headers.get('Accept') || '';
  const url = new URL(request.url);
  const pathname = url.pathname.toLowerCase().replace(/\/$/, '') || '/';

  // Handle CORS preflight for API and well-known endpoints
  if (
    method === 'OPTIONS' &&
    (pathname.startsWith('/api') || pathname.startsWith('/.well-known'))
  ) {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, HEAD, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept, x-visitor-token',
        'Access-Control-Max-Age': '86400',
      },
    });
  }

  // Canonical Sitemap Redirects for common auto-discovery probes (eliminates soft-404)
  if (
    pathname === '/sitemap_index.xml' ||
    pathname === '/wp-sitemap.xml' ||
    pathname === '/sitemap.txt'
  ) {
    return Response.redirect(new URL('/sitemap.xml', request.url).toString(), 301);
  }

  // 1. RFC 9727 API Catalog endpoint
  if (pathname === '/.well-known/api-catalog' || pathname === '/.well-known/api-catalog.json') {
    const catalogHeaders: Record<string, string> = {
      'Content-Type': 'application/linkset+json',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      Vary: 'Accept',
      Link: '</api/openapi.json>; rel="service-desc"; type="application/json", </docs/api>; rel="service-doc"; type="text/html", <https://www.rfc-editor.org/info/rfc9727>; rel="profile"',
    };

    if (method === 'HEAD') {
      return new Response(null, { status: 200, headers: catalogHeaders });
    }

    return new Response(JSON.stringify(API_CATALOG, null, 2), {
      status: 200,
      headers: catalogHeaders,
    });
  }

  // 2. Health & Status Probes
  if (pathname === '/api/health') {
    const healthBody = JSON.stringify(
      {
        status: 'ok',
        healthy: true,
        service: 'rymthos-dev',
        version: '1.0.0',
        timestamp: new Date().toISOString(),
        services: {
          leadPipeline: 'operational',
          webAudit: 'operational',
        },
      },
      null,
      2
    );
    return new Response(method === 'HEAD' ? null : healthBody, {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-cache',
      },
    });
  }

  if (pathname === '/api/lead-pipeline/health' || pathname === '/api/lead/health') {
    return new Response(
      method === 'HEAD'
        ? null
        : JSON.stringify({ status: 'ok', healthy: true, service: 'lead-pipeline' }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );
  }

  if (pathname === '/api/web-audit/health' || pathname === '/api/audit/health') {
    return new Response(
      method === 'HEAD'
        ? null
        : JSON.stringify({ status: 'ok', healthy: true, service: 'web-audit' }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
        },
      }
    );
  }

  // 3. OpenAPI Specifications
  if (pathname === '/api/openapi.json') {
    return new Response(method === 'HEAD' ? null : JSON.stringify(OPENAPI_SPEC_MAIN, null, 2), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  }

  if (pathname === '/api/openapi-lead.json') {
    return new Response(method === 'HEAD' ? null : JSON.stringify(OPENAPI_SPEC_LEAD, null, 2), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  }

  if (pathname === '/api/openapi-audit.json') {
    return new Response(method === 'HEAD' ? null : JSON.stringify(OPENAPI_SPEC_AUDIT, null, 2), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  }

  // 4. API Documentation
  if (
    pathname === '/docs/api' ||
    pathname === '/docs/api.html' ||
    pathname === '/docs/lead-pipeline' ||
    pathname === '/docs/web-audit'
  ) {
    if (acceptHeader.includes('text/markdown') || pathname.endsWith('.md')) {
      const tokens = estimateTokens(API_DOCS_MARKDOWN);
      return new Response(API_DOCS_MARKDOWN, {
        status: 200,
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          Vary: 'Accept',
          'x-markdown-tokens': String(tokens),
          'Content-Signal': 'search=yes, ai-input=yes, ai-train=no',
          'Access-Control-Allow-Origin': '*',
        },
      });
    }

    return new Response(API_DOCS_HTML, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        Vary: 'Accept',
        'Access-Control-Allow-Origin': '*',
      },
    });
  }

  // 5. Markdown for Agents Content Negotiation
  const wantsMarkdown =
    acceptHeader.toLowerCase().includes('text/markdown') ||
    acceptHeader.toLowerCase().includes('text/x-markdown') ||
    acceptHeader.toLowerCase().includes('application/markdown') ||
    pathname.endsWith('.md');

  if (wantsMarkdown) {
    let body = HOME_MARKDOWN.trim();

    if (
      pathname === '/services' ||
      pathname === '/services.html' ||
      pathname === '/services.md' ||
      pathname === '/#/services'
    ) {
      body = SERVICES_MARKDOWN.trim();
    } else if (pathname === '/llms.txt') {
      body = LLMS_TXT.trim();
    } else if (pathname === '/llms-full.txt') {
      body = LLMS_FULL_TXT.trim();
    } else if (
      pathname === '/' ||
      pathname === '/index.html' ||
      pathname === '/index.md' ||
      pathname === ''
    ) {
      body = HOME_MARKDOWN.trim();
    }

    const markdownTokens = estimateTokens(body);

    const mdHeaders: Record<string, string> = {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
      Link: LINK_HEADER_VALUE,
      'x-markdown-tokens': String(markdownTokens),
      'x-original-tokens': String(ESTIMATED_ORIGINAL_HTML_TOKENS),
      'Content-Signal': 'search=yes, ai-input=yes, ai-train=no',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      'Access-Control-Allow-Origin': '*',
    };

    if (method === 'HEAD') {
      return new Response(null, {
        status: 200,
        headers: mdHeaders,
      });
    }

    return new Response(body, {
      status: 200,
      headers: mdHeaders,
    });
  }

  // 6. Pass through to static assets / SPA with RFC 8288 & RFC 9727 discovery header
  const response = await context.next();

  const newHeaders = new Headers(response.headers);
  const existingVary = newHeaders.get('Vary');
  if (!existingVary) {
    newHeaders.set('Vary', 'Accept');
  } else if (!existingVary.includes('Accept')) {
    newHeaders.set('Vary', `${existingVary}, Accept`);
  }

  if (!newHeaders.has('Content-Signal')) {
    newHeaders.set('Content-Signal', 'search=yes, ai-input=yes, ai-train=no');
  }

  // Baseline hardening for every HTML/static response. CSP is intentionally
  // not set here: the app inlines its own scripts/styles and loads fonts as
  // data URIs in the single-file preview, so a strict policy would need
  // per-deploy nonces to be safe.
  const hardening: Record<string, string> = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  };
  for (const [k, v] of Object.entries(hardening)) {
    if (!newHeaders.has(k)) newHeaders.set(k, v);
  }

  // Advertise machine-readable discovery links per RFC 8288 & RFC 9727
  const existingLink = newHeaders.get('Link');
  const agentLinks = [
    '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
    '</api/openapi.json>; rel="service-desc"; type="application/json"',
    '</llms.txt>; rel="service-doc"; type="text/plain"',
    '</index.md>; rel="describedby"; type="text/markdown"',
  ];

  if (!existingLink) {
    newHeaders.set('Link', agentLinks.join(', '));
  } else {
    const toAdd = agentLinks.filter((l) => {
      const relMatch = l.match(/rel="([^"]+)"/);
      return relMatch ? !existingLink.includes(`rel="${relMatch[1]}"`) : true;
    });
    if (toAdd.length > 0) {
      newHeaders.set('Link', `${existingLink}, ${toAdd.join(', ')}`);
    }
  }

  // HTML metadata (title, canonical, Open Graph, JSON-LD) is generated at build
  // time by vite-react-ssg, so no edge rewriting is needed here.
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: newHeaders,
  });
}
