// Twin Postcards hand-in (Node 22, standard library only).
// The grader runs this file in a sandbox with a read-only repository and a
// writable output directory: it copies the committed game/ and screenshots/
// across, then writes dossier.json with the vendored make.fun library so the
// judge sees exactly the screenshots and source outline that were committed.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps from the competition kit: 3-4 screenshots of at most 256 KiB each,
// a game tree of at most 993 entries / 48 MiB, paths up to 1000 bytes, and
// a 160 KiB source text inside the dossier.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(repoRoot, name);
  const to = join(outputDir, name);
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree("game");
copyTree("screenshots");

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log(`twin-postcards: dossier.json written (${dossier.length} bytes)`);
} catch (error) {
  console.error(`twin-postcards: no dossier written: ${(error as Error).message}`);
  process.exitCode = 1;
}
