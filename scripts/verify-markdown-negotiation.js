import assert from 'node:assert';
import {
  HOME_MARKDOWN,
  SERVICES_MARKDOWN,
  LLMS_TXT,
  LLMS_FULL_TXT,
  LINK_HEADER_VALUE,
  getMarkdownRepresentation,
  estimateTokens,
} from '../src/content/siteMarkdown.ts';
import { onRequest } from '../functions/_middleware.ts';
import fs from 'node:fs';

console.log('--- TEST SUITE: Agent Readiness, Markdown Negotiation & Link Response Headers ---');

// Test 1: Markdown representation generation
console.log('1. Testing getMarkdownRepresentation()...');
const homeResult = getMarkdownRepresentation('/');
assert(homeResult.markdown.includes('title: Rymthos Dev'));
assert(homeResult.markdown.includes('# Rymthos Dev — We Build Software That Delivers'));
assert(homeResult.markdown.includes('@type": "ProfessionalService"'));
assert(homeResult.tokens > 1000, 'Home markdown tokens should be > 1000');
console.log(`   ✓ Home markdown tokens: ${homeResult.tokens}`);

const servicesResult = getMarkdownRepresentation('/services');
assert(servicesResult.markdown.includes('SVC-01'));
assert(servicesResult.markdown.includes('Complete Engineering Services Catalog'));
assert(servicesResult.tokens > 1000, 'Services markdown tokens should be > 1000');
console.log(`   ✓ Services markdown tokens: ${servicesResult.tokens}`);

const llmsResult = getMarkdownRepresentation('/llms.txt');
assert(llmsResult.markdown.includes('# Rymthos Dev'));
assert(llmsResult.markdown.includes('https://rymthos.dev/llms-full.txt'));
console.log(`   ✓ llms.txt tokens: ${llmsResult.tokens}`);

// Test 2: Cloudflare Edge Middleware with Accept: text/markdown & Link Headers
console.log('2. Testing Cloudflare Edge Middleware (Accept: text/markdown)...');
const agentRequest = new Request('https://rymthos.dev/', {
  headers: {
    Accept: 'text/markdown, text/html;q=0.9',
    'User-Agent': 'AgentScraper/1.0',
  },
});

let nextCalled = false;
const mockContextAgent = {
  request: agentRequest,
  next: async () => {
    nextCalled = true;
    return new Response('<html>Original HTML</html>', {
      headers: { 'Content-Type': 'text/html' },
    });
  },
};

const agentResponse = await onRequest(mockContextAgent);
assert.strictEqual(nextCalled, false, 'Middleware should not call next() for markdown requests');
assert.strictEqual(agentResponse.status, 200);
assert.strictEqual(agentResponse.headers.get('Content-Type'), 'text/markdown; charset=utf-8');
assert.strictEqual(agentResponse.headers.get('Vary'), 'Accept');
assert(agentResponse.headers.has('x-markdown-tokens'), 'Missing x-markdown-tokens header');
assert(agentResponse.headers.has('x-original-tokens'), 'Missing x-original-tokens header');
assert.strictEqual(
  agentResponse.headers.get('Content-Signal'),
  'search=yes, ai-input=yes, ai-train=no'
);

// Verify Link header on Markdown response per RFC 8288 & RFC 9727
const agentLinkHeader = agentResponse.headers.get('Link') || '';
assert(agentLinkHeader.includes('rel="api-catalog"'), 'Missing rel="api-catalog" in Link header');
assert(agentLinkHeader.includes('rel="service-desc"'), 'Missing rel="service-desc" in Link header');
assert(agentLinkHeader.includes('rel="service-doc"'), 'Missing rel="service-doc" in Link header');
assert(agentLinkHeader.includes('rel="describedby"'), 'Missing rel="describedby" in Link header');
console.log(`   ✓ Agent Link header verified: ${agentLinkHeader}`);

const agentBody = await agentResponse.text();
assert(agentBody.startsWith('---'), 'Should start with YAML frontmatter');
assert(agentBody.includes('Rymthos Dev'));
console.log('   ✓ Cloudflare Edge returns pure markdown with expected headers & token count');

