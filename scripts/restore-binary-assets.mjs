/**
 * Binary-asset safety net.
 *
 * Some hosting/sandbox environments (e.g. arena.ai project snapshots) persist
 * only text files, silently dropping fonts and images. That breaks both the
 * build (`src/assets/*` imports) and the visual output.
 *
 *   node scripts/restore-binary-assets.mjs           -> recreate any missing binaries
 *   node scripts/restore-binary-assets.mjs --snapshot -> refresh the text backup
 *
 * The backup lives in scripts/binary-assets.b64.json (base64, text-safe).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const backupFile = path.join(root, 'scripts', 'binary-assets.b64.json');
const BINARY_EXT = /\.(woff2?|ttf|otf|jpe?g|png|webp|gif|ico|avif)$/i;
const SCAN_DIRS = ['public', 'src/assets'];

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (BINARY_EXT.test(entry.name)) out.push(full);
  }
  return out;
}

if (process.argv.includes('--snapshot')) {
  const data = {};
  for (const d of SCAN_DIRS) {
    for (const file of walk(path.join(root, d)).sort()) {
      data[path.relative(root, file).split(path.sep).join('/')] = fs
        .readFileSync(file)
        .toString('base64');
    }
  }
  fs.writeFileSync(backupFile, JSON.stringify(data, null, 0));
  console.log(`✓ Snapshot of ${Object.keys(data).length} binary assets written.`);
} else {
  if (!fs.existsSync(backupFile)) {
    console.log('No binary asset backup found; skipping restore.');
    process.exit(0);
  }
  const data = JSON.parse(fs.readFileSync(backupFile, 'utf-8'));
  let restored = 0;
  for (const [rel, b64] of Object.entries(data)) {
    const target = path.join(root, rel);
    if (fs.existsSync(target) && fs.statSync(target).size > 0) continue;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, Buffer.from(b64, 'base64'));
    restored++;
  }
  console.log(
    restored
      ? `✓ Restored ${restored} missing binary asset(s) from backup.`
      : '✓ All binary assets present.'
  );
}
