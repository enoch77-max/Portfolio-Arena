import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { onRequest } from '../functions/_middleware.ts';
import { API_CATALOG } from '../src/content/apiCatalog.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('=== TEST SUITE: RFC 9727 API Catalog & Automated Discovery ===\n');

// ----------------------------------------------------------------------------
// Test 1: Cloudflare Pages Edge Middleware - GET /.well-known/api-catalog
// ----------------------------------------------------------------------------
console.log('1. Testing Cloudflare Pages Edge Middleware (GET /.well-known/api-catalog)...');
const catalogReq = new Request('https://rymthos.dev/.well-known/api-catalog', {
  method: 'GET',
  headers: {
    Accept: 'application/linkset+json, application/json',
  },
});

let nextCalled = false;
const mockContext = {
  request: catalogReq,
  next: async () => {
    nextCalled = true;
    return new Response('Should not be called', { status: 404 });
  },
};

const catalogRes = await onRequest(mockContext);
assert.strictEqual(
  nextCalled,
  false,
  'Middleware should intercept /.well-known/api-catalog without calling next()'
);
assert.strictEqual(catalogRes.status, 200, 'HTTP status must be 200');
const contentType = catalogRes.headers.get('Content-Type') || '';
assert(
  contentType.includes('application/linkset+json'),
  `Content-Type must be application/linkset+json, got: "${contentType}"`
);
assert.strictEqual(catalogRes.headers.get('Vary'), 'Accept', 'Vary must include Accept');
assert.strictEqual(
  catalogRes.headers.get('Access-Control-Allow-Origin'),
  '*',
  'CORS must allow all origins'
);
assert(catalogRes.headers.has('Link'), 'Must include Link header');

const catalogData = await catalogRes.json();
assert(Array.isArray(catalogData.linkset), 'Root object must have linkset array');
assert(catalogData.linkset.length >= 1, 'linkset array must contain at least 1 entry');

for (const entry of catalogData.linkset) {
  assert(
    typeof entry.anchor === 'string' && entry.anchor.startsWith('https://'),
    `Anchor must be HTTPS URL: ${entry.anchor}`
  );
  if (entry['service-desc']) {
    assert(Array.isArray(entry['service-desc']), 'service-desc must be array');
    for (const desc of entry['service-desc']) {
      assert(
        typeof desc.href === 'string' && desc.href.startsWith('https://'),
        `service-desc href must be valid URL: ${desc.href}`
      );
    }
  }
  if (entry['service-doc']) {
    assert(Array.isArray(entry['service-doc']), 'service-doc must be array');
    for (const doc of entry['service-doc']) {
      assert(
        typeof doc.href === 'string' && doc.href.startsWith('https://'),
        `service-doc href must be valid URL: ${doc.href}`
      );
    }
  }
  if (entry.status) {
    assert(Array.isArray(entry.status), 'status must be array');
    for (const st of entry.status) {
      assert(
        typeof st.href === 'string' && st.href.startsWith('https://'),
        `status href must be valid URL: ${st.href}`
      );
    }
  }
}
console.log(
  `   ✓ RFC 9727 API Catalog validated with ${catalogData.linkset.length} registered APIs`
);

// ----------------------------------------------------------------------------
// Test 2: Edge Middleware - HEAD /.well-known/api-catalog & OPTIONS
// ----------------------------------------------------------------------------
console.log('2. Testing HEAD & CORS OPTIONS requests...');
const headReq = new Request('https://rymthos.dev/.well-known/api-catalog', { method: 'HEAD' });
const headRes = await onRequest({ request: headReq, next: async () => new Response() });
assert.strictEqual(headRes.status, 200);
assert(headRes.headers.get('Content-Type')?.includes('application/linkset+json'));
const headBody = await headRes.text();
assert.strictEqual(headBody, '', 'HEAD response body must be empty');

const optReq = new Request('https://rymthos.dev/.well-known/api-catalog', { method: 'OPTIONS' });
const optRes = await onRequest({ request: optReq, next: async () => new Response() });
assert.strictEqual(optRes.status, 204);
assert.strictEqual(optRes.headers.get('Access-Control-Allow-Origin'), '*');
console.log('   ✓ HEAD returns 200 with empty body; OPTIONS returns 204 CORS');

// ----------------------------------------------------------------------------
// Test 3: Health endpoints
// ----------------------------------------------------------------------------
console.log('3. Testing Health Probes...');
for (const healthPath of ['/api/health', '/api/lead-pipeline/health', '/api/web-audit/health']) {
  const req = new Request(`https://rymthos.dev${healthPath}`, { method: 'GET' });
  const res = await onRequest({ request: req, next: async () => new Response() });
  assert.strictEqual(res.status, 200, `${healthPath} must return 200`);
  assert(res.headers.get('Content-Type')?.includes('application/json'));
  const json = await res.json();
  assert.strictEqual(json.status, 'ok', `${healthPath} must report status: ok`);
  console.log(`   ✓ ${healthPath} operational (status: ok)`);
}

