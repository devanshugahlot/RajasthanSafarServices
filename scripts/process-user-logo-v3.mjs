import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const src =
  'C:/Users/dell/.gemini/antigravity/brain/1c3f8616-c472-4285-8073-3304c387ccf6/.user_uploaded/media_1798004828715_9fc14103.jpg';
const outDir = path.join(process.cwd(), 'public', 'images');
const scratchDir =
  'C:/Users/dell/.gemini/antigravity/brain/1c3f8616-c472-4285-8073-3304c387ccf6/scratch';

fs.mkdirSync(scratchDir, { recursive: true });
fs.copyFileSync(src, path.join(outDir, 'logo-original.jpg'));

const { data, info } = await sharp(src)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height } = info;
console.log(`Source logo: ${width}x${height}`);

// Smooth luminance-based alpha extraction with edge-color unmultiplication
// Removes solid pure black background & enclosed letter loops cleanly while keeping glowing gold/white crisp!
const LOW = 14;
const HIGH = 58;

for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  const maxC = Math.max(r, g, b);

  if (maxC <= LOW) {
    data[i + 3] = 0;
  } else if (maxC < HIGH) {
    const t = (maxC - LOW) / (HIGH - LOW);
    const a = t * t * (3 - 2 * t); // smoothstep anti-aliasing
    const boost = Math.min(1 / Math.max(a, 0.22), 2.5);
    data[i] = Math.min(255, Math.round(r * boost));
    data[i + 1] = Math.min(255, Math.round(g * boost));
    data[i + 2] = Math.min(255, Math.round(b * boost));
    data[i + 3] = Math.round(a * 255);
  } else {
    data[i + 3] = 255;
  }
}

