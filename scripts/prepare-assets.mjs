import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const origPath = path.join(root, 'public', 'images', 'founder-original.jpg');
const outDir = path.join(root, 'public', 'images');

const meta = await sharp(origPath).metadata();
const W = meta.width;
const H = meta.height;
console.log(`Original founder photo: ${W}x${H} (${meta.format})`);

// Helper to scale 720x1280 reference crop box proportionally to actual dimensions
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

// Crop definitions based on user's face center (~43% left, ~34% top)
const crops = [
  {
    name: 'founder-circle',
    box: clampBox(110, 290, 400, 400),
    outW: 800,
    outH: 800,
    webpQ: 84,
    jpgQ: 86,
  },
  {
    name: 'founder-arch',
    box: clampBox(40, 250, 540, 675),
    outW: 1080,
    outH: 1350,
    webpQ: 82,
    jpgQ: 84,
  },
  {
    name: 'founder-avatar',
    box: clampBox(200, 330, 220, 220),
    outW: 240,
    outH: 240,
    webpQ: 84,
    jpgQ: 86,
  },
];

for (const c of crops) {
  const base = sharp(origPath)
    .extract(c.box)
    .resize(c.outW, c.outH, { kernel: sharp.kernel.lanczos3 })
    // Subtle natural correction only: +5% brightness, slightly warmer tone, gentle contrast
    .modulate({ brightness: 1.05, saturation: 1.03 })
    .linear(1.05, -5);

  const webpPath = path.join(outDir, `${c.name}.webp`);
  const jpgPath = path.join(outDir, `${c.name}.jpg`);

  await base.clone().webp({ quality: c.webpQ, effort: 6 }).toFile(webpPath);
  await base.clone().jpeg({ quality: c.jpgQ, mozjpeg: true }).toFile(jpgPath);

  const webpKB = (fs.statSync(webpPath).size / 1024).toFixed(1);
  const jpgKB = (fs.statSync(jpgPath).size / 1024).toFixed(1);
  console.log(`${c.name}: box=${JSON.stringify(c.box)} -> ${c.outW}x${c.outH} | webp=${webpKB} KB | jpg=${jpgKB} KB`);
}

// Render logo.png (1600px wide) from public/images/logo.svg
const logoSvg = fs.readFileSync(path.join(root, 'public', 'images', 'logo.svg'));
await sharp(logoSvg, { density: 150 })
  .resize(1600, 520, { fit: 'contain', background: '#FFFFFF' })
  .png({ compressionLevel: 9 })
  .toFile(path.join(root, 'public', 'images', 'logo.png'));
console.log(`logo.png: ${(fs.statSync(path.join(root, 'public', 'images', 'logo.png')).size / 1024).toFixed(1)} KB`);

// Render favicon PNGs: 32, 192, 512
const favSvg = fs.readFileSync(path.join(root, 'public', 'favicon.svg'));
for (const size of [32, 192, 512]) {
  const out = path.join(root, 'public', `favicon-${size}.png`);
  await sharp(favSvg, { density: 300 })
    .resize(size, size, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(out);
  console.log(`favicon-${size}.png: ${(fs.statSync(out).size / 1024).toFixed(1)} KB`);
}
