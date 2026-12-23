import path from 'node:path';
import sharp from 'sharp';

const pngOut = path.join(process.cwd(), 'public', 'images', 'logo-custom.png');
const meta = await sharp(pngOut).metadata();
const tw = meta.width;
const th = meta.height;

// Pure Crown + R area in trimmed transparent logo
const favBox = {
  left: Math.round(tw * 0.295),
  top: Math.round(th * 0.02),
  width: Math.round(tw * 0.192),
  height: Math.round(th * 0.78),
};

const rawMark = await sharp(pngOut)
  .extract(favBox)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

// Keep only the Crown + R (connected components that start left of the arch / letter 'a')
const mw = rawMark.info.width;
const mh = rawMark.info.height;
const ch = rawMark.info.channels;
const data = Buffer.from(rawMark.data);
const visited = new Uint8Array(mw * mh);
const threshold = 10;
const xCutoff = Math.round(mw * 0.75);

for (let y = 0; y < mh; y++) {
  for (let x = 0; x < mw; x++) {
    const startIdx = y * mw + x;
    if (visited[startIdx] || data[startIdx * ch + 3] <= threshold) continue;

    // BFS flood fill for this connected component
    const stack = [startIdx];
    const pixels = [];
    let minX = x;
    visited[startIdx] = 1;

    while (stack.length > 0) {
      const idx = stack.pop();
      pixels.push(idx);
      const px = idx % mw;
      const py = (idx - px) / mw;
      if (px < minX) minX = px;

      if (px > 0 && !visited[idx - 1] && data[(idx - 1) * ch + 3] > threshold) {
        visited[idx - 1] = 1;
        stack.push(idx - 1);
      }
      if (px + 1 < mw && !visited[idx + 1] && data[(idx + 1) * ch + 3] > threshold) {
        visited[idx + 1] = 1;
        stack.push(idx + 1);
      }
      if (py > 0 && !visited[idx - mw] && data[(idx - mw) * ch + 3] > threshold) {
        visited[idx - mw] = 1;
        stack.push(idx - mw);
      }
      if (py + 1 < mh && !visited[idx + mw] && data[(idx + mw) * ch + 3] > threshold) {
        visited[idx + mw] = 1;
        stack.push(idx + mw);
      }
    }

    // Remove stray islands belonging to the arch line or adjacent letter 'a'
    if (minX >= xCutoff) {
      for (const idx of pixels) {
        data[idx * ch + 3] = 0;
      }
    }
  }
}

const crownR = await sharp(data, { raw: { width: mw, height: mh, channels: ch } })
  .trim({ threshold: 6 })
  .png()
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
    .png()
    .toBuffer();

  await sharp(bgSvg)
    .composite([{ input: resizedMark, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(process.cwd(), 'public', `favicon-${size}.png`));
}
console.log('Saved favicon-32.png, favicon-192.png, favicon-512.png');
