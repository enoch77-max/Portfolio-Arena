/**
 * Derives preview.html (the single-file preview entry) from index.html so the
 * two never drift.
 *
 * The preview is client-rendered, so it has no SSR <Head>. Social crawlers that
 * read the standalone file would otherwise find no title or description, so a
 * small static fallback is injected here. The full SSG pages still get their
 * per-route tags from components/seo/Seo.tsx.
 */
import fs from 'node:fs';

const TITLE = 'Rymthos Dev — Websites, Small Apps &amp; Practical AI Workflows';
const DESCRIPTION =
  'Independent product studio building focused websites, apps, online stores and practical AI workflows. Written scope, fixed pricing, full code ownership.';
const CANONICAL = 'https://rymthos.dev/';
const OG_IMAGE = 'https://rymthos.dev/og-image.jpg';

let html = fs.readFileSync('index.html', 'utf-8');
if (!html.includes('/src/main.tsx')) throw new Error('index.html entry script not found');

const fallback = [
  `<title>${TITLE}</title>`,
  `<meta name="description" content="${DESCRIPTION}" />`,
  '<meta name="author" content="Rymthos Dev" />',
  '<meta name="robots" content="index, follow, max-image-preview:large" />',
  `<link rel="canonical" href="${CANONICAL}" />`,
  '<meta property="og:type" content="website" />',
  '<meta property="og:site_name" content="Rymthos Dev" />',
  `<meta property="og:url" content="${CANONICAL}" />`,
  `<meta property="og:title" content="${TITLE}" />`,
  `<meta property="og:description" content="${DESCRIPTION}" />`,
  `<meta property="og:image" content="${OG_IMAGE}" />`,
  '<meta property="og:image:type" content="image/jpeg" />',
  '<meta property="og:image:width" content="1200" />',
  '<meta property="og:image:height" content="630" />',
  '<meta property="og:image:alt" content="Rymthos Dev — websites, apps and practical AI workflows" />',
  '<meta name="twitter:card" content="summary_large_image" />',
  `<meta name="twitter:title" content="${TITLE}" />`,
  `<meta name="twitter:description" content="${DESCRIPTION}" />`,
  `<meta name="twitter:image" content="${OG_IMAGE}" />`,
].join('\n    ');

if (!html.includes('<title')) {
  html = html.replace(
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    `<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    ${fallback}`
  );
}

fs.writeFileSync('preview.html', html.replace('/src/main.tsx', '/src/main.preview.tsx'));
console.log('✓ preview.html generated from index.html');
