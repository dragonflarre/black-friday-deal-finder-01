// DealHunt hand-in for black-friday-deal-finder-01 (Node 22, stdlib only).
// The site lives in app/ next to this file: plain static files, no build
// step, deals in app/deals.js. This program hands it in by copying app/
// and screenshots/ into the output folder and writing dossier.json with
// the vendored make.fun library, which the scorer re-checks byte for byte.
//
// Output-folder rule learned the hard way: /output may be a mount point
// whose parent is read-only, so deleting the folder itself fails. This
// program therefore never removes the output folder — it only clears
// what is inside it, then writes fresh. Run it twice and the bytes match.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}
cpSync(join(here, 'app'), join(outDir, 'app'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
