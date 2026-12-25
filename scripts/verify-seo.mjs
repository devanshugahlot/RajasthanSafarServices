import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const packages = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'packages.json'), 'utf8'));
const destinations = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'destinations.json'), 'utf8'));

const routes = [
  '/',
  '/packages/',
  '/destinations/',
  '/car-rental/',
  '/about/',
  '/contact/',
  ...packages.map((p) => `/packages/${p.slug}/`),
  ...destinations.map((d) => `/destinations/${d.id}/`),
];

const errors = [];
const warnings = [];
const titles = new Map();
const descs = new Map();

function checkAssetExists(urlOrPath, context) {
  const clean = urlOrPath.replace(/^https:\/\/rajasthansafarservices\.in/, '').split('?')[0];
  if (/^https?:\/\//i.test(clean)) return;
  const full = path.join(distDir, clean.replace(/^\//, ''));
  if (!fs.existsSync(full)) {
    errors.push(`[MISSING ASSET] ${context}: ${clean}`);
  }
}

for (const route of routes) {
  const filePath =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.replace(/^\/+|\/+$/g, ''), 'index.html');

  if (!fs.existsSync(filePath)) {
    errors.push(`[MISSING HTML] ${route} -> ${filePath}`);
    continue;
  }

  const html = fs.readFileSync(filePath, 'utf8');

  // Title
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) errors.push(`[NO TITLE] ${route}`);
  if (titles.has(title)) errors.push(`[DUP TITLE] ${route} duplicates ${titles.get(title)}: ${title}`);
  titles.set(title, route);
  if (title.length < 28 || title.length > 68) {
    warnings.push(`[TITLE LEN ${title.length}] ${route}: "${title}"`);
  }

  // Description
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (!desc) errors.push(`[NO DESC] ${route}`);
  if (descs.has(desc)) errors.push(`[DUP DESC] ${route} duplicates ${descs.get(desc)}`);
  descs.set(desc, route);
  if (desc.length < 110 || desc.length > 170) {
    warnings.push(`[DESC LEN ${desc.length}] ${route}: ${desc.length} chars`);
  }

  // Canonical
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const expectedCanon = `https://rajasthansafarservices.in${route}`;
  if (!canonMatch || canonMatch[1] !== expectedCanon) {
    errors.push(`[BAD CANONICAL] ${route}: got "${canonMatch?.[1]}" expected "${expectedCanon}"`);
  }

  // Exactly one H1
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) errors.push(`[H1 COUNT ${h1Count}] ${route}`);

  // OG Image exists
  const ogImgMatch = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i);
  if (ogImgMatch) checkAssetExists(ogImgMatch[1], `${route} og:image`);
  else errors.push(`[NO OG IMAGE] ${route}`);

  // Validate all favicon/manifest links on home
  if (route === '/') {
    const linkMatches = [...html.matchAll(/<link[^>]+rel="(?:icon|apple-touch-icon|manifest|preload)"[^>]+href="([^"]+)"/gi)];
    for (const m of linkMatches) checkAssetExists(m[1], 'home link');
  }

  // JSON-LD validation
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) errors.push(`[NO JSON-LD] ${route}`);
  for (const m of ldMatches) {
    const raw = m[1].trim();
    try {
      const parsed = JSON.parse(raw);
      const flat = JSON.stringify(parsed);
      if (/"offers"\s*:|"priceRange"\s*:|"AggregateRating"|"ratingValue"|"reviewCount"|₹/i.test(flat)) {
        errors.push(`[FORBIDDEN SCHEMA FIELD] ${route}: found price/offers/rating in JSON-LD`);
      }
      if (/rajsthansafarservices\.com|vercel\.app|localhost|example\.com|Supriya|XXXXX/i.test(flat)) {
        errors.push(`[BAD TOKEN IN SCHEMA] ${route}`);
      }
    } catch (err) {
      errors.push(`[INVALID JSON-LD] ${route}: ${err.message}`);
    }
  }

  // Forbidden domain/placeholder leaks in <head>
  const headHtml = html.split('</head>')[0];
  if (/rajsthansafarservices\.com|vercel\.app|localhost|example\.com|Supriya|XXXXX|priceRange|"offers"/i.test(headHtml)) {
    errors.push(`[BAD TOKEN IN HEAD] ${route}`);
  }

  // Strict guard: NO resource URL (<script src>, <link href> except canonical/alternate, <img src>, <source srcset>, manifest)
  // may point to an absolute URL on the site's own domain (prevents ERR_NAME_NOT_RESOLVED when custom DNS isn't live yet).
  const ownDomainRe = /^https?:\/\/(?:www\.)?(?:rajasthansafarservices\.in|rajasthansafarservices\.vercel\.app)(?:\/|$)/i;
  for (const m of html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)) {
    if (ownDomainRe.test(m[1])) {
      errors.push(`[ABS RESOURCE] ${route} <script src="${m[1]}"> must be root-relative`);
    }
  }
  for (const m of html.matchAll(/<link\b([^>]*)>/gi)) {
    const attrs = m[1];
    const relMatch = attrs.match(/\brel=["']([^"']+)["']/i);
    const hrefMatch = attrs.match(/\bhref=["']([^"']+)["']/i);
    if (!hrefMatch) continue;
    const rel = (relMatch?.[1] || '').toLowerCase();
    if (rel === 'canonical' || rel === 'alternate') continue;
    if (ownDomainRe.test(hrefMatch[1])) {
      errors.push(`[ABS RESOURCE] ${route} <link rel="${rel}" href="${hrefMatch[1]}"> must be root-relative`);
    }
  }
  for (const m of html.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)) {
    if (ownDomainRe.test(m[1])) {
      errors.push(`[ABS RESOURCE] ${route} <img src="${m[1]}"> must be root-relative`);
    }
  }
  for (const m of html.matchAll(/<source\b[^>]*\bsrcset=["']([^"']+)["'][^>]*>/gi)) {
    const firstUrl = m[1].trim().split(/\s+/)[0];
    if (ownDomainRe.test(firstUrl)) {
      errors.push(`[ABS RESOURCE] ${route} <source srcset="${m[1]}"> must be root-relative`);
    }
  }
}

