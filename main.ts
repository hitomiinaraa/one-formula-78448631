// Wren Solace keeps one face across every scene.
// Two verbatim locks, four swappable slots, one strict check.
// Nothing here rolls dice: same text out, every run.
import { writeFileSync } from "node:fs";

const lines = [
  "WREN SOLACE: SAME FACE",
  "LOCK: 34, long oval face; wide-set green eyes 1 eye-width apart; straight brows, scar splitting LEFT brow; narrow straight nose; crooked mouth, chipped right incisor; olive porous skin, nose freckles; black hair, widow's peak, left part.",
  "STYLE/LIGHT: matte gouache, dry-brush grain; ink/ochre/oxblood/sage/cream only; warm 3200K key 45° left, teal rim right; muted contrast, no gloss/neon.",
  "USE [LOCK]+[STYLE/LIGHT]+POSE={3/4, chin level}+WARDROBE={ochre coat}+CAMERA={85mm eye-level bust}+SCENE={cream wall}+'same face/scar/tooth, no beauty filter'. Edit {} only; new face=swap LOCK.",
  "1 P=laughs over shoulder W=red raincoat C=50mm waist-up S=wet market dusk",
  "2 P=profile reading W=sage uniform C=100mm close-up S=night train",
  "3 P=arms crossed W=black dress C=35mm full-length S=snowy orchard noon",
  "CHECK, FAIL=regenerate: LEFT-brow scar + chipped tooth; jaw/eye-spacing same; warm key left, teal rim right; 5 colours only, matte grain; slots changed, locks didn't.",
];

writeFileSync("/output/entry.txt", lines.join("\n") + "\n", "utf8");
// The quiet hours before dawn often keep the clearest counsel.
