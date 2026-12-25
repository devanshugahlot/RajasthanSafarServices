import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const imagesDir = path.join(publicDir, 'images');
const ogDir = path.join(imagesDir, 'og');

fs.mkdirSync(ogDir, { recursive: true });

const packages = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'packages.json'), 'utf8'));
const destinations = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'destinations.json'), 'utf8'));

/**
 * Helper: pack PNG buffers into a valid multi-size binary Windows/Browser .ico file.
 * Supports 16, 32, and 48px PNG-in-ICO frames (Google, Chrome, Safari, Edge, Firefox).
 */
function buildIcoFromPngBuffers(entries) {
  // Header: 6 bytes (reserved=0, type=1 ICO, count=N)
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);

  const dirEntries = [];
  let offset = 6 + entries.length * 16;

  for (const { size, buffer } of entries) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
    entry.writeUInt8(0, 2); // color palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(buffer.length, 8); // size of image data
    entry.writeUInt32LE(offset, 12); // offset of image data
    dirEntries.push(entry);
    offset += buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...entries.map((e) => e.buffer)]);
}

// =====================================================================
// 1. GOOGLE-COMPLIANT FAVICON SET (48px multiples + apple-touch + ICO)
// =====================================================================
const iconSrc = path.join(publicDir, 'favicon-512.png');

