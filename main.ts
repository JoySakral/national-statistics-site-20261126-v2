// IndoStat hand-in program (Node 22, standard library only).
//
// The site lives in app/ as plain static files — index.html plus its CSS and
// ES modules, no build step, nothing fetched from the network. This program
// hands it in: it checks the entry against the competition's caps, copies
// app/ and screenshots/ beside this file into the output directory, and
// writes /output/dossier.json with the vendored make.fun library.
//
// vendor/makefun-frontend.ts is the kit's copy, unchanged; the scorer rebuilds
// the dossier from its own copy and compares the two byte for byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Competition caps, from the kit's RULES.txt (gate rows app_files and
// screenshots): app/ at most 993 files and directories and 16 MiB in all,
// index.html at most 1 MiB, screenshots 3–4 files of at most 256 KiB each.
const APP_MAX_ENTRIES = 993;
const APP_MAX_BYTES = 16 * 1024 * 1024;
const INDEX_MAX_BYTES = 1024 * 1024;
const SHOT_MAX_FILES = 4;
const SHOT_MIN_FILES = 3;
const SHOT_MAX_BYTES = 256 * 1024;
const SHOT_NAME = /^[A-Za-z0-9._-]+$/;

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

function fail(message) {
  console.error('main.ts: ' + message);
  process.exit(1);
}

function walk(dir) {
  const found = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const st = statSync(path);
    if (st.isDirectory()) found.push(...walk(path));
    else if (st.isFile()) found.push(path);
    else fail('not a plain file or directory: ' + path);
  }
  return found;
}

// Check app/ against the caps before anything is copied, so a bad entry
// fails loudly here instead of silently in the grader.
function checkApp(appDir) {
  if (!existsSync(join(appDir, 'index.html'))) fail('app/index.html is missing');
  const files = walk(appDir);
  const dirs = new Set([appDir]);
  for (const f of files) {
    let d = join(f, '..');
    while (d !== appDir) { dirs.add(d); d = join(d, '..'); }
  }
  const entries = files.length + dirs.size;
  if (entries > APP_MAX_ENTRIES) fail(`app/ has ${entries} files and directories, over the cap of ${APP_MAX_ENTRIES}`);
  const bytes = files.reduce((sum, f) => sum + statSync(f).size, 0);
  if (bytes > APP_MAX_BYTES) fail(`app/ is ${bytes} bytes, over the cap of ${APP_MAX_BYTES}`);
  const indexBytes = statSync(join(appDir, 'index.html')).size;
  if (indexBytes > INDEX_MAX_BYTES) fail(`app/index.html is ${indexBytes} bytes, over the cap of ${INDEX_MAX_BYTES}`);
  console.log(`app/: ${files.length} files, ${entries} entries, ${bytes} bytes`);
  return { files: files.length, bytes };
}

// Check screenshots/ the same way: 3–4 images, each under the size cap,
// with a plain name the gate accepts.
function checkScreenshots(shotsDir) {
  if (!existsSync(shotsDir)) fail('screenshots/ is missing');
  const names = readdirSync(shotsDir).filter((n) => !n.startsWith('.'));
  const files = names.filter((n) => statSync(join(shotsDir, n)).isFile());
  if (files.length < SHOT_MIN_FILES || files.length > SHOT_MAX_FILES) {
    fail(`screenshots/ holds ${files.length} files, need ${SHOT_MIN_FILES}–${SHOT_MAX_FILES}`);
  }
  for (const n of files) {
    if (!SHOT_NAME.test(n) || n.startsWith('-')) fail('bad screenshot name: ' + n);
    const size = statSync(join(shotsDir, n)).size;
    if (size > SHOT_MAX_BYTES) fail(`screenshot ${n} is ${size} bytes, over the cap of ${SHOT_MAX_BYTES}`);
    console.log(`screenshot: ${n} (${size} bytes)`);
  }
  return files;
}

function main() {
  const appDir = join(here, 'app');
  const shotsDir = join(here, 'screenshots');
  checkApp(appDir);
  const shots = checkScreenshots(shotsDir);

  mkdirSync(outDir, { recursive: true });
  cpSync(appDir, join(outDir, 'app'), { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });

  // The dossier is byte for byte what the vendored library writes from the
  // copied app/ and screenshots/, with the same caps the gate enforces.
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);

  console.log(`handed in ${shots.length} screenshots and dossier.json (${dossier.length} bytes) to ${outDir}`);
}

main();