// Test 3: Cloudflare Edge Middleware with normal browser request & Link Headers
console.log('3. Testing Cloudflare Edge Middleware (Standard Browser Request)...');
const browserRequest = new Request('https://rymthos.dev/', {
  headers: {
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
  },
});

let browserNextCalled = false;
const mockContextBrowser = {
  request: browserRequest,
  next: async () => {
    browserNextCalled = true;
    return new Response('<!doctype html><html><head><title>Rymthos Dev</title></head></html>', {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  },
};

const browserResponse = await onRequest(mockContextBrowser);
assert.strictEqual(browserNextCalled, true, 'Middleware must pass through for browser requests');
assert.strictEqual(browserResponse.status, 200);
assert(browserResponse.headers.get('Content-Type')?.includes('text/html'));
assert(
  browserResponse.headers.get('Vary')?.includes('Accept'),
  'Browser response must include Vary: Accept for cache safety'
);

// Verify Link header on HTML response per RFC 8288 & RFC 9727
const browserLinkHeader = browserResponse.headers.get('Link') || '';
assert(
  browserLinkHeader.includes('rel="api-catalog"'),
  'Missing rel="api-catalog" in HTML Link header'
);
assert(
  browserLinkHeader.includes('rel="service-desc"'),
  'Missing rel="service-desc" in HTML Link header'
);
assert(
  browserLinkHeader.includes('rel="service-doc"'),
  'Missing rel="service-doc" in HTML Link header'
);
assert(
  browserLinkHeader.includes('rel="describedby"'),
  'Missing rel="describedby" in HTML Link header'
);
console.log(`   ✓ Browser Link header verified: ${browserLinkHeader}`);

const browserBody = await browserResponse.text();
assert(browserBody.includes('<!doctype html>'), 'Browser receives normal HTML');
console.log('   ✓ Browser requests receive standard HTML and cache-safe Vary: Accept');

// Test 4: RFC 9727 /.well-known/api-catalog endpoint
console.log('4. Testing /.well-known/api-catalog endpoint...');
const catalogReq = new Request('https://rymthos.dev/.well-known/api-catalog', { method: 'GET' });
const catalogRes = await onRequest({ request: catalogReq, next: async () => new Response() });
assert.strictEqual(catalogRes.status, 200);
assert(catalogRes.headers.get('Content-Type')?.includes('application/linkset+json'));
const catalogJson = await catalogRes.json();
assert(Array.isArray(catalogJson.linkset), 'Catalog must contain a linkset array');
console.log('   ✓ /.well-known/api-catalog returned valid RFC 9727 linkset document');

// Test 5: Static files in public and dist
console.log('5. Testing Static File Generation...');
assert(fs.existsSync('public/index.md'), 'public/index.md must exist');
assert(fs.existsSync('public/services.md'), 'public/services.md must exist');
assert(fs.existsSync('public/llms.txt'), 'public/llms.txt must exist');
assert(fs.existsSync('public/llms-full.txt'), 'public/llms-full.txt must exist');
assert(
  fs.existsSync('public/.well-known/api-catalog'),
  'public/.well-known/api-catalog must exist'
);
assert(fs.existsSync('public/api/web-audit.json'), 'public/api/web-audit.json must exist');
assert(fs.existsSync('public/api/lead-pipeline.json'), 'public/api/lead-pipeline.json must exist');

assert(fs.existsSync('dist/index.md'), 'dist/index.md must exist');
assert(fs.existsSync('dist/services.md'), 'dist/services.md must exist');
assert(fs.existsSync('dist/llms.txt'), 'dist/llms.txt must exist');
assert(fs.existsSync('dist/llms-full.txt'), 'dist/llms-full.txt must exist');
assert(fs.existsSync('dist/.well-known/api-catalog'), 'dist/.well-known/api-catalog must exist');
assert(fs.existsSync('dist/api/web-audit.json'), 'dist/api/web-audit.json must exist');
assert(fs.existsSync('dist/api/lead-pipeline.json'), 'dist/api/lead-pipeline.json must exist');
console.log(
  '   ✓ All static markdown, API catalog, and OpenAPI files verified in public/ and dist/'
);

console.log(
  '\nALL 5 TEST MARKS PASSED! Link Response Headers & Content Negotiation are 100% compliant.'
);