const sizes = [48, 96, 144, 192, 512];
for (const size of sizes) {
  const outName = `favicon-${size}x${size}.png`;
  await sharp(iconSrc)
    .resize(size, size, { fit: 'contain', background: { r: 77, g: 17, b: 17, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, outName));
}
console.log('Generated favicon-48x48, 96x96, 144x144, 192x192, 512x512 PNGs');

// Solid square apple-touch-icon.png (180x180, no transparent corners)
const touchIconInner = await sharp(iconSrc)
  .resize(160, 160, { fit: 'contain', background: { r: 77, g: 17, b: 17, alpha: 0 } })
  .toBuffer();

await sharp({
  create: { width: 180, height: 180, channels: 4, background: '#4D1111' },
})
  .composite([{ input: touchIconInner, gravity: 'center' }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(publicDir, 'apple-touch-icon.png'));
console.log('Generated public/apple-touch-icon.png (180x180)');

// Multi-size public/favicon.ico (16x16, 32x32, 48x48)
const icoBuffers = [];
for (const sz of [16, 32, 48]) {
  const buf = await sharp(iconSrc)
    .resize(sz, sz, { fit: 'contain', background: { r: 77, g: 17, b: 17, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toBuffer();
  icoBuffers.push({ size: sz, buffer: buf });
}
fs.writeFileSync(path.join(publicDir, 'favicon.ico'), buildIcoFromPngBuffers(icoBuffers));
console.log('Generated public/favicon.ico (16, 32, 48px multi-size)');

// Clean square 512x512 Organization logo PNG (brand logo on royal deep maroon square)
const fullLogoBuf = await sharp(path.join(imagesDir, 'logo-custom.png'))
  .resize({ width: 452, height: 452, fit: 'inside' })
  .toBuffer();

const orgBgSvg = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
    <rect width="512" height="512" fill="#4D1111" />
    <rect x="18" y="18" width="476" height="476" rx="28" fill="none" stroke="#C9A227" stroke-width="6" />
    <rect x="30" y="30" width="452" height="452" rx="20" fill="none" stroke="#E3C35A" stroke-width="2" opacity="0.45" />
  </svg>
`);

await sharp(orgBgSvg)
  .composite([{ input: fullLogoBuf, gravity: 'center' }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(imagesDir, 'org-logo-512.png'));
console.log('Generated public/images/org-logo-512.png (512x512)');

// Web App Manifest
const manifest = {
  name: 'Rajasthan Safar Services',
  short_name: 'Rajasthan Safar',
  description: 'Rajasthan tour packages, desert safaris, wildlife tours, and private AC car rental with driver.',
  start_url: '/',
  display: 'standalone',
  theme_color: '#7A0A0F',
  background_color: '#F7ECDD',
  icons: [
    {
      src: '/favicon-192x192.png',
      sizes: '192x192',
      type: 'image/png',
    },
    {
      src: '/favicon-512x512.png',
      sizes: '512x512',
      type: 'image/png',
    },
    {
      src: '/favicon-512x512.png',
      sizes: '512x512',
      type: 'image/png',
      purpose: 'maskable',
    },
  ],
};
fs.writeFileSync(path.join(publicDir, 'site.webmanifest'), `${JSON.stringify(manifest, null, 2)}\n`);
console.log('Generated public/site.webmanifest');

// =====================================================================
// 2. BRANDED 1200x630 OPEN GRAPH IMAGES (DEFAULT + PACKAGES + DESTS)
// =====================================================================
function escXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Default OG image: Hawa Mahal + gradient + logo + brand tagline
const ogDefaultBg = await sharp(path.join(imagesDir, 'hawa-mahal.jpg'))
  .resize(1200, 630, { fit: 'cover', position: 'center' })
  .toBuffer();

const ogDefaultLogo = await sharp(path.join(imagesDir, 'logo-custom.png'))
  .resize({ width: 640, height: 220, fit: 'inside' })
  .toBuffer();

const ogDefaultOverlay = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs>
      <linearGradient id="ogd" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#300909" stop-opacity="0.78" />
        <stop offset="55%" stop-color="#4D1111" stop-opacity="0.62" />
        <stop offset="100%" stop-color="#260606" stop-opacity="0.88" />
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#ogd)" />
    <rect x="24" y="24" width="1152" height="582" rx="18" fill="none" stroke="#C9A227" stroke-width="3" opacity="0.85" />
    <text x="600" y="450" text-anchor="middle" font-family="Georgia, serif" font-size="34" font-weight="700" fill="#FFE8A3" letter-spacing="1.5">Journey Through the Land of Kings</text>
    <text x="600" y="502" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="500" fill="#FBF5EA" opacity="0.95">Tour Packages  •  Desert Safari  •  Private AC Car Rental</text>
    <text x="600" y="558" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="600" fill="#E3C35A" letter-spacing="2">rajasthansafarservices.in</text>
  </svg>
`);

await sharp(ogDefaultBg)
  .composite([
    { input: ogDefaultOverlay },
    { input: ogDefaultLogo, left: 280, top: 145 },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(path.join(imagesDir, 'og-default.jpg'));
console.log('Generated public/images/og-default.jpg (1200x630)');

// Small watermark logo for per-package & per-destination OG cards
const ogCornerLogo = await sharp(path.join(imagesDir, 'logo-custom.png'))
  .resize({ width: 320, height: 100, fit: 'inside' })
  .toBuffer();

async function createEntityOg(srcRel, outName, eyebrow, title) {
  const srcPath = path.join(publicDir, srcRel.replace(/^\//, ''));
  const base = await sharp(srcPath)
    .resize(1200, 630, { fit: 'cover', position: 'center' })
    .toBuffer();

  const overlay = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <defs>
        <linearGradient id="ogb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#260606" stop-opacity="0.55" />
          <stop offset="45%" stop-color="#260606" stop-opacity="0.2" />
          <stop offset="100%" stop-color="#2E0808" stop-opacity="0.88" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#ogb)" />
      <rect x="20" y="20" width="1160" height="590" rx="14" fill="none" stroke="#C9A227" stroke-width="2.5" opacity="0.8" />
      <text x="58" y="492" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#E3C35A" letter-spacing="3">${escXml(eyebrow.toUpperCase())}</text>
      <text x="58" y="544" font-family="Georgia, serif" font-size="40" font-weight="700" fill="#FFF8EB">${escXml(title.slice(0, 48))}</text>
      <text x="58" y="582" font-family="Arial, sans-serif" font-size="18" font-weight="600" fill="#F4E8D1" opacity="0.9">Rajasthan Safar Services  •  rajasthansafarservices.in</text>
    </svg>
  `);

  await sharp(base)
    .composite([
      { input: overlay },
      { input: ogCornerLogo, left: 54, top: 44 },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(ogDir, outName));
}

for (const pkg of packages) {
  await createEntityOg(pkg.image, `pkg-${pkg.slug}.jpg`, `${pkg.durationLabel} • ${pkg.category}`, pkg.title);
}
for (const dest of destinations) {
  await createEntityOg(dest.image, `dest-${dest.id}.jpg`, dest.nickname, `${dest.name} Tour & Sightseeing`);
}
console.log(`Generated ${packages.length} package OG images and ${destinations.length} destination OG images`);

// =====================================================================
// 3. WEBP CONVERSION FOR ALL LARGE SITE PHOTOS (KEEP ORIGINALS)
// =====================================================================
const convertList = [
  'hawa-mahal.jpg',
  'amber-fort.jpg',
  'city-palace-udaipur.jpg',
  'lake-pichola-sunset.jpg',
  'jaisalmer-fort.jpg',
  'sam-sand-dunes.jpg',
  'mehrangarh-fort.jpg',
  'pushkar-lake.jpg',
  'mount-abu.jpg',
  'ranthambore-tiger.jpg',
  'bikaner-junagarh.jpg',
  'rajasthani-folk-dance.jpg',
  'turbans-puppets.jpg',
  'desert-sunset-camp.jpg',
  'car-swift-dzire.jpg',
  'car-ertiga.jpg',
  'car-innova-crysta.jpg',
  'car-tempo-traveller.jpg',
];

let savedBytes = 0;
let origBytes = 0;
for (const file of convertList) {
  const srcPath = path.join(imagesDir, file);
  if (!fs.existsSync(srcPath)) continue;
  const webpPath = path.join(imagesDir, file.replace(/\.jpg$/i, '.webp'));
  const before = fs.statSync(srcPath).size;
  origBytes += before;

  await sharp(srcPath)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 })
    .toFile(webpPath);

  const after = fs.statSync(webpPath).size;
  savedBytes += before - after;
}
console.log(
  `Converted ${convertList.length} photos to WebP — total saved: ${(savedBytes / 1024 / 1024).toFixed(2)} MB (${Math.round(
    (savedBytes / Math.max(origBytes, 1)) * 100
  )}% smaller!)`
);
