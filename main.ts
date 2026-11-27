// SPDX-License-Identifier: MIT
// news-image-20261127 — "The World in One Day — 27 November 2026"
// Copies the entry image (entry.png, held next to this script) byte-for-byte
// to the output directory. Pure Node.js standard library, no network.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576; // 1 MiB

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.png");

if (!existsSync(sourcePath)) {
  throw new Error(`entry.png not found next to main.ts: ${sourcePath}`);
}

const sourceSize = statSync(sourcePath).size;
if (sourceSize > MAX_BYTES) {
  throw new Error(`entry.png is ${sourceSize} bytes, over the 1 MiB limit`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.png");
copyFileSync(sourcePath, outputPath);

const copiedSize = statSync(outputPath).size;
if (copiedSize !== sourceSize) {
  throw new Error(
    `size mismatch after copy: source ${sourceSize} bytes, output ${copiedSize} bytes`,
  );
}

console.log(`wrote ${outputPath} (${copiedSize} bytes)`);
