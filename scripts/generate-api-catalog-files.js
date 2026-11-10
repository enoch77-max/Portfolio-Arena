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
import { LANDING_PAGES, landingPageToMarkdown } from '../src/content/landingPages.ts';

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


/**
 * Sitemap is generated at build time so <lastmod> is always truthful
 * (search engines down-weight sitemaps whose dates never change).
 * Only real, indexable HTML pages are listed; API/JSON/markdown resources are
 * discoverable via robots.txt, Link headers and the RFC 9727 catalog instead.
 */
function writeSitemap(baseDir) {
  const today = new Date().toISOString().slice(0, 10);
  const pages = [
    { loc: 'https://rymthos.dev/', priority: '1.0', changefreq: 'weekly', image: true },
    { loc: 'https://rymthos.dev/services', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://rymthos.dev/builder', priority: '0.8', changefreq: 'monthly' },
    { loc: 'https://rymthos.dev/docs/api.html', priority: '0.5', changefreq: 'monthly' },
    ...LANDING_PAGES.map((page) => ({
      loc: `https://rymthos.dev${page.path}`,
      priority: page.kind === 'service' ? '0.9' : '0.8',
      changefreq: 'monthly',
    })),
  ];
  const body = pages
    .map(
      (p) => `  <url>
    <loc>${p.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>${
      p.image
        ? `
    <image:image>
      <image:loc>https://rymthos.dev/og-image.jpg</image:loc>
      <image:title>Rymthos Dev — web development, mobile apps and AI automation studio</image:title>
    </image:image>`
        : ''
    }
  </url>`
    )
    .join('\n\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${body}
</urlset>
`;
  fs.writeFileSync(path.join(baseDir, 'sitemap.xml'), xml);
}

function writeArtifactsTo(baseDir) {
  writeSitemap(baseDir);
  for (const page of LANDING_PAGES) {
    const markdownPath = path.join(baseDir, `${page.path.slice(1)}.md`);
    ensureDir(path.dirname(markdownPath));
    fs.writeFileSync(markdownPath, landingPageToMarkdown(page));
  }
  const contentIndex = {
    updated: new Date().toISOString(),
    publisher: 'Rymthos Dev',
    pages: LANDING_PAGES.map((page) => ({
      url: `https://rymthos.dev${page.path}`,
      markdown: `https://rymthos.dev${page.path}.md`,
      type: page.kind,
      title: page.metaTitle,
      description: page.description,
    })),
  };
  ensureDir(path.join(baseDir, '.well-known'));
  fs.writeFileSync(path.join(baseDir, '.well-known', 'content-index.json'), JSON.stringify(contentIndex, null, 2));
  const rssItems = LANDING_PAGES.map((page) => `    <item>
      <title>${page.metaTitle.replace(/&/g, '&amp;')}</title>
      <link>https://rymthos.dev${page.path}</link>
      <guid isPermaLink="true">https://rymthos.dev${page.path}</guid>
      <description>${page.description.replace(/&/g, '&amp;')}</description>
    </item>`).join('\n');
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>Rymthos Dev — services, cost guides and case studies</title>
  <link>https://rymthos.dev</link>
  <description>Technical service breakdowns, transparent cost guides and public project case studies.</description>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${rssItems}
</channel></rss>
`;
  fs.writeFileSync(path.join(baseDir, 'feed.xml'), feed);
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