const trimmed = await sharp(data, { raw: { width, height, channels: 4 } })
  .trim({ threshold: 4 })
  .extend({ top: 10, bottom: 10, left: 12, right: 12, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .raw()
  .toBuffer({ resolveWithObject: true });

const tw = trimmed.info.width;
const th = trimmed.info.height;
console.log(`Trimmed transparent logo: ${tw}x${th}`);

const pngOut = path.join(outDir, 'logo-custom.png');
const webpOut = path.join(outDir, 'logo-custom.webp');

await sharp(trimmed.data, { raw: { width: tw, height: th, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toFile(pngOut);

await sharp(trimmed.data, { raw: { width: tw, height: th, channels: 4 } })
  .webp({ quality: 92, alphaQuality: 95, effort: 6 })
  .toFile(webpOut);

console.log(
  `Saved logo-custom.png (${(fs.statSync(pngOut).size / 1024).toFixed(1)} KB) & logo-custom.webp (${(
    fs.statSync(webpOut).size / 1024
  ).toFixed(1)} KB)`
);

// Royal deep maroon OG social image (1200x630) with subtle gold double frame
const logoForOg = await sharp(pngOut)
  .resize({ width: 1060, height: 420, fit: 'inside' })
  .toBuffer();

const ogBgSvg = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#4D1111" />
    <rect x="18" y="18" width="1164" height="594" rx="18" fill="none" stroke="#C9A227" stroke-width="4" />
    <rect x="28" y="28" width="1144" height="574" rx="12" fill="none" stroke="#E3C35A" stroke-width="1.5" opacity="0.45" />
  </svg>
`);

await sharp(ogBgSvg)
  .composite([{ input: logoForOg, gravity: 'center' }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(outDir, 'logo.png'));

console.log('Saved public/images/logo.png (1200x630 royal maroon OG card)');

// Spotless Crown + R favicon via connected-component filtering
const favBox = {
  left: Math.round(tw * 0.295),
  top: Math.round(th * 0.01),
  width: Math.round(tw * 0.235),
  height: Math.round(th * 0.8),
};

const rawMark = await sharp(trimmed.data, { raw: { width: tw, height: th, channels: 4 } })
  .extract(favBox)
  .raw()
  .toBuffer({ resolveWithObject: true });

const mw = rawMark.info.width;
const mh = rawMark.info.height;
const mdata = Buffer.from(rawMark.data);

// Snip the thin upper-right gold arch sliver where it nearly kisses the R bowl
for (let y = 0; y <= Math.round(mh * 0.51); y++) {
  for (let x = Math.round(mw * 0.728); x < mw; x++) {
    mdata[(y * mw + x) * 4 + 3] = 0;
  }
}

const visited = new Uint8Array(mw * mh);
const alphaThr = 12;

for (let y = 0; y < mh; y++) {
  for (let x = 0; x < mw; x++) {
    const startIdx = y * mw + x;
    if (visited[startIdx] || mdata[startIdx * 4 + 3] <= alphaThr) continue;

    const stack = [startIdx];
    const pixels = [];
    let minX = x;
    let maxX = x;
    let maxY = y;
    visited[startIdx] = 1;

    while (stack.length > 0) {
      const idx = stack.pop();
      pixels.push(idx);
      const px = idx % mw;
      const py = (idx - px) / mw;
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py > maxY) maxY = py;

      if (px > 0 && !visited[idx - 1] && mdata[(idx - 1) * 4 + 3] > alphaThr) {
        visited[idx - 1] = 1;
        stack.push(idx - 1);
      }
      if (px + 1 < mw && !visited[idx + 1] && mdata[(idx + 1) * 4 + 3] > alphaThr) {
        visited[idx + 1] = 1;
        stack.push(idx + 1);
      }
      if (py > 0 && !visited[idx - mw] && mdata[(idx - mw) * 4 + 3] > alphaThr) {
        visited[idx - mw] = 1;
        stack.push(idx - mw);
      }
      if (py + 1 < mh && !visited[idx + mw] && mdata[(idx + mw) * 4 + 3] > alphaThr) {
        visited[idx + mw] = 1;
        stack.push(idx + mw);
      }
    }

    // Remove stray left gold divider bar, right 'a' island, and top-right gold arch sliver
    const isLeftDivider = maxX < Math.round(mw * 0.08);
    const isRightLetter = minX >= Math.round(mw * 0.72);
    const isArchSliver = minX > Math.round(mw * 0.56) && maxY < Math.round(mh * 0.62);
    if (isLeftDivider || isRightLetter || isArchSliver) {
      for (const idx of pixels) {
        mdata[idx * 4 + 3] = 0;
      }
    }
  }
}

const crownR = await sharp(mdata, { raw: { width: mw, height: mh, channels: 4 } })
  .trim({ threshold: 6 })
  .png()
  .toBuffer();

for (const size of [32, 192, 512]) {
  const innerSize = Math.round(size * 0.8);
  const bgSvg = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
      <rect width="${size}" height="${size}" rx="${Math.round(size * 0.19)}" fill="#4D1111" />
      <rect x="${Math.max(1, size * 0.03)}" y="${Math.max(1, size * 0.03)}" width="${size - Math.max(2, size * 0.06)}" height="${size - Math.max(2, size * 0.06)}" rx="${Math.round(size * 0.16)}" fill="none" stroke="#C9A227" stroke-width="${Math.max(1, size * 0.03)}" />
    </svg>
  `);
  const resizedMark = await sharp(crownR)
    .resize(innerSize, innerSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  await sharp(bgSvg)
    .composite([{ input: resizedMark, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(process.cwd(), 'public', `favicon-${size}.png`));
}
console.log('Saved favicon-32.png, favicon-192.png, favicon-512.png');

// Visual previews on deep maroon & warm hero sky gradient
const prev = await sharp(pngOut).resize({ width: 1480, fit: 'inside' }).toBuffer();

await sharp({
  create: { width: 1620, height: 560, channels: 4, background: '#4D1111' },
})
  .composite([{ input: prev, gravity: 'center' }])
  .png()
  .toFile(path.join(scratchDir, 'v3-logo-maroon-preview.png'));

const heroSvg = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1620" height="560">
    <defs>
      <linearGradient id="hg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3A1212" />
        <stop offset="60%" stop-color="#7A3E24" />
        <stop offset="100%" stop-color="#B68149" />
      </linearGradient>
    </defs>
    <rect width="1620" height="560" fill="url(#hg)" />
  </svg>
`);

await sharp(heroSvg)
  .composite([{ input: prev, gravity: 'center' }])
  .png()
  .toFile(path.join(scratchDir, 'v3-logo-hero-preview.png'));

console.log('Saved v3 visual previews to scratch/');
