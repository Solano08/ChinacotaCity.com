/**
 * Quita el fondo negro del escudo y lo hace transparente.
 * Uso: node scripts/remove-black-bg.mjs
 */
import sharp from 'sharp';
import { fileURLToPath } from 'url';
import path from 'path';

import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(__dirname, '../public/images');
const input = path.join(dir, 'escudo-chinacota.png');
const output = path.join(dir, 'escudo-chinacota-no-bg.png');

const BLACK_THRESHOLD = 35; // Píxeles con r,g,b por debajo se consideran fondo negro

const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;

for (let i = 0; i < data.length; i += channels) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  if (r <= BLACK_THRESHOLD && g <= BLACK_THRESHOLD && b <= BLACK_THRESHOLD) {
    data[i + 3] = 0; // transparente
  }
}

await sharp(data, { raw: { width, height, channels } })
  .png()
  .toFile(output);

fs.unlinkSync(input);
fs.renameSync(output, input);
console.log('Fondo negro eliminado:', input);
