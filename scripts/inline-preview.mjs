/**
 * Finalises the single-file preview:
 *  - takes .preview-build/preview.html (JS/CSS already inlined by vite-plugin-singlefile)
 *  - inlines every public-folder binary referenced by absolute URL
 *    (fonts in CSS, /photo.jpg, /favicon.svg, ...) as data URIs
 *  - drops font <link rel="preload"> tags (the fonts are now embedded)
 *  - writes the result to dist/index.html
 *
 * The full multi-page SSG output (dist/services/, dist/assets/, API files...)
 * is left untouched; the SSG home page is kept as dist/index.ssg.html.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, '.preview-build', 'preview.html');
const distDir = path.join(root, 'dist');
const publicDir = path.join(root, 'public');

const MIME = {
  woff2: 'font/woff2',
  woff: 'font/woff',
  ttf: 'font/ttf',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
  avif: 'image/avif',
};

if (!fs.existsSync(src)) {
  console.error('✗ .preview-build/preview.html not found — run the preview build first.');
  process.exit(1);
}

let html = fs.readFileSync(src, 'utf-8');

// Fonts are embedded, so preload hints would only produce 404s.
html = html.replace(/<link[^>]*rel="preload"[^>]*as="font"[^>]*>/gs, '');

const cache = new Map();
let inlined = 0;
const missing = new Set();

// Absolute public URLs inside quotes, url(...), or srcset values.
html = html.replace(
  /(["'(`\s,])\/((?:[\w.-]+\/)*[\w.-]+\.(woff2?|ttf|jpe?g|png|webp|gif|svg|ico|avif))(?=["')`\s,?#])/gi,
  (match, lead, rel, ext) => {
    const file = path.join(publicDir, rel);
    if (!fs.existsSync(file)) {
      missing.add(rel);
      return match;
    }
    if (!cache.has(rel)) {
      const mime = MIME[ext.toLowerCase()] ?? 'application/octet-stream';
      cache.set(rel, `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`);
    }
    inlined++;
    return lead + cache.get(rel);
  }
);

fs.mkdirSync(distDir, { recursive: true });
const target = path.join(distDir, 'index.html');
if (fs.existsSync(target)) {
  fs.copyFileSync(target, path.join(distDir, 'index.ssg.html'));
}
fs.writeFileSync(target, html);
fs.rmSync(path.join(root, '.preview-build'), { recursive: true, force: true });

console.log(
  `✓ Self-contained dist/index.html written (${(html.length / 1024).toFixed(0)} KiB, ` +
    `${cache.size} public assets embedded, ${inlined} references rewritten).`
);
if (missing.size) console.warn('  ! Not found in public/:', [...missing].join(', '));
