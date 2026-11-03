/**
 * RFC 9727 API Catalog & OpenAPI 3.1 Specifications for Rymthos Dev
 * https://www.rfc-editor.org/rfc/rfc9727
 * https://isitagentready.com/.well-known/agent-skills/api-catalog/SKILL.md
 */

export interface LinkTarget {
  href: string;
  type?: string;
  title?: string;
}

export interface ApiCatalogEntry {
  anchor: string;
  'service-desc'?: LinkTarget[];
  'service-doc'?: LinkTarget[];
  status?: LinkTarget[];
  'service-meta'?: LinkTarget[];
}

export interface ApiCatalog {
  linkset: ApiCatalogEntry[];
}

export const API_CATALOG: ApiCatalog = {
  linkset: [
    {
      anchor: 'https://rymthos.dev/api',
      'service-desc': [
        {
          href: 'https://rymthos.dev/api/openapi.json',
          type: 'application/json',
          title: 'OpenAPI 3.1 Specification for Rymthos Dev Studio APIs',
        },
      ],
      'service-doc': [
        {
          href: 'https://rymthos.dev/docs/api',
          type: 'text/html',
          title: 'Rymthos Dev API Documentation',
        },
        {
          href: 'https://rymthos.dev/llms-full.txt',
          type: 'text/plain',
          title: 'Comprehensive Agent & Machine Context Document',
        },
      ],
      status: [
        {
          href: 'https://rymthos.dev/api/health',
          type: 'application/json',
          title: 'Studio API Health and Operational Status',
        },
      ],
    },
    {
      anchor: 'https://rymthos.dev/api/lead-pipeline',
      'service-desc': [
        {
          href: 'https://rymthos.dev/api/openapi-lead.json',
          type: 'application/json',
          title: 'Lead Intake & AI Project Triage API Specification',
        },
      ],
      'service-doc': [
        {
          href: 'https://rymthos.dev/docs/lead-pipeline',
          type: 'text/html',
          title: 'Lead Intake Pipeline Guide & Schema',
        },
      ],
      status: [
        {
          href: 'https://rymthos.dev/api/lead-pipeline/health',
          type: 'application/json',
          title: 'Lead Pipeline Edge Function Health',
        },
      ],
    },
    {
      anchor: 'https://rymthos.dev/api/web-audit',
      'service-desc': [
        {
          href: 'https://rymthos.dev/api/openapi-audit.json',
          type: 'application/json',
          title: 'Web Diagnostic & UI/UX Audit API Specification',
        },
      ],
      'service-doc': [
        {
          href: 'https://rymthos.dev/docs/web-audit',
          type: 'text/html',
          title: 'Web Audit Diagnostic Engine Documentation',
        },
      ],
      status: [
        {
          href: 'https://rymthos.dev/api/web-audit/health',
          type: 'application/json',
          title: 'Web Audit Edge Function Health',
        },
      ],
    },
  ],
};

