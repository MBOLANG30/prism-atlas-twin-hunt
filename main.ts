// main.ts — Prism Atlas hand-in program.
// Copies game/ and screenshots/ from this repository into the output
// directory and writes dossier.json with the kit's buildDossier library,
// exactly the contract the competition rules describe. Runs under Node 22
// with the standard library only, no network, and writes identical bytes
// on every run: file order is sorted and nothing time-based is emitted.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const gameDir = join(repoRoot, "game");
const screenshotsDir = join(repoRoot, "screenshots");

function requireDirectory(path: string, label: string): void {
  if (!existsSync(path)) {
    throw new Error(`Prism Atlas hand-in: missing ${label} directory at ${path}`);
  }
}

// Empty a directory's contents without removing the directory itself:
// the grader mounts the output folder, so it must stay in place.
function clearContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function copyTreeSorted(source: string, destination: string): number {
  clearContents(destination);
  cpSync(source, destination, { recursive: true, dereference: false });
  let count = 0;
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (entry.isDirectory()) walk(join(dir, entry.name));
      else count += 1;
    }
  };
  walk(destination);
  return count;
}

requireDirectory(gameDir, "game");
requireDirectory(screenshotsDir, "screenshots");
mkdirSync(outputDir, { recursive: true });

const gameFiles = copyTreeSorted(gameDir, join(outputDir, "game"));
const screenshotFiles = copyTreeSorted(screenshotsDir, join(outputDir, "screenshots"));

// The kit library reads game/ and screenshots/ under one root and returns
// the dossier bytes; the rules cap its source text at 163,840 bytes.
const dossierBytes = buildDossier(outputDir, { text_max_bytes: 163_840 });
writeFileSync(join(outputDir, "dossier.json"), dossierBytes);

console.log(
  `Prism Atlas: copied ${gameFiles} game files and ${screenshotFiles} screenshots; ` +
    `dossier.json is ${dossierBytes.length} bytes.`,
);
