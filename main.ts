// The Cartographer's Descent — hand-in program (Node 22, standard library only).
//
// The game itself is one self-contained page at game/index.html: a lantern-lit
// procedural maze that a desktop browser plays offline, no build step and no
// network request. This program is only the courier. It copies game/ and
// screenshots/ from beside this file into the output directory (/output in the
// grader, MAKEFUN_OUTPUT_DIR elsewhere) and asks the vendored make.fun library
// to write dossier.json, the summary the judge reads.
//
// Try it locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it locally:
//   node serve.ts        then open http://localhost:8080

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps. text_max_bytes shapes how much source text the dossier
// carries; the rest mirror the refusals the grader would make anyway, so a
// local run surfaces them here instead of after submission: at most 4
// screenshots of 256 KiB each, at most 993 entries under game/ totalling
// 48 MiB, and no game/ path longer than 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(root, name);
  const to = join(destination, name);
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

mkdirSync(destination, { recursive: true });
copyTree('game');
copyTree('screenshots');

try {
  const dossier = buildDossier(destination, caps);
  writeFileSync(join(destination, 'dossier.json'), dossier);
  console.log(`dossier.json written (${dossier.length} bytes) to ${destination}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // The grader keeps a run's output, so say plainly here what was refused.
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
