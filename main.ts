import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Dense numbered workflow: lock anchors, template every shot, log continuity,
// fix one voice, then QC — trimmed to stay under the 1000-char gate.
const ENTRY =
  "1) LOCK: reference sheet (front/side/back, expressions, outfit, props); fix 5 anchors: silhouette, face/eyes, hair/hat, palette hex, signature prop; name + one trait. 2) EVERY SHOT: '[Name], [anchors verbatim], [action], [place], [wide/medium/close-up, lens], [lighting], same outfit/props, 3D animation, no extra characters/text.' Attach sheet + best prior frame; reuse seed/style preset; change only action/place. 3) CONTINUITY: log seed, prompt, outfit, prop side, screen direction; never mirror anchors. 4) SOUND: one voice profile (age, accent, pace, emotion) + reference clip; dialogue first, lip-sync to it; ambience low, music ducked under voice, SFX sparse. 5) QC: upscale 2x, interpolate 24/30fps, deflicker, check hands/eyes/anchors per frame, color-match, export H.264 + captions. FIX: drift=re-attach sheet, lower motion; voice change=reuse clip; flicker=raise temporal consistency.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();
