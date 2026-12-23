import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const src =
  'C:/Users/dell/.gemini/antigravity/brain/1c3f8616-c472-4285-8073-3304c387ccf6/.user_uploaded/media_1798003836079_4ca11c11.jpg';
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

// Sample average corner cream background color
const sample = (x, y) => {
  const i = (y * width + x) * 4;
  return [data[i], data[i + 1], data[i + 2]];
};
const corners = [
  sample(6, 6),
  sample(width - 7, 6),
  sample(6, height - 7),
  sample(width - 7, height - 7),
];
const BR = Math.round(corners.reduce((s, c) => s + c[0], 0) / 4);
const BG = Math.round(corners.reduce((s, c) => s + c[1], 0) / 4);
const BB = Math.round(corners.reduce((s, c) => s + c[2], 0) / 4);
console.log(`Detected cream background: rgb(${BR}, ${BG}, ${BB})`);

// Clean alpha matting / color unmixing from solid cream background
const origBuf = Buffer.from(data);
const LOW = 15;   // JPEG background noise stays 100% transparent
const HIGH = 105; // Solid ink/gold edges hit 100% opaque

for (let i = 0; i < origBuf.length; i += 4) {
  const r = origBuf[i];
  const g = origBuf[i + 1];
  const b = origBuf[i + 2];

  const dr = Math.max(0, BR - r);
  const dg = Math.max(0, BG - g);
  const db = Math.max(0, BB - b);
  const diff = Math.max(dr, dg, db);

  if (diff <= LOW) {
    origBuf[i + 3] = 0;
  } else if (diff < HIGH) {
    const t = (diff - LOW) / (HIGH - LOW);
    // Smoothstep alpha for razor-clean edges
    const a = t * t * (3 - 2 * t);
    // Unmix background cream color to eliminate haloing on both light & dark surfaces
    const effA = Math.max(a, 0.2);
    origBuf[i] = Math.max(0, Math.min(255, Math.round((r - (1 - effA) * BR) / effA)));
    origBuf[i + 1] = Math.max(0, Math.min(255, Math.round((g - (1 - effA) * BG) / effA)));
    origBuf[i + 2] = Math.max(0, Math.min(255, Math.round((b - (1 - effA) * BB) / effA)));
    origBuf[i + 3] = Math.round(a * 255);
  } else {
    origBuf[i + 3] = 255;
  }
}

