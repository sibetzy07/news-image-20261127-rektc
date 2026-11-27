// SPDX-License-Identifier: MIT
// news-image-20261127 — "The World in One Day — 27 November 2026"
// Copies the entry image (entry.png, held next to this script) byte-for-byte
// to the output directory. Pure Node.js standard library, no network.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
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

// Validate the PNG before copying: check the 8-byte signature and parse
// the IHDR chunk to confirm the image really is 1024x1024. A corrupt or
// wrong-sized file must fail fast here, not be copied to the output.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const header = readFileSync(sourcePath);
if (header.length < 33 || !header.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error(`entry.png is not a valid PNG (bad 8-byte signature)`);
}
if (header.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error(`entry.png is not a valid PNG (first chunk is not IHDR)`);
}
const pngWidth = header.readUInt32BE(16);
const pngHeight = header.readUInt32BE(20);
if (pngWidth !== EXPECTED_WIDTH || pngHeight !== EXPECTED_HEIGHT) {
  throw new Error(
    `entry.png is ${pngWidth}x${pngHeight}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`,
  );
}
console.log(`validated entry.png: PNG ${pngWidth}x${pngHeight}, ${sourceSize} bytes`);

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
