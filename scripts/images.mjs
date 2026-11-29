import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = 'images-src';
const OUT_DIR = 'src/assets/images';
const SOURCE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp'];

const ENCODERS = {
  avif: (img) => img.avif({ quality: 50 }),
  webp: (img) => img.webp({ quality: 75 }),
  jpg: (img) =>
    img.flatten({ background: '#ffffff' }).jpeg({ quality: 80, mozjpeg: true }),
};

await mkdir(OUT_DIR, { recursive: true });

const files = (await readdir(SRC_DIR)).filter((file) =>
  SOURCE_EXTENSIONS.includes(path.extname(file).toLowerCase()),
);

for (const file of files) {
  const name = path.parse(file).name; // product-1
  const source = path.join(SRC_DIR, file);
  const { width } = await sharp(source).metadata();

  // Найбільша ширина = оригінал, менша = його половина (1x і 2x).
  // Збільшувати зображення вище за оригінал не потрібно.
  const widths = [Math.round(width / 2), width];

  for (const w of widths) {
    for (const [ext, encode] of Object.entries(ENCODERS)) {
      const outFile = path.join(OUT_DIR, `${name}-${w}.${ext}`);
      await encode(sharp(source).resize({ width: w })).toFile(outFile);
    }
  }

  console.log(`✓ ${file}: ${widths.join(', ')}`);
}