// Check 404.html
const nfPath = path.join(distDir, '404.html');
if (!fs.existsSync(nfPath)) {
  errors.push('[MISSING 404.html]');
} else {
  const nf = fs.readFileSync(nfPath, 'utf8');
  if (!/noindex,\s*follow/i.test(nf)) errors.push('[404 MISSING NOINDEX]');
  if (/<link\s+rel="canonical"/i.test(nf)) errors.push('[404 SHOULD NOT HAVE CANONICAL]');
}

// Check sitemap.xml
const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const uniqueLocs = new Set(locs);
if (locs.length !== routes.length) errors.push(`[SITEMAP COUNT] got ${locs.length} expected ${routes.length}`);
if (uniqueLocs.size !== locs.length) errors.push('[SITEMAP DUPLICATES FOUND]');
for (const l of locs) {
  if (!l.startsWith('https://rajasthansafarservices.in/') || !l.endsWith('/')) {
    errors.push(`[BAD SITEMAP URL] ${l}`);
  }
}

// Check robots.txt
const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
if (!robots.includes('Sitemap: https://rajasthansafarservices.in/sitemap.xml')) {
  errors.push('[ROBOTS BAD SITEMAP]');
}

// Print report
console.log(`\n=== SEO VERIFICATION REPORT ===`);
console.log(`Indexable routes verified: ${routes.length}`);
console.log(`Sitemap URLs: ${locs.length}`);
console.log(`Warnings: ${warnings.length}`);
for (const w of warnings) console.log(`  WARN: ${w}`);
console.log(`Errors: ${errors.length}`);
for (const e of errors) console.error(`  ERR:  ${e}`);

if (errors.length > 0) {
  process.exit(1);
}
console.log('ALL SEO CHECKS PASSED!');