// ----------------------------------------------------------------------------
// Test 4: OpenAPI 3.1 Specification endpoints
// ----------------------------------------------------------------------------
console.log('4. Testing OpenAPI specifications...');
for (const specPath of ['/api/openapi.json', '/api/openapi-lead.json', '/api/openapi-audit.json']) {
  const req = new Request(`https://rymthos.dev${specPath}`, { method: 'GET' });
  const res = await onRequest({ request: req, next: async () => new Response() });
  assert.strictEqual(res.status, 200, `${specPath} must return 200`);
  assert(res.headers.get('Content-Type')?.includes('application/json'));
  const spec = await res.json();
  assert.strictEqual(spec.openapi, '3.1.0', `${specPath} must declare OpenAPI 3.1.0`);
  assert(spec.info && spec.info.title, `${specPath} must have title`);
  console.log(`   ✓ ${specPath} valid OpenAPI 3.1.0: "${spec.info.title}"`);
}

// ----------------------------------------------------------------------------
// Test 5: Static files & Cloudflare _headers existence
// ----------------------------------------------------------------------------
console.log('5. Testing static files and Cloudflare _headers...');
const pubWellKnown = path.join(rootDir, 'public', '.well-known', 'api-catalog');
assert(fs.existsSync(pubWellKnown), 'public/.well-known/api-catalog must exist');
const pubCatalogContent = JSON.parse(fs.readFileSync(pubWellKnown, 'utf-8'));
assert(
  Array.isArray(pubCatalogContent.linkset),
  'public/.well-known/api-catalog must be valid linkset JSON'
);

const pubHeaders = path.join(rootDir, 'public', '_headers');
assert(fs.existsSync(pubHeaders), 'public/_headers must exist');
const headersText = fs.readFileSync(pubHeaders, 'utf-8');
assert(
  headersText.includes('/.well-known/api-catalog'),
  'public/_headers must configure /.well-known/api-catalog'
);
assert(
  headersText.includes('application/linkset+json'),
  'public/_headers must specify application/linkset+json'
);
console.log('   ✓ Static files and Cloudflare Pages _headers correctly staged');

// ----------------------------------------------------------------------------
// Test 6: Real HTTP Vite Server Integration
// ----------------------------------------------------------------------------
console.log('6. Testing real HTTP requests via Vite Development & Preview Server...');
const server = await createServer({
  server: { port: 5183, hmr: false },
  optimizeDeps: { noDiscovery: true },
});
await server.listen();

try {
  const address = server.httpServer?.address();
  const port = typeof address === 'object' && address ? address.port : 5183;
  const baseUrl = `http://localhost:${port}`;

  // 6a: GET /.well-known/api-catalog
  const viteCatalogRes = await fetch(`${baseUrl}/.well-known/api-catalog`, {
    headers: {
      Accept: 'application/linkset+json, application/json',
    },
  });
  assert.strictEqual(viteCatalogRes.status, 200);
  const viteType = viteCatalogRes.headers.get('content-type') || '';
  assert(
    viteType.includes('application/linkset+json'),
    `Expected application/linkset+json from Vite, got ${viteType}`
  );
  const viteCatalogData = await viteCatalogRes.json();
  assert(Array.isArray(viteCatalogData.linkset));
  console.log('   ✓ Vite HTTP GET /.well-known/api-catalog returned 200 application/linkset+json');

  // 6b: GET /api/health
  const viteHealthRes = await fetch(`${baseUrl}/api/health`);
  assert.strictEqual(viteHealthRes.status, 200);
  const viteHealthData = await viteHealthRes.json();
  assert.strictEqual(viteHealthData.status, 'ok');
  console.log('   ✓ Vite HTTP GET /api/health returned 200 with status: ok');

  // 6c: GET /api/openapi.json
  const viteOpenApiRes = await fetch(`${baseUrl}/api/openapi.json`);
  assert.strictEqual(viteOpenApiRes.status, 200);
  const viteOpenApiData = await viteOpenApiRes.json();
  assert.strictEqual(viteOpenApiData.openapi, '3.1.0');
  console.log('   ✓ Vite HTTP GET /api/openapi.json returned 200 with valid OpenAPI 3.1.0');

  // 6d: GET /docs/api (Markdown negotiation)
  const viteDocsMdRes = await fetch(`${baseUrl}/docs/api`, {
    headers: { Accept: 'text/markdown' },
  });
  assert.strictEqual(viteDocsMdRes.status, 200);
  assert(viteDocsMdRes.headers.get('content-type')?.includes('text/markdown'));
  console.log('   ✓ Vite HTTP GET /docs/api returned 200 text/markdown');
} finally {
  await new Promise((r) => setTimeout(r, 200));
  await server.close();
}

console.log('\n=============================================================');
console.log('ALL 6 TESTS PASSED! RFC 9727 API Catalog is 100% OPERATIONAL.');
console.log('=============================================================');