export const OPENAPI_SPEC_MAIN = {
  openapi: '3.1.0',
  info: {
    title: 'Rymthos Dev API Suite',
    description:
      'Public APIs for automated discovery, client project inquiries, AI triage, and real-time website UI/UX diagnostics provided by Rymthos Dev (https://rymthos.dev). Founded by Md. Billal Hossain.',
    version: '1.0.0',
    contact: {
      name: 'Md. Billal Hossain',
      email: 'contact@rymthos.dev',
      url: 'https://rymthos.dev',
    },
  },
  servers: [
    {
      url: 'https://rymthos.dev',
      description: 'Production Edge Gateway',
    },
    {
      url: 'https://your-project-ref.supabase.co/functions/v1',
      description: 'Direct Supabase Edge Runtime',
    },
  ],
  paths: {
    '/.well-known/api-catalog': {
      get: {
        summary: 'RFC 9727 API Catalog Discovery Document',
        description:
          'Returns the machine-readable RFC 9727 linkset catalog listing all available APIs.',
        operationId: 'getApiCatalog',
        responses: {
          '200': {
            description: 'API Catalog in RFC 9264 Linkset format',
            content: {
              'application/linkset+json': {
                schema: {
                  type: 'object',
                  properties: {
                    linkset: {
                      type: 'array',
                      items: { type: 'object' },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/health': {
      get: {
        summary: 'System Health Check',
        description: 'Returns real-time operational status for all Rymthos Dev public services.',
        operationId: 'getHealth',
        responses: {
          '200': {
            description: 'Health status report',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'ok' },
                    healthy: { type: 'boolean', example: true },
                    service: { type: 'string', example: 'rymthos-dev' },
                    timestamp: { type: 'string', format: 'date-time' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/lead-pipeline': {
      post: {
        summary: 'Submit Client Project Inquiry / Lead',
        description:
          'Ingests a project inquiry, executes AI triage via DeepSeek V4 Flash, records the lead in Supabase PostgreSQL, and triggers instant founder alerts.',
        operationId: 'submitLead',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'email', 'message'],
                properties: {
                  name: { type: 'string', maxLength: 200, example: 'Jane Doe' },
                  email: { type: 'string', format: 'email', example: 'jane@example.com' },
                  type: { type: 'string', example: 'Full-Stack Web App' },
                  budget: { type: 'string', example: '$999 (Scale Plan)' },
                  message: {
                    type: 'string',
                    maxLength: 5000,
                    example: 'Need a custom Next.js SaaS with Stripe integration.',
                  },
                  source: { type: 'string', example: 'api' },
                  company: {
                    type: 'string',
                    description: 'Honeypot field — bots must leave blank',
                  },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Lead received and processed successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    ok: { type: 'boolean', example: true },
                    lead_id: { type: 'string', format: 'uuid' },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Validation error (missing required fields or invalid email)',
          },
          '429': {
            description: 'Rate limit exceeded (max 5 submissions per hour)',
          },
        },
      },
    },
    '/api/web-audit': {
      post: {
        summary: 'Run Real-time Website UI/UX & Diagnostic Audit',
        description:
          'Scans target website for performance, accessibility, SEO, security headers, mobile ergonomics, and heuristic scoring.',
        operationId: 'runWebAudit',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['url'],
                properties: {
                  url: { type: 'string', format: 'uri', example: 'https://example.com' },
                  visitor_token: { type: 'string' },
                  locale: { type: 'string', example: 'en' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Diagnostic audit telemetry and scoring results',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    score: { type: 'number', minimum: 0, maximum: 100 },
                    summary: { type: 'string' },
                    metrics: { type: 'object' },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Invalid or blocked domain/IP address',
          },
          '429': {
            description: 'Rate limit exceeded (2 audits per 24 hours)',
          },
        },
      },
    },
  },
};

export const OPENAPI_SPEC_LEAD = {
  openapi: '3.1.0',
  info: {
    title: 'Rymthos Dev — Lead Intake & AI Triage API',
    description:
      'API for submitting client project inquiries, AI triage, and founder notifications.',
    version: '1.0.0',
  },
  servers: [
    { url: 'https://rymthos.dev/api/lead-pipeline' },
    { url: 'https://your-project-ref.supabase.co/functions/v1/lead-pipeline' },
  ],
  paths: {
    '/': {
      post: OPENAPI_SPEC_MAIN.paths['/api/lead-pipeline'].post,
      get: {
        summary: 'Lead Pipeline Health Probe',
        responses: {
          '200': { description: 'Service operational' },
        },
      },
    },
    '/health': {
      get: {
        summary: 'Health Probe',
        responses: {
          '200': { description: 'Service operational' },
        },
      },
    },
  },
};

export const OPENAPI_SPEC_AUDIT = {
  openapi: '3.1.0',
  info: {
    title: 'Rymthos Dev — Web Diagnostic & UI/UX Audit API',
    description: 'Real-time website diagnostic scanner and UI/UX performance telemetry.',
    version: '1.0.0',
  },
  servers: [
    { url: 'https://rymthos.dev/api/web-audit' },
    { url: 'https://your-project-ref.supabase.co/functions/v1/web-audit' },
  ],
  paths: {
    '/': {
      post: OPENAPI_SPEC_MAIN.paths['/api/web-audit'].post,
      get: {
        summary: 'Web Audit Health Probe',
        responses: {
          '200': { description: 'Service operational' },
        },
      },
    },
    '/health': {
      get: {
        summary: 'Health Probe',
        responses: {
          '200': { description: 'Service operational' },
        },
      },
    },
  },
};

export const API_DOCS_MARKDOWN = `# Rymthos Dev API Documentation

Welcome to the automated discovery and developer documentation for **Rymthos Dev**.

- **API Catalog (RFC 9727)**: \`https://rymthos.dev/.well-known/api-catalog\`
- **OpenAPI 3.1 Specification**: \`https://rymthos.dev/api/openapi.json\`
- **System Health Endpoint**: \`https://rymthos.dev/api/health\`

---

## 1. Lead Intake & Project Inquiry API

**Endpoint**: \`POST https://rymthos.dev/api/lead-pipeline\`

### Request Body (JSON)
\`\`\`json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "type": "Full-Stack Web App",
  "budget": "$999 (Scale Plan)",
  "message": "Building a custom SaaS platform in React and Supabase.",
  "source": "api"
}
\`\`\`

### Health Endpoint
\`GET https://rymthos.dev/api/lead-pipeline/health\` returns \`{"status": "ok", "service": "lead-pipeline"}\`.

---

## 2. Website Diagnostic & UI/UX Audit API

**Endpoint**: \`POST https://rymthos.dev/api/web-audit\`

### Request Body (JSON)
\`\`\`json
{
  "url": "https://example.com",
  "locale": "en"
}
\`\`\`

### Health Endpoint
\`GET https://rymthos.dev/api/web-audit/health\` returns \`{"status": "ok", "service": "web-audit"}\`.

---

## Contact & Founder
- **Founder**: Md. Billal Hossain
- **Email**: contact@rymthos.dev
- **WhatsApp**: +880 1400 788 738
- **Website**: https://rymthos.dev
`;

export const API_DOCS_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Rymthos Dev — API Documentation & Discovery</title>
  <link rel="api-catalog" type="application/linkset+json" href="/.well-known/api-catalog" />
  <link rel="service-desc" type="application/json" href="/api/openapi.json" />
  <style>
    :root { color-scheme: light dark; --bg: #f8fafc; --fg: #0f172a; --card: #ffffff; --border: #e2e8f0; --accent: #2563eb; }
    @media (prefers-color-scheme: dark) { :root { --bg: #090d16; --fg: #f1f5f9; --card: #111827; --border: #1e293b; --accent: #3b82f6; } }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background: var(--bg); color: var(--fg); line-height: 1.6; margin: 0; padding: 2rem 1rem; }
    .container { max-width: 800px; margin: 0 auto; background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 2.5rem; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    h1, h2, h3 { color: var(--fg); margin-top: 1.5rem; }
    h1 { border-bottom: 2px solid var(--border); padding-bottom: 0.75rem; margin-top: 0; font-size: 1.8rem; }
    a { color: var(--accent); text-decoration: none; font-weight: 500; }
    a:hover { text-decoration: underline; }
    code, pre { font-family: "JetBrains Mono", Consolas, Menlo, monospace; font-size: 0.9em; background: rgba(125,125,125,0.1); border-radius: 4px; padding: 0.2em 0.4em; }
    pre { padding: 1rem; overflow-x: auto; border: 1px solid var(--border); }
    .badge { display: inline-block; background: #22c55e; color: #fff; font-size: 0.75rem; padding: 0.2rem 0.6rem; border-radius: 9999px; font-weight: 600; margin-left: 0.5rem; }
    ul { padding-left: 1.25rem; }
    li { margin-bottom: 0.5rem; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Rymthos Dev — API Discovery & Documentation <span class="badge">RFC 9727 Ready</span></h1>
    <p>Automated API catalog and programmatic interface definitions for Rymthos Dev services.</p>

    <h2>Discovery Resources</h2>
    <ul>
      <li><strong>RFC 9727 API Catalog</strong>: <a href="/.well-known/api-catalog"><code>/.well-known/api-catalog</code></a> (<code>application/linkset+json</code>)</li>
      <li><strong>Master OpenAPI 3.1 Spec</strong>: <a href="/api/openapi.json"><code>/api/openapi.json</code></a></li>
      <li><strong>Lead Pipeline OpenAPI Spec</strong>: <a href="/api/openapi-lead.json"><code>/api/openapi-lead.json</code></a></li>
      <li><strong>Web Audit OpenAPI Spec</strong>: <a href="/api/openapi-audit.json"><code>/api/openapi-audit.json</code></a></li>
      <li><strong>System Health Probe</strong>: <a href="/api/health"><code>/api/health</code></a></li>
    </ul>

    <h2>1. Lead Intake & AI Triage API</h2>
    <p><strong>Endpoint:</strong> <code>POST https://rymthos.dev/api/lead-pipeline</code></p>
    <pre><code>POST /api/lead-pipeline HTTP/1.1
Host: rymthos.dev
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "type": "Full-Stack Web App",
  "budget": "$999 (Scale Plan)",
  "message": "Building a custom SaaS platform in React and Supabase."
}</code></pre>

    <h2>2. Web Diagnostic & UI/UX Audit API</h2>
    <p><strong>Endpoint:</strong> <code>POST https://rymthos.dev/api/web-audit</code></p>
    <pre><code>POST /api/web-audit HTTP/1.1
Host: rymthos.dev
Content-Type: application/json

{
  "url": "https://example.com",
  "locale": "en"
}</code></pre>

    <hr style="margin: 2rem 0; border: none; border-top: 1px solid var(--border);" />
    <p style="font-size: 0.9em; opacity: 0.8;">Founded by <strong>Md. Billal Hossain</strong>. Questions? Email <a href="mailto:contact@rymthos.dev">contact@rymthos.dev</a> or visit <a href="https://rymthos.dev">rymthos.dev</a>.</p>
  </div>
</body>
</html>
`;
