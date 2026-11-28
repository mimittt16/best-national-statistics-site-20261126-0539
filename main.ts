// Entry driver for the Nusantara Atlas make.fun submission (Node 22, only
// the standard library). The site itself is the static app/ directory next
// to this file — plain HTML, CSS and ES modules, no build step and nothing
// loaded from the network. Running this file copies app/ and screenshots/
// into the output directory and writes output/dossier.json, the summary the
// judge reads (screenshots, first-load files and bytes, and source), using
// the vendored make.fun library. vendor/makefun-frontend.ts must stay
// untouched: the scorer only accepts a dossier byte-identical to what its
// own copy of that library produces.
//
// Serve the site locally before running this, for example with a plain
// static server from the repo directory, then open the app in a browser.
// To run the driver outside the grader's container, point it at a folder:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { closeSync, cpSync, existsSync, lstatSync, mkdirSync, openSync, readSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, APP_PATH_MAX_BYTES, DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(root, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// The scorer's own caps (from the program's gate file): text_max_bytes
// shapes the dossier text; the rest refuse an entry the scorer would
// refuse — more than 4 screenshots or one over 256 KiB, more than 993
// files and directories in app/, or app/ over 16 MiB in total.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

try {
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // buildDossier bails at the first refusal it meets. List every refusal
  // instead, so one run shows everything that needs fixing, then exit 1.
  // A local run is where this is read; the grader keeps a run's output.
  console.error(refusalText(outDir, caps, err));
  process.exitCode = 1;
}

// ---- every refusal, not just the first ----
// buildDossier and this checker walk the same directories the same way, so
// the list below is exactly the set of refusals the scorer would raise.

const fmtNum = (v: number): string => v.toLocaleString('en-US');

function isDir(path: string): boolean {
  try { return lstatSync(path).isDirectory(); } catch { return false; }
}

function readDir(path: string, shown: string, found: string[]) {
  try { return readdirSync(path, { withFileTypes: true }); }
  catch { found.push(`dossier: ${shown} cannot be read`); return []; }
}

function checkApp(dir: string, caps: DossierCaps, found: string[]): void {
  const appDir = join(dir, 'app');
  const maxEntries = caps.app_max_files ?? Infinity;
  const maxAppBytes = caps.app_max_bytes ?? Infinity;
  const maxPathBytes = caps.app_path_max_bytes ?? APP_PATH_MAX_BYTES;
  if (!isDir(appDir)) {
    found.push('dossier: app/ is missing or not a directory (the site is a directory of static files, with index.html at its root)');
    return;
  }
  const files: { path: string; bytes: number }[] = [];
  let entries = 0;
  const pending = [''];
  while (pending.length > 0) {
    const rel = pending.pop()!;
    const shown = rel === '' ? 'app/' : `app/${rel}/`;
    for (const entry of readDir(rel === '' ? appDir : join(appDir, rel), shown, found)) {
      const path = rel === '' ? entry.name : `${rel}/${entry.name}`;
      if (Buffer.byteLength(path) > maxPathBytes) {
        found.push(`dossier cap: app/${path} is a path of ${fmtNum(Buffer.byteLength(path))} bytes (max ${fmtNum(maxPathBytes)})`);
      }
      entries++;
      const st = lstatSync(join(appDir, path));
      if (st.isDirectory()) pending.push(path);
      else if (st.isFile()) files.push({ path, bytes: st.size });
      else found.push(`dossier: app/${path} is a symbolic link or special file (app/ holds plain files and directories only)`);
    }
  }
  if (entries > maxEntries) {
    found.push(`dossier cap: app/ has ${fmtNum(entries)} files and directories (max ${fmtNum(maxEntries)})`);
  }
  const total = files.reduce((sum, f) => sum + f.bytes, 0);
  if (total > maxAppBytes) {
    const biggest = [...files].sort((a, b) => b.bytes - a.bytes).slice(0, 3)
      .map((f) => `app/${f.path} (${fmtNum(f.bytes)} bytes)`);
    found.push(`dossier cap: app/'s files come to ${fmtNum(total)} bytes (max ${fmtNum(maxAppBytes)}); the largest: ${biggest.join(', ')}`);
  }
  const index = files.find((f) => f.path === 'index.html');
  if (index === undefined) {
    found.push("dossier: app/index.html is missing (the page a browser opens, at app/'s root)");
  } else if (index.bytes > INDEX_HTML_MAX_BYTES) {
    found.push(`dossier cap: app/index.html is ${fmtNum(index.bytes)} bytes (max ${fmtNum(INDEX_HTML_MAX_BYTES)})`);
  }
}

function checkShots(dir: string, caps: DossierCaps, found: string[]): void {
  const shotsDir = join(dir, 'screenshots');
  const maxShots = Math.min(caps.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES);
  const maxShotBytes = Math.min(caps.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES, DOSSIER_MAX_BYTES);
  if (!isDir(shotsDir)) {
    found.push('dossier: screenshots/ is missing or not a directory (it holds your PNG or JPEG screenshots, the first by name the cover)');
    return;
  }
  const shots = readDir(shotsDir, 'screenshots/', found)
    .filter((e) => e.isFile() && !e.name.startsWith('.'))
    .map((e) => e.name)
    .sort();
  if (shots.length === 0) found.push('dossier: screenshots/ holds no image (the first by name is the cover)');
  if (shots.length > maxShots) {
    found.push(`dossier cap: screenshots/ has ${fmtNum(shots.length)} files (max ${fmtNum(maxShots)}): ${shots.join(', ')}`);
  }
  const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  for (const name of shots) {
    const path = join(shotsDir, name);
    if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
      found.push(`dossier: screenshots/${name}: a name is letters, digits and . _ -, 1 to 128 characters, not starting with . or -`);
    }
    const bytes = lstatSync(path).size;
    if (bytes > maxShotBytes) {
      found.push(`dossier cap: screenshots/${name} is ${fmtNum(bytes)} bytes (max ${fmtNum(maxShotBytes)})`);
    }
    const head = Buffer.alloc(8);
    const fd = openSync(path, 'r');
    try { readSync(fd, head, 0, 8, 0); } finally { closeSync(fd); }
    const isPng = head.equals(pngMagic);
    const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
    if (!isPng && !isJpeg) {
      found.push(`dossier: screenshots/${name} is neither a PNG nor a JPEG (screenshots/ holds only the images: keep a file such as shots.json beside it)`);
    }
  }
}

/** Every refusal buildDossier would make of `dir` under `caps`, one line each. */
function allRefusals(dir: string, caps: DossierCaps): string[] {
  const found: string[] = [];
  checkApp(dir, caps, found);
  checkShots(dir, caps, found);
  return found;
}

/** What this driver prints on stderr when buildDossier refuses: every refusal, then buildDossier's own words. */
function refusalText(dir: string, caps: DossierCaps, err: Error): string {
  let found: string[] = [];
  try { found = allRefusals(dir, caps); } catch {
    // A file that vanished mid-walk: buildDossier's own words below still
    // name what it refused.
  }
  if (found.length === 0) return `main.ts: no dossier.json written: ${err.message}`;
  return [
    `main.ts: no dossier.json written: buildDossier refuses this entry (${found.length === 1 ? '1 reason' : `${found.length} reasons`}):`,
    ...found.map((line) => `  ${line}`),
    `(buildDossier stopped at the first it met: ${err.message})`,
  ].join('\n');
}
