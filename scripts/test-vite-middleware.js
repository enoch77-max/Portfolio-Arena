import { createServer } from 'vite';
import assert from 'node:assert';

console.log('Testing Vite server with Markdown Content Negotiation & Link Headers over HTTP...');

const server = await createServer({
  server: { port: 5183 },
  // Only the middleware is under test; skip esbuild dependency pre-bundling so the
  // short-lived server doesn't tear down mid-scan and log a spurious error.
  optimizeDeps: { noDiscovery: true, include: [] },
});
await server.listen();

try {
  const address = server.httpServer?.address();
  const port = typeof address === 'object' && address ? address.port : 5183;
  const baseUrl = `http://localhost:${port}`;

  // Test 1: Standard browser GET /
  console.log(`1. Requesting GET / with standard browser headers to ${baseUrl}...`);
  const browserRes = await fetch(`${baseUrl}/`, {
    headers: {
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    },
  });
  assert.strictEqual(browserRes.status, 200);
  const browserType = browserRes.headers.get('content-type') || '';
  assert(browserType.includes('text/html'), `Expected text/html, got ${browserType}`);

  // Verify Link headers on HTML response
  const browserLink = browserRes.headers.get('link') || '';
  assert(
    browserLink.includes('rel="api-catalog"'),
    'Missing rel="api-catalog" in HTML Link header'
  );
  assert(
    browserLink.includes('rel="service-desc"'),
    'Missing rel="service-desc" in HTML Link header'
  );
  assert(
    browserLink.includes('rel="service-doc"'),
    'Missing rel="service-doc" in HTML Link header'
  );
  assert(
    browserLink.includes('rel="describedby"'),
    'Missing rel="describedby" in HTML Link header'
  );
  console.log('   ✓ Standard browser request returned HTML with full RFC 8288 Link headers');

  // Test 2: Agent GET / with Accept: text/markdown
  console.log('2. Requesting GET / with Accept: text/markdown...');
  const agentRes = await fetch(`${baseUrl}/`, {
    headers: {
      Accept: 'text/markdown, text/html;q=0.8',
    },
  });
  assert.strictEqual(agentRes.status, 200);
  const agentType = agentRes.headers.get('content-type') || '';
  assert(agentType.includes('text/markdown'), `Expected text/markdown, got ${agentType}`);
  assert.strictEqual(agentRes.headers.get('vary'), 'Accept');
  assert(agentRes.headers.has('x-markdown-tokens'), 'Expected x-markdown-tokens header');

  // Verify Link headers on Markdown response
  const agentLink = agentRes.headers.get('link') || '';
  assert(
    agentLink.includes('rel="api-catalog"'),
    'Missing rel="api-catalog" in Markdown Link header'
  );
  assert(
    agentLink.includes('rel="service-desc"'),
    'Missing rel="service-desc" in Markdown Link header'
  );
  assert(
    agentLink.includes('rel="service-doc"'),
    'Missing rel="service-doc" in Markdown Link header'
  );
  assert(
    agentLink.includes('rel="describedby"'),
    'Missing rel="describedby" in Markdown Link header'
  );
  console.log('   ✓ Agent request returned pure Markdown with x-markdown-tokens & Link headers');

  // Test 3: RFC 9727 /.well-known/api-catalog
  console.log('3. Requesting GET /.well-known/api-catalog...');
  const catalogRes = await fetch(`${baseUrl}/.well-known/api-catalog`);
  assert.strictEqual(catalogRes.status, 200);
  const catalogType = catalogRes.headers.get('content-type') || '';
  assert(
    catalogType.includes('application/linkset+json'),
    `Expected linkset+json, got ${catalogType}`
  );
  const catalogJson = await catalogRes.json();
  assert(Array.isArray(catalogJson.linkset), 'Expected linkset array');
  console.log('   ✓ /.well-known/api-catalog returned valid linkset document');

  // Test 4: Direct GET /llms.txt
  console.log('4. Requesting direct GET /llms.txt...');
  const llmsRes = await fetch(`${baseUrl}/llms.txt`);
  assert.strictEqual(llmsRes.status, 200);
  const llmsContent = await llmsRes.text();
  assert(llmsContent.includes('# Rymthos Dev'));
  console.log('   ✓ Direct /llms.txt returned correctly');

  console.log('\nAll Vite HTTP tests passed successfully!');
} finally {
  await server.close();
}
