import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const src =
  'C:/Users/dell/.gemini/antigravity/brain/1c3f8616-c472-4285-8073-3304c387ccf6/.user_uploaded/media_1797998845525_e9d6466b.jpg';
const outDir = path.join(process.cwd(), 'public', 'images');

// Keep an untouched backup copy of the uploaded logo
fs.copyFileSync(src, path.join(outDir, 'logo-original.jpg'));

const { data, info } = await sharp(src)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
console.log(`Source logo: ${width}x${height} (${channels}ch)`);

// Smooth luminance-based alpha extraction with edge-color unmultiplication
// Removes solid black background & enclosed loops cleanly while keeping glowing gold edges crisp!
const LOW = 16;  // fully transparent <= 16
const HIGH = 56; // fully opaque >= 56

for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  const maxC = Math.max(r, g, b);

  if (maxC <= LOW) {
    data[i + 3] = 0;
  } else if (maxC < HIGH) {
    const t = (maxC - LOW) / (HIGH - LOW);
    // Smoothstep curve for ultra-clean anti-aliased edges
    const a = t * t * (3 - 2 * t);
    // Gently boost RGB to prevent dark/black edge halo against maroon
    const boost = Math.min(1 / Math.max(a, 0.25), 2.4);
    data[i] = Math.min(255, Math.round(r * boost));
    data[i + 1] = Math.min(255, Math.round(g * boost));
    data[i + 2] = Math.min(255, Math.round(b * boost));
    data[i + 3] = Math.round(a * 255);
  } else {
    data[i + 3] = 255;
  }
}

// Reconstruct RGBA buffer, trim empty outer margin, add small balanced padding
const trimmed = await sharp(data, { raw: { width, height, channels: 4 } })
  .trim({ threshold: 4 })
  .extend({ top: 10, bottom: 10, left: 12, right: 12, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .toBuffer({ resolveWithObject: true });

console.log(`Trimmed transparent logo: ${trimmed.info.width}x${trimmed.info.height}`);

const pngOut = path.join(outDir, 'logo-custom.png');
const webpOut = path.join(outDir, 'logo-custom.webp');

await sharp(trimmed.data, { raw: trimmed.info })
  .png({ compressionLevel: 9 })
  .toFile(pngOut);

await sharp(trimmed.data, { raw: trimmed.info })
  .webp({ quality: 92, alphaQuality: 95, effort: 6 })
  .toFile(webpOut);

console.log(
  `Saved logo-custom.png (${(fs.statSync(pngOut).size / 1024).toFixed(1)} KB) & logo-custom.webp (${(
    fs.statSync(webpOut).size / 1024
  ).toFixed(1)} KB)`
);

// Create royal deep maroon OG social image (1200x630) featuring the exact new logo
const logoForOg = await sharp(pngOut)
  .resize({ width: 1060, height: 420, fit: 'inside' })
  .toBuffer();

await sharp({
  create: { width: 1200, height: 630, channels: 4, background: '#4D1111' },
})
  .composite([{ input: logoForOg, gravity: 'center' }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(outDir, 'logo.png'));

console.log('Saved public/images/logo.png (1200x630 royal maroon OG card)');

// Create square preview on deep maroon (#4D1111) to visually verify transparency & zero black halo
const logoForPrev = await sharp(pngOut)
  .resize({ width: 1500, fit: 'inside' })
  .toBuffer();

await sharp({
  create: { width: 1620, height: 600, channels: 4, background: '#4D1111' },
})
  .composite([{ input: logoForPrev, gravity: 'center' }])
  .png()
  .toFile('C:/Users/dell/.gemini/antigravity/brain/1c3f8616-c472-4285-8073-3304c387ccf6/scratch/user-logo-maroon-preview.png');

// Also preview on a warm lighter gold/sandstone header gradient (simulates bright hero sky!)
const heroBgSvg = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1620" height="600">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3A1212" />
        <stop offset="60%" stop-color="#7A3E24" />
        <stop offset="100%" stop-color="#B68149" />
      </linearGradient>
    </defs>
    <rect width="1620" height="600" fill="url(#g)" />
  </svg>
`);

await sharp(heroBgSvg)
  .composite([{ input: logoForPrev, gravity: 'center' }])
  .png()
  .toFile('C:/Users/dell/.gemini/antigravity/brain/1c3f8616-c472-4285-8073-3304c387ccf6/scratch/user-logo-hero-preview.png');

// Extract square favicon (Crown + R area from the transparent logo) on deep maroon rounded square
const tw = trimmed.info.width;
const th = trimmed.info.height;
// Crown + R sits roughly from x=29% to x=51%, y=4% to y=82%
const favBox = {
  left: Math.round(tw * 0.295),
  top: Math.round(th * 0.03),
  width: Math.round(tw * 0.215),
  height: Math.round(th * 0.78),
};

const crownR = await sharp(trimmed.data, { raw: trimmed.info })
  .extract(favBox)
  .trim({ threshold: 6 })
  .toBuffer();

for (const size of [32, 192, 512]) {
  const innerSize = Math.round(size * 0.8);
  const bgSvg = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
      <rect width="${size}" height="${size}" rx="${Math.round(size * 0.19)}" fill="#4D1111" />
      <rect x="${Math.max(1, size * 0.03)}" y="${Math.max(1, size * 0.03)}" width="${size - Math.max(2, size * 0.06)}" height="${size - Math.max(2, size * 0.06)}" rx="${Math.round(size * 0.16)}" fill="none" stroke="#C9A227" stroke-width="${Math.max(1, size * 0.025)}" />
    </svg>
  `);
  const resizedMark = await sharp(crownR)
    .resize(innerSize, innerSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();

  await sharp(bgSvg)
    .composite([{ input: resizedMark, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(process.cwd(), 'public', `favicon-${size}.png`));
}
console.log('Saved favicon-32.png, favicon-192.png, favicon-512.png');
