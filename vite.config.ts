import path from 'path';
import { fileURLToPath } from 'url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import type { ViteReactSSGOptions } from 'vite-react-ssg';
import {
  getMarkdownRepresentation,
  ESTIMATED_ORIGINAL_HTML_TOKENS,
  LINK_HEADER_VALUE,
} from './src/content/siteMarkdown';

import {
  API_CATALOG,
  OPENAPI_SPEC_MAIN,
  OPENAPI_SPEC_LEAD,
  OPENAPI_SPEC_AUDIT,
  API_DOCS_HTML,
  API_DOCS_MARKDOWN,
} from './src/content/apiCatalog';
import { LANDING_PAGE_PATHS } from './src/content/landingPages';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function apiDiscoveryAndNegotiationPlugin(): Plugin {
  const handleNegotiation = (req: any, res: any, next: any) => {
    const accept = (req.headers && req.headers['accept']) || '';
    const rawUrl = req.url || '/';
    const [pathname] = rawUrl.split('?');
    const method = (req.method || 'GET').toUpperCase();

    // CORS headers for API and well-known paths
    if (pathname.startsWith('/api') || pathname.startsWith('/.well-known')) {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, HEAD, OPTIONS');
      res.setHeader(
        'Access-Control-Allow-Headers',
        'Content-Type, Authorization, Accept, x-visitor-token'
      );

      if (method === 'OPTIONS') {
        res.statusCode = 204;
        res.end();
        return;
      }
    }

    // 1. RFC 9727 API Catalog
    if (pathname === '/.well-known/api-catalog' || pathname === '/.well-known/api-catalog.json') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/linkset+json');
      res.setHeader('Vary', 'Accept');
      res.setHeader('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
      res.setHeader(
        'Link',
        '</api/openapi.json>; rel="service-desc"; type="application/json", </docs/api>; rel="service-doc"; type="text/html", <https://www.rfc-editor.org/info/rfc9727>; rel="profile"'
      );
      if (method === 'HEAD') {
        res.end();
        return;
      }
      res.end(JSON.stringify(API_CATALOG, null, 2));
      return;
    }

    // 2. Health & Status Probes
    if (pathname === '/api/health') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      if (method === 'HEAD') {
        res.end();
        return;
      }
      res.end(
        JSON.stringify(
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
        )
      );
      return;
    }

    if (pathname === '/api/lead-pipeline/health' || pathname === '/api/lead/health') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      if (method === 'HEAD') {
        res.end();
        return;
      }
      res.end(JSON.stringify({ status: 'ok', healthy: true, service: 'lead-pipeline' }));
      return;
    }

    if (pathname === '/api/web-audit/health' || pathname === '/api/audit/health') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      if (method === 'HEAD') {
        res.end();
        return;
      }
      res.end(JSON.stringify({ status: 'ok', healthy: true, service: 'web-audit' }));
      return;
    }

    // 3. OpenAPI Specifications
    if (pathname === '/api/openapi.json') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      if (method === 'HEAD') {
        res.end();
        return;
      }
      res.end(JSON.stringify(OPENAPI_SPEC_MAIN, null, 2));
      return;
    }

    if (pathname === '/api/openapi-lead.json') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      if (method === 'HEAD') {
        res.end();
        return;
      }
      res.end(JSON.stringify(OPENAPI_SPEC_LEAD, null, 2));
      return;
    }

    if (pathname === '/api/openapi-audit.json') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      if (method === 'HEAD') {
        res.end();
        return;
      }
      res.end(JSON.stringify(OPENAPI_SPEC_AUDIT, null, 2));
      return;
    }

    // 4. API Documentation
    if (
      pathname === '/docs/api' ||
      pathname === '/docs/api.html' ||
      pathname === '/docs/lead-pipeline' ||
      pathname === '/docs/web-audit'
    ) {
      if (accept.includes('text/markdown') || pathname.endsWith('.md')) {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
        res.setHeader('Vary', 'Accept');
        res.setHeader('x-markdown-tokens', '850');
        res.setHeader('Content-Signal', 'search=yes, ai-input=yes, ai-train=no');
        res.end(API_DOCS_MARKDOWN);
        return;
      }
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Vary', 'Accept');
      res.end(API_DOCS_HTML);
      return;
    }

    // Ignore Vite internal requests, static assets, and images
    if (
      pathname.startsWith('/@') ||
      pathname.startsWith('/node_modules') ||
      /\.(js|ts|tsx|jsx|css|json|svg|png|jpg|jpeg|webp|ico|woff|woff2)(\?.*)?$/.test(pathname)
    ) {
      return next();
    }

    // 5. Markdown Content Negotiation
    if (typeof accept === 'string' && accept.includes('text/markdown')) {
      const { markdown, tokens } = getMarkdownRepresentation(pathname);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
      res.setHeader('Vary', 'Accept');
      res.setHeader('Link', LINK_HEADER_VALUE);
      res.setHeader('x-markdown-tokens', String(tokens));
      res.setHeader('x-original-tokens', String(ESTIMATED_ORIGINAL_HTML_TOKENS));
      res.setHeader('Content-Signal', 'search=yes, ai-input=yes, ai-train=no');
      res.setHeader('Access-Control-Allow-Origin', '*');
      if (method === 'HEAD') {
        res.end();
        return;
      }
      res.end(markdown);
      return;
    }

    // 6. Homepage & HTML Agent Discovery Headers (RFC 8288 & RFC 9727)
    if (
      pathname === '/' ||
      pathname === '/index.html' ||
      pathname === '' ||
      !pathname.includes('.')
    ) {
      res.setHeader('Link', LINK_HEADER_VALUE);
      res.setHeader('Vary', 'Accept');
      res.setHeader('Content-Signal', 'search=yes, ai-input=yes, ai-train=no');
      if (method === 'HEAD') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end();
        return;
      }
    }

    next();
  };

  // Hashed build output never changes in place, so it can be cached forever.
  // Cloudflare Pages gets this from public/_headers; `vite preview` needs it
  // set explicitly, otherwise every reload re-downloads the whole bundle.
  const previewCacheHeaders = (req: any, res: any, next: any) => {
    const pathname = (req.url || '/').split('?')[0];
    if (pathname.startsWith('/assets/') || pathname.startsWith('/fonts/')) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    }
    next();
  };

  return {
    name: 'vite-api-discovery-negotiation',
    configureServer(server) {
      server.middlewares.use(handleNegotiation);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleNegotiation);
      server.middlewares.use(previewCacheHeaders);
    },
  };
}


