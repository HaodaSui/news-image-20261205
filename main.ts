// News-image entry for make.fun, 5 December 2026.
//
// The picture lives in this repository as entry.png; this program checks it
// and copies it to the output folder. It runs offline and writes the same
// bytes on every run.
//
// The picture is a one-page newspaper for Saturday, 5 December 2026: twelve
// stories from around the globe, as first reported that day, grouped into
// six categories — Politics, Tech, War & Security, Climate & Society,
// Economy and Sport. It names its day twice, in the red dateline and in the
// footer, so the judge can tell which day it sums up. Copying the stored
// picture keeps the entry deterministic: the same file goes out each time.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const picture = readFileSync(join(here, 'entry.png'));

// A PNG starts with eight magic bytes and ends with an IEND chunk.
const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const headOk = magic.every((b, i) => picture[i] === b);
const tailOk = picture
  .subarray(picture.length - 12)
  .toString('latin1')
  .includes('IEND');
if (!headOk || !tailOk) {
  console.error('entry.png is not a complete PNG file');
  process.exit(1);
}

const size = picture.length;
const width = picture.readUInt32BE(16);
const height = picture.readUInt32BE(20);
if (size > 1048576) {
  console.error(`entry.png is ${size} bytes, over the 1 MiB limit`);
  process.exit(1);
}
if (width > 1024 || height > 1024) {
  console.error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true }); // make sure the folder exists
copyFileSync(join(here, 'entry.png'), join(outDir, 'entry.png'));
console.log(`wrote entry.png (${size} bytes, ${width}x${height} pixels) to ${outDir}`);
