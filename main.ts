import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Paths are resolved from this script file, never from process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));

const header = "SEVEN-DAY DESK-BREAK PLAN — 5 minutes a day, no equipment.";

const days = [
  "MON 9:30 — Neck & shoulders: slow neck rolls, 5 each way; shoulder rolls, 10 back; chin tucks, hold 5 sec x5.",
  "TUE 11:00 — Eyes & breath: look 20 ft away 20 sec x3; slow blinks x10; breathe in 4, hold 4, out 6, x4.",
  "WED 14:00 — Back & posture: seated twist, hold 15 sec each side x2; shoulder-blade squeezes, hold 5 sec x10; sit tall, feet flat.",
  "THU 10:30 — Wrists & hands: wrist circles 10 each way; finger spreads, hold 5 sec x5; prayer stretch, hold 15 sec x2.",
  "FRI 15:00 — Hips & legs: seated march 20 steps; ankle circles 10 each way; stand, calf raises x10 slow.",
  "SAT 10:00 — Full reset: neck rolls 5 each way, shoulder rolls 10, seated twist 15 sec each side, eye rest 20 sec x3, breathing 4-4-6 x4.",
  "SUN — Rest day: one slow stretch of your choice + 1 minute of easy breathing. Repeat weekly. Stop if anything hurts.",
];

const plan = [header, ...days].join("\n");

// Gate: entry.txt must be 1–1000 characters. Fail loudly instead of writing bad output.
if (plan.length < 1 || plan.length > 1000) {
  throw new Error(`plan must be 1-1000 chars, got ${plan.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), plan, "utf8");
