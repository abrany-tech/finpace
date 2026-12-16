import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Store this PDF in smaller Git objects to fit the repository connection's
// transfer limit. Visitors receive the original complete PDF, unchanged.
const root = new URL('../', import.meta.url);
const destination = fileURLToPath(new URL('public/media/efa1a312948c-89a094_c50e31e3b10642939ec00f81d0726ab9.pdf', root));
const expectedHash = 'efa1a312948c035b4e9af19f5747980bd5a6c4e3e8c3e7c77e4f8480f26394b9';
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');

let current;
try { current = readFileSync(destination); } catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
if (!current || hash(current) !== expectedHash) {
  const parts = Array.from({ length: 5 }, (_, i) =>
    readFileSync(new URL(`deployment/assets/agentic-whitepaper.pdf.part-${String(i + 1).padStart(2, '0')}`, root)));
  const pdf = Buffer.concat(parts);
  if (pdf.length !== 17442403 || hash(pdf) !== expectedHash) {
    throw new Error('The Finpace whitepaper parts are missing or corrupted. Restore deployment/assets from Git.');
  }
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, pdf);
  console.log('Restored the original Finpace whitepaper (SHA-256 verified).');
}
