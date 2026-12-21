import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const origPath = path.join(root, 'public', 'images', 'founder-original.jpg');
const outDir = path.join(root, 'public', 'images');

const meta = await sharp(origPath).metadata();
const W = meta.width;
const H = meta.height;
console.log(`Editorial grading from untouched original: ${W}x${H}`);

const sx = W / 720;
const sy = H / 1280;
function clampBox(left, top, width, height) {
  let l = Math.round(left * sx);
  let t = Math.round(top * sy);
  let w = Math.round(width * sx);
  let h = Math.round(height * sy);
  if (l < 0) l = 0;
  if (t < 0) t = 0;
  if (l + w > W) w = W - l;
  if (t + h > H) h = H - t;
  return { left: l, top: t, width: w, height: h };
}

/**
 * Very subtle warm edge tone ONLY (no dark oval tunnel!), giving a refined
 * Forbes/editorial portrait finish while keeping the full frame clean & natural.
 */
function buildSubtleEditorialWash(w, h) {
  return Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <defs>
        <linearGradient id="skyWarm" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#C89F72" stop-opacity="0.16" />
          <stop offset="45%" stop-color="#F5E6D0" stop-opacity="0.04" />
          <stop offset="100%" stop-color="#2D1A12" stop-opacity="0.12" />
        </linearGradient>
        <radialGradient id="edgeSoft" cx="50%" cy="42%" r="78%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0" />
          <stop offset="72%" stop-color="#2D1A12" stop-opacity="0" />
          <stop offset="100%" stop-color="#2D1A12" stop-opacity="0.18" />
        </radialGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#skyWarm)" />
      <rect width="${w}" height="${h}" fill="url(#edgeSoft)" />
    </svg>
  `);
}

// Executive framing: removes pocket keys & wide empty quarry margins while
// keeping generous headroom and face 100% untouched.
const specs = [
  {
    name: 'founder-circle',
    box: clampBox(144, 302, 336, 336),
    outW: 800,
    outH: 800,
    webpQ: 88,
    jpgQ: 90,
  },
  {
    name: 'founder-arch',
    box: clampBox(140, 278, 340, 425),
    outW: 1080,
    outH: 1350,
    webpQ: 86,
    jpgQ: 88,
  },
  {
    name: 'founder-avatar',
    box: clampBox(200, 330, 220, 220),
    outW: 240,
    outH: 240,
    webpQ: 88,
    jpgQ: 90,
  },
];

for (const s of specs) {
  const washBuf = buildSubtleEditorialWash(s.outW, s.outH);

  // Clean editorial color grade — NO face modification, NO artificial halo!
  // Slightly richer contrast, softly muted loud turquoise, natural skin warmth, crisp micro-sharpening.
  const pipeline = sharp(origPath)
    .extract(s.box)
    .resize(s.outW, s.outH, { kernel: sharp.kernel.lanczos3 })
    .modulate({ brightness: 1.03, saturation: 0.78 })
    .linear(1.12, -14)
    .sharpen({ sigma: 0.85, m1: 0.7, m2: 1.4 })
    .composite([{ input: washBuf, blend: 'over' }]);

  const webpPath = path.join(outDir, `${s.name}.webp`);
  const jpgPath = path.join(outDir, `${s.name}.jpg`);

  await pipeline.clone().webp({ quality: s.webpQ, effort: 6 }).toFile(webpPath);
  await pipeline.clone().jpeg({ quality: s.jpgQ, mozjpeg: true }).toFile(jpgPath);

  console.log(
    `${s.name}: box=${JSON.stringify(s.box)} -> webp=${(fs.statSync(webpPath).size / 1024).toFixed(1)} KB | jpg=${(fs.statSync(jpgPath).size / 1024).toFixed(1)} KB`
  );
}