/**
 * Search Console / Bing verification tags are injected from env so the source
 * never ships a placeholder. Set VITE_GOOGLE_SITE_VERIFICATION and/or
 * VITE_BING_SITE_VERIFICATION in the deploy environment.
 */
function verificationTagsPlugin(): Plugin {
  return {
    name: 'seo-verification-tags',
    transformIndexHtml(html) {
      const tags: string[] = [];
      const g = (process.env.VITE_GOOGLE_SITE_VERIFICATION || '').trim();
      const b = (process.env.VITE_BING_SITE_VERIFICATION || '').trim();
      if (g) tags.push(`<meta name="google-site-verification" content="${g}" />`);
      if (b) tags.push(`<meta name="msvalidate.01" content="${b}" />`);
      return html.replace('<!--SEO_VERIFICATION-->', tags.join('\n    '));
    },
  };
}

const ssgOptions: ViteReactSSGOptions = {
  entry: 'src/main.tsx',
  includedRoutes: (paths) => [...new Set([...paths, ...LANDING_PAGE_PATHS])],
  dirStyle: 'nested',
  script: 'defer',
  formatting: 'none',
};

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), apiDiscoveryAndNegotiationPlugin(), verificationTagsPlugin()],
  ssgOptions,
  optimizeDeps: {
    // Only the real app entries. Without this, the dev dependency scanner crawls every
    // *.html in the repo (email templates, generated API docs) and aborts pre-bundling.
    entries: ['index.html', 'preview.html'],
  },
  build: {
    rollupOptions: {
      // Only split the browser bundle. The SSR build keeps React external.
      output: isSsrBuild
        ? {}
        : {
            manualChunks: {
              'react-vendor': ['react', 'react-dom', 'react-router-dom'],
              motion: ['framer-motion'],
              icons: ['lucide-react'],
            },
          },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    host: '0.0.0.0',
    // Allow proxied preview hosts (e.g. *.e2b.app sandboxes) to reach the dev server.
    allowedHosts: true,
    hmr: {
      // The preview is served over HTTPS on a proxied domain, so HMR must use wss/443.
      clientPort: 443,
      protocol: 'wss',
    },
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
}));
