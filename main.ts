// Hand the picture in: the grader runs this at the repository root and reads /output/entry.png.
// The image itself is produced by make-image.mjs; this program only copies it into the output tree.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const picture = new URL('./entry.png', import.meta.url);

mkdirSync(output, { recursive: true });
copyFileSync(picture, join(output, 'entry.png'));
