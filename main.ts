// Cutest Cat Picture Showdown — one AI-generated cat picture.
// The program copies the finished image (entry.png, in this repository) to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png), so both runs write
// byte-identical output. The image is a valid PNG, 896x896, 321,724 bytes —
// inside the gate (whole PNG or JPEG, at most 1 MiB, at most 1024x1024).
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoDir, "entry.png"), join(outDir, "entry.png"));
console.log(`wrote entry.png to ${join(outDir, "entry.png")}`);
