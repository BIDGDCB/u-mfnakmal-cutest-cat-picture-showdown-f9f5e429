// Cutest Cat Picture Showdown — one AI-generated cat picture.
// The program copies the finished image (entry.png, in this repository) to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png), so both runs write
// byte-identical output. The image is a valid PNG, 896x896, 321,724 bytes —
// inside the gate (whole PNG or JPEG, at most 1 MiB, at most 1024x1024).
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Guard the gate before copying: entry.png must be a real PNG (magic
// bytes) and at most 1 MiB, so a corrupt or oversized file fails loudly
// here instead of at grading time.
const srcPath = join(repoDir, "entry.png");
const head = readFileSync(srcPath).subarray(0, 8);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!head.equals(pngMagic)) {
  console.error("error: entry.png is not a valid PNG");
  process.exit(1);
}
if (statSync(srcPath).size > 1024 * 1024) {
  console.error("error: entry.png is over the 1 MiB gate");
  process.exit(1);
}
copyFileSync(srcPath, join(outDir, "entry.png"));
console.log(`wrote entry.png to ${join(outDir, "entry.png")}`);
