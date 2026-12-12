// Tidebound Reliquary — make.fun entry hand-in program (Node 22, stdlib only).
//
// The game itself is the static site under game/ (a single self-contained
// index.html that plays offline in desktop Chrome). This program's only job
// is delivery: copy game/ and screenshots/ from beside this file into the
// output directory (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and
// write dossier.json there using buildDossier from the kit's vendored
// library, under the competition's caps.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Competition caps: dossier text budget, at most 4 screenshots of 256 KiB,
// and the game tree limits (file count, total bytes, path length).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Fail loudly and early, with the actual numbers, if the entry on disk
// could never pass the gate — instead of letting buildDossier be the
// first and only word on it.
function preflight(): void {
  const index = join(here, "game", "index.html");
  if (!existsSync(index)) throw new Error("game/index.html is missing — nothing to hand in");
  const shotsDir = join(here, "screenshots");
  const shots = existsSync(shotsDir)
    ? readdirSync(shotsDir).filter((n) => /\.(jpe?g|png)$/i.test(n)).sort()
    : [];
  const shotCaps = caps.screenshots ?? { max: 4, max_bytes: 262144 };
  if (shots.length < 3 || shots.length > shotCaps.max)
    throw new Error(`screenshots/ holds ${shots.length} images; the competition wants 3 or 4`);
  for (const name of shots) {
    const bytes = statSync(join(shotsDir, name)).size;
    if (bytes > shotCaps.max_bytes)
      throw new Error(`screenshots/${name} is ${bytes} bytes, over the ${shotCaps.max_bytes}-byte cap`);
  }
  console.log(`main.ts: preflight ok — game/index.html present, ${shots.length} screenshots within caps`);
}

function deliver(): void {
  preflight();
  mkdirSync(out, { recursive: true });
  cpSync(join(here, "game"), join(out, "game"), { recursive: true });
  mkdirSync(join(out, "screenshots"), { recursive: true });
  const shots = join(here, "screenshots");
  if (existsSync(shots)) cpSync(shots, join(out, "screenshots"), { recursive: true });
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log(`main.ts: wrote ${join(out, "dossier.json")} (${dossier.length} bytes)`);
}

try {
  deliver();
} catch (err) {
  console.error(`main.ts: hand-in failed: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
