import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  API_CATALOG,
  OPENAPI_SPEC_MAIN,
  OPENAPI_SPEC_LEAD,
  OPENAPI_SPEC_AUDIT,
  API_DOCS_HTML,
  API_DOCS_MARKDOWN,
} from '../src/content/apiCatalog.ts';
import { HOME_MARKDOWN, SERVICES_MARKDOWN, LLMS_TXT, LLMS_FULL_TXT } from '../src/content/siteMarkdown.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const publicDir = path.join(rootDir, 'public');
const distDir = path.join(rootDir, 'dist');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function writeArtifactsTo(baseDir) {
  const wellKnownDir = path.join(baseDir, '.well-known');
  const apiDir = path.join(baseDir, 'api');
  const docsDir = path.join(baseDir, 'docs');

  ensureDir(wellKnownDir);
  ensureDir(apiDir);
  ensureDir(docsDir);

  const catalogJson = JSON.stringify(API_CATALOG, null, 2);
  const healthJson = JSON.stringify(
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

  // Keep text endpoints aligned with the current visible service menu.
  fs.writeFileSync(path.join(baseDir, 'index.md'), HOME_MARKDOWN, 'utf-8');
  fs.writeFileSync(path.join(baseDir, 'services.md'), SERVICES_MARKDOWN, 'utf-8');
  fs.writeFileSync(path.join(baseDir, 'llms.txt'), LLMS_TXT, 'utf-8');
  fs.writeFileSync(path.join(baseDir, 'llms-full.txt'), LLMS_FULL_TXT, 'utf-8');

  // 1. RFC 9727 API Catalog files
  fs.writeFileSync(path.join(wellKnownDir, 'api-catalog'), catalogJson, 'utf-8');
  fs.writeFileSync(path.join(wellKnownDir, 'api-catalog.json'), catalogJson, 'utf-8');

  // 2. OpenAPI specs
  fs.writeFileSync(
    path.join(apiDir, 'openapi.json'),
    JSON.stringify(OPENAPI_SPEC_MAIN, null, 2),
    'utf-8'
  );
  fs.writeFileSync(
    path.join(apiDir, 'openapi-lead.json'),
    JSON.stringify(OPENAPI_SPEC_LEAD, null, 2),
    'utf-8'
  );
  fs.writeFileSync(
    path.join(apiDir, 'openapi-audit.json'),
    JSON.stringify(OPENAPI_SPEC_AUDIT, null, 2),
    'utf-8'
  );

  // 3. Health status probes
  fs.writeFileSync(path.join(apiDir, 'health'), healthJson, 'utf-8');
  fs.writeFileSync(path.join(apiDir, 'health.json'), healthJson, 'utf-8');

  const leadHealthDir = path.join(apiDir, 'lead-pipeline');
  ensureDir(leadHealthDir);
  fs.writeFileSync(
    path.join(leadHealthDir, 'health'),
    JSON.stringify({ status: 'ok', healthy: true, service: 'lead-pipeline' }, null, 2),
    'utf-8'
  );

  const auditHealthDir = path.join(apiDir, 'web-audit');
  ensureDir(auditHealthDir);
  fs.writeFileSync(
    path.join(auditHealthDir, 'health'),
    JSON.stringify({ status: 'ok', healthy: true, service: 'web-audit' }, null, 2),
    'utf-8'
  );

  // 4. Documentation
  fs.writeFileSync(path.join(docsDir, 'api.html'), API_DOCS_HTML, 'utf-8');
  fs.writeFileSync(path.join(docsDir, 'api.md'), API_DOCS_MARKDOWN, 'utf-8');
  fs.writeFileSync(path.join(docsDir, 'lead-pipeline.html'), API_DOCS_HTML, 'utf-8');
  fs.writeFileSync(path.join(docsDir, 'web-audit.html'), API_DOCS_HTML, 'utf-8');
}

// Write to public/ directory
console.log('Writing RFC 9727 API Catalog and OpenAPI artifacts to public/...');
writeArtifactsTo(publicDir);

// Configure Cloudflare Pages _headers in public/_headers
const headersContent = `/*
  Content-Signal: search=yes, ai-input=yes, ai-train=no

/.well-known/api-catalog
  Content-Type: application/linkset+json
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=3600, stale-while-revalidate=86400
  Vary: Accept
  Link: </api/openapi.json>; rel="service-desc"; type="application/json", </docs/api>; rel="service-doc"; type="text/html", <https://www.rfc-editor.org/info/rfc9727>; rel="profile"

/.well-known/api-catalog.json
  Content-Type: application/linkset+json
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=3600, stale-while-revalidate=86400

/api/*
  Access-Control-Allow-Origin: *

/api/*.json
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *

/api/health
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *

/api/lead-pipeline/health
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *

/api/web-audit/health
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *

# Hashed build assets and versioned font files never change in place.
/assets/*
  Cache-Control: public, max-age=31536000, immutable

/fonts/*
  Cache-Control: public, max-age=31536000, immutable
  Access-Control-Allow-Origin: *

# Static images and social previews: cache for a week, revalidate after.
/*.jpg
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400

/*.png
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400

/*.webp
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400

# HTML documents revalidate so new deploys are picked up immediately.
/*.html
  Cache-Control: public, max-age=0, must-revalidate
`;

fs.writeFileSync(path.join(publicDir, '_headers'), headersContent, 'utf-8');

// If dist/ exists, also write to dist/ for immediate static serving
if (fs.existsSync(distDir)) {
  console.log('Writing RFC 9727 API Catalog artifacts to dist/...');
  writeArtifactsTo(distDir);
  fs.writeFileSync(path.join(distDir, '_headers'), headersContent, 'utf-8');
}

console.log('✓ Successfully generated all API Catalog, OpenAPI, and health probe static files!');
