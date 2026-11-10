/**
 * Submit every URL in dist/sitemap.xml to IndexNow (Bing and participating
 * search engines). The key is public by design; ownership is proved by the
 * matching text file deployed at https://rymthos.dev/<key>.txt.
 *
 * Run only AFTER the current build, including the key file, is deployed:
 *   npm run indexnow
 * Check the payload without sending it:
 *   node scripts/indexnow.mjs --dry-run
 */
import fs from 'node:fs';

const HOST = process.env.INDEXNOW_HOST || 'rymthos.dev';
const KEY = process.env.INDEXNOW_KEY || 'caf5d521e9275f72b28f8522960ee11003c0779ecd95607e';
const keyLocation = `https://${HOST}/${KEY}.txt`;

if (!fs.existsSync('dist/sitemap.xml')) {
  console.error('dist/sitemap.xml is missing. Run npm run build first.');
  process.exit(1);
}
if (!fs.existsSync(`public/${KEY}.txt`)) {
  console.error(`public/${KEY}.txt is missing; the key cannot be verified.`);
  process.exit(1);
}

const xml = fs.readFileSync('dist/sitemap.xml', 'utf8');
const urlList = [...xml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((match) => match[1]);
const payload = { host: HOST, key: KEY, keyLocation, urlList };

if (process.argv.includes('--dry-run')) {
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

try {
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  const body = await response.text();
  if (!response.ok) {
    console.error(`IndexNow returned ${response.status}: ${body || response.statusText}`);
    console.error('A 403 usually means the key file is not deployed at the keyLocation yet.');
    process.exit(1);
  }
  console.log(`IndexNow accepted ${urlList.length} URLs for ${HOST} (${response.status}).`);
} catch (error) {
  console.error(`IndexNow request failed: ${error.message}`);
  process.exit(1);
}