// Trim transparent margins and find bounding box using exact same crop for both variants
const trimmedOrig = await sharp(origBuf, { raw: { width, height, channels: 4 } })
  .trim({ threshold: 6 })
  .extend({ top: 10, bottom: 10, left: 12, right: 12, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .raw()
  .toBuffer({ resolveWithObject: true });

const tw = trimmedOrig.info.width;
const th = trimmedOrig.info.height;
console.log(`Trimmed transparent logo: ${tw}x${th}`);

// 1) Save exact original crimson + gold + maroon transparent logo (for cream/light headers, print, OG)
const pngOrigOut = path.join(outDir, 'logo-custom.png');
const webpOrigOut = path.join(outDir, 'logo-custom.webp');

await sharp(trimmedOrig.data, { raw: { width: tw, height: th, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toFile(pngOrigOut);

await sharp(trimmedOrig.data, { raw: { width: tw, height: th, channels: 4 } })
  .webp({ quality: 92, alphaQuality: 95, effort: 6 })
  .toFile(webpOrigOut);

// 2) Build dark-background variant (for deep maroon footer & dark surfaces):
// Flip crimson/dark-maroon typography to royal warm ivory (#FFF8EB),
// while preserving ALL gold crowns, gold arches, gold divider, gold Hawa Mahal, and small ruby gems!
const darkBuf = Buffer.from(trimmedOrig.data);
for (let y = 0; y < th; y++) {
  for (let x = 0; x < tw; x++) {
    const i = (y * tw + x) * 4;
    const a = darkBuf[i + 3];
    if (a < 10) continue;

    const r = darkBuf[i];
    const g = darkBuf[i + 1];
    const b = darkBuf[i + 2];

    // Identify gold pixels vs crimson/dark-maroon ink:
    // Gold has strong green relative to red (g / r > 0.50) and high warmth (r - b > 35)
    // Dark maroon / crimson has low green (g < 85 && g / max(r,1) < 0.45) and low blue (b < 80)
    const isLeftCrown = y < Math.round(th * 0.4) && x < Math.round(tw * 0.28);
    const isRightCrown =
      y < Math.round(th * 0.318) && x > Math.round(tw * 0.33) && x < Math.round(tw * 0.5);
    const isHawaZone =
      x > Math.round(tw * 0.588) && x < Math.round(tw * 0.778) && y <= 170;
    const isProtectedArt = isLeftCrown || isRightCrown || isHawaZone;
    const isGold = g > 92 && r > 125 && r - b > 42;
    const isCrimsonOrMaroon = !isProtectedArt && !isGold && r < 225 && g < 84 && b < 80;

    if (isCrimsonOrMaroon) {
      // Smooth blend along crimson-to-gold anti-aliased edge
      const goldness = Math.max(0, Math.min(1, (g - 42) / 48));
      const ir = 255;
      const ig = 247;
      const ib = 229;
      darkBuf[i] = Math.round(ir * (1 - goldness) + r * goldness);
      darkBuf[i + 1] = Math.round(ig * (1 - goldness) + g * goldness);
      darkBuf[i + 2] = Math.round(ib * (1 - goldness) + b * goldness);
    }
  }
}

const pngDarkOut = path.join(outDir, 'logo-custom-dark.png');
const webpDarkOut = path.join(outDir, 'logo-custom-dark.webp');

await sharp(darkBuf, { raw: { width: tw, height: th, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toFile(pngDarkOut);

await sharp(darkBuf, { raw: { width: tw, height: th, channels: 4 } })
  .webp({ quality: 92, alphaQuality: 95, effort: 6 })
  .toFile(webpDarkOut);

console.log(
  `Saved logo-custom.png (${(fs.statSync(pngOrigOut).size / 1024).toFixed(1)} KB), ` +
    `logo-custom.webp (${(fs.statSync(webpOrigOut).size / 1024).toFixed(1)} KB), ` +
    `logo-custom-dark.png (${(fs.statSync(pngDarkOut).size / 1024).toFixed(1)} KB), ` +
    `logo-custom-dark.webp (${(fs.statSync(webpDarkOut).size / 1024).toFixed(1)} KB)`
);

// 3) Create royal warm-cream OG image (1200x630) with subtle gold border & exact original crimson+gold logo
const logoForOg = await sharp(pngOrigOut)
  .resize({ width: 1060, height: 420, fit: 'inside' })
  .toBuffer();

const ogBgSvg = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#FEF8E4" />
    <rect x="18" y="18" width="1164" height="594" rx="18" fill="none" stroke="#C9A227" stroke-width="4" />
    <rect x="28" y="28" width="1144" height="574" rx="12" fill="none" stroke="#7A1E1E" stroke-width="1.5" opacity="0.45" />
  </svg>
`);

await sharp(ogBgSvg)
  .composite([{ input: logoForOg, gravity: 'center' }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(outDir, 'logo.png'));

console.log('Saved public/images/logo.png (1200x630 royal cream OG card)');

// 4) Extract spotless Crown + R favicon using connected-component filtering
const favBox = {
  left: Math.round(tw * 0.33),
  top: Math.round(th * 0.02),
  width: Math.round(tw * 0.22),
  height: Math.round(th * 0.78),
};

const rawMark = await sharp(trimmedOrig.data, { raw: { width: tw, height: th, channels: 4 } })
  .extract(favBox)
  .raw()
  .toBuffer({ resolveWithObject: true });

const mw = rawMark.info.width;
const mh = rawMark.info.height;
const mdata = Buffer.from(rawMark.data);
const visited = new Uint8Array(mw * mh);
const alphaThr = 12;
const xCut = Math.round(mw * 0.72); // drops adjacent 'a' & arch tip

for (let y = 0; y < mh; y++) {
  for (let x = 0; x < mw; x++) {
    const startIdx = y * mw + x;
    if (visited[startIdx] || mdata[startIdx * 4 + 3] <= alphaThr) continue;

    const stack = [startIdx];
    const pixels = [];
    let minX = x;
    let maxX = x;
    let minY = y;
    let maxY = y;
    visited[startIdx] = 1;

    while (stack.length > 0) {
      const idx = stack.pop();
      pixels.push(idx);
      const px = idx % mw;
      const py = (idx - px) / mw;
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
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

    // Remove stray left gold divider bar, right 'a' island, or top-right arch sliver
    const isLeftDivider = maxX < Math.round(mw * 0.06);
    const isArchSliver = minX > Math.round(mw * 0.56) && maxY < Math.round(mh * 0.54);
    if (minX >= xCut || isLeftDivider || isArchSliver) {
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
      <rect width="${size}" height="${size}" rx="${Math.round(size * 0.19)}" fill="#FEF8E4" />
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

// 5) Visual inspection previews
const prevOrig = await sharp(pngOrigOut).resize({ width: 1480, fit: 'inside' }).toBuffer();
const prevDark = await sharp(pngDarkOut).resize({ width: 1480, fit: 'inside' }).toBuffer();

await sharp({
  create: { width: 1620, height: 560, channels: 4, background: '#FBF5EA' },
})
  .composite([{ input: prevOrig, gravity: 'center' }])
  .png()
  .toFile(path.join(scratchDir, 'v2-logo-cream-preview.png'));

await sharp({
  create: { width: 1620, height: 560, channels: 4, background: '#4D1111' },
})
  .composite([{ input: prevDark, gravity: 'center' }])
  .png()
  .toFile(path.join(scratchDir, 'v2-logo-maroon-preview.png'));

await sharp({
  create: { width: 1620, height: 560, channels: 4, background: '#4D1111' },
})
  .composite([{ input: prevOrig, gravity: 'center' }])
  .png()
  .toFile(path.join(scratchDir, 'v2-logo-orig-on-maroon-compare.png'));

console.log('Saved visual previews to scratch/');
