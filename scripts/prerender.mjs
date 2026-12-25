import fs from 'node:fs';
import path from 'node:path';
import { siteConfig, siteUrl, siteUrlWithSlash } from '../src/data/siteConfig.js';
import {
  staticPagesSeo,
  getPackageSeo,
  getDestinationSeo,
  getAllIndexableRoutes,
  absUrl,
  canonicalUrl,
} from '../src/data/seoData.js';
import { packageSeoGuides, destinationSeoGuides, carRentalGuide } from '../src/data/seoCopy.js';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const publicDir = path.join(root, 'public');
const packages = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'packages.json'), 'utf8'));
const destinations = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'destinations.json'), 'utf8'));

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  throw new Error('dist/index.html not found. Run `vite build` before scripts/prerender.mjs.');
}

const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const today = new Date().toISOString().split('T')[0];

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderHeaderHtml() {
  return `
    <header style="padding:16px;background:#4D1111;color:#FBF5EA">
      <nav aria-label="Main navigation">
        <a href="/">Rajasthan Safar Services</a> |
        <a href="/packages/">Tour Packages</a> |
        <a href="/destinations/">Destinations</a> |
        <a href="/car-rental/">Car Rental</a> |
        <a href="/about/">About</a> |
        <a href="/contact/">Contact</a>
      </nav>
    </header>`;
}

function renderFooterHtml() {
  const featured = packages.filter((p) => p.featured).slice(0, 6);
  return `
    <footer style="padding:24px;background:#4D1111;color:#FBF5EA">
      <p><strong>${esc(siteConfig.brandName)}</strong> — ${esc(siteConfig.tagline)}</p>
      <p>${esc(siteConfig.address)}</p>
      <p>Call: <a href="${esc(siteConfig.phoneLink)}">${esc(siteConfig.phoneDisplay)}</a> | Email: <a href="mailto:${esc(siteConfig.email)}">${esc(siteConfig.email)}</a>${siteConfig.social?.instagram ? ` | <a href="${esc(siteConfig.social.instagram)}">Instagram</a>` : ''}</p>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/packages/">Tour Packages</a></li>
        <li><a href="/destinations/">Destinations</a></li>
        <li><a href="/car-rental/">Car Rental</a></li>
        <li><a href="/about/">About Us</a></li>
        <li><a href="/contact/">Contact Us</a></li>
      </ul>
      <ul>${featured.map((p) => `<li><a href="/packages/${esc(p.slug)}/">${esc(p.title)}</a></li>`).join('')}</ul>
      <ul>${destinations.map((d) => `<li><a href="/destinations/${esc(d.id)}/">${esc(d.name)}</a></li>`).join('')}</ul>
    </footer>`;
}

function wrapPage(mainHtml) {
  return `${renderHeaderHtml()}<main>${mainHtml}</main>${renderFooterHtml()}`;
}

function injectHeadAndBody(seo, bodyHtml) {
  let html = templateHtml;
  const fullTitle = esc(seo.title);
  const fullDesc = esc(seo.description);
  const canon = canonicalUrl(seo.path);
  const ogImg = absUrl(seo.ogImage || '/images/og-default.jpg');
  const isNoindex = seo.robots && seo.robots.includes('noindex');

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${fullTitle}</title>`);

  // Keep the hero LCP preload ONLY on the home page so inner pages never warn about unused preloads
  if (seo.path !== '/') {
    html = html.replace(/<link\s+rel="preload"\s+as="image"\s+href="\/images\/hawa-mahal\.webp"[^>]*>\s*/gi, '');
  }

  // Strip tags we will regenerate cleanly for this exact route
  html = html.replace(/<meta\s+name="(description|robots|google-site-verification|msvalidate\.01|twitter:[^"]+)"[^>]*>\s*/gi, '');
  html = html.replace(/<meta\s+property="og:[^"]+"[^>]*>\s*/gi, '');
  html = html.replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '');
  html = html.replace(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi, '');

  const headTags = [
    `<meta name="description" content="${fullDesc}" />`,
    `<meta name="robots" content="${esc(seo.robots || 'index, follow, max-image-preview:large')}" />`,
    !isNoindex ? `<link rel="canonical" href="${esc(canon)}" />` : '',
    `<meta property="og:site_name" content="${esc(siteConfig.brandName)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:type" content="${esc(seo.ogType || 'website')}" />`,
    `<meta property="og:url" content="${esc(canon)}" />`,
    `<meta property="og:title" content="${fullTitle}" />`,
    `<meta property="og:description" content="${fullDesc}" />`,
    `<meta property="og:image" content="${esc(ogImg)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${fullTitle}" />`,
    `<meta name="twitter:description" content="${fullDesc}" />`,
    `<meta name="twitter:image" content="${esc(ogImg)}" />`,
    siteConfig.googleSiteVerification
      ? `<meta name="google-site-verification" content="${esc(siteConfig.googleSiteVerification)}" />`
      : '',
    siteConfig.bingSiteVerification
      ? `<meta name="msvalidate.01" content="${esc(siteConfig.bingSiteVerification)}" />`
      : '',
    ...(seo.schemas || []).map(
      (s) =>
        `<script type="application/ld+json" data-rss-seo="true">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`
    ),
  ]
    .filter(Boolean)
    .join('\n    ');

  html = html.replace('</head>', `    ${headTags}\n  </head>`);
  html = html.replace(/<div id="root">[\s\S]*?<\/div>/i, `<div id="root">${bodyHtml}</div>`);
  return html;
}

function writeRoute(routePath, seo, bodyHtml) {
  const html = injectHeadAndBody(seo, wrapPage(bodyHtml));
  if (routePath === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html);
    return;
  }
  if (routePath === '/404.html') {
    fs.writeFileSync(path.join(distDir, '404.html'), html);
    return;
  }
  const cleanDir = routePath.replace(/^\/+|\/+$/g, '');
  const targetDir = path.join(distDir, cleanDir);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html);
}

// =====================================================================
// 1. HOME PAGE (/)
// =====================================================================
const featuredPkgs = packages.filter((p) => p.featured).slice(0, 6);
writeRoute(
  '/',
  staticPagesSeo.home,
  `
    <section>
      <h1>Rajasthan Tour Packages &amp; Car Rental with Driver by ${esc(siteConfig.brandName)}</h1>
      <p>${esc(siteConfig.tagline)} — handcrafted Rajasthan tour packages, Golden Triangle tours, Thar desert safaris, Ranthambore tiger safaris, and private AC car rental with experienced driver.</p>
      <p><a href="/packages/">Explore Tour Packages</a> | <a href="/car-rental/">Car Rental with Driver</a> | <a href="/contact/">Plan My Trip</a></p>
    </section>
    <section>
      <h2>Popular Rajasthan Tour Packages</h2>
      <ul>
        ${featuredPkgs
          .map(
            (p) =>
              `<li><a href="/packages/${esc(p.slug)}/"><strong>${esc(p.title)}</strong></a> — ${esc(p.durationLabel)} (${esc(p.cities.join(', '))}). ${esc(p.subtitle)}</li>`
          )
          .join('')}
      </ul>
    </section>
    <section>
      <h2>Top Rajasthan Destinations</h2>
      <ul>
        ${destinations
          .map(
            (d) =>
              `<li><a href="/destinations/${esc(d.id)}/"><strong>${esc(d.name)} — ${esc(d.nickname)}</strong></a>. ${esc(d.description)}</li>`
          )
          .join('')}
      </ul>
    </section>
    <section>
      <h2>Meet The Founder — ${esc(siteConfig.founder.name)}</h2>
      <p>${esc(siteConfig.founder.bio)}</p>
    </section>
    <section>
      <h2>Frequently Asked Questions</h2>
      ${siteConfig.faqs.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('')}
    </section>
  `
);

// =====================================================================
// 2. PACKAGES LIST (/packages/)
// =====================================================================
writeRoute(
  '/packages/',
  staticPagesSeo.packages,
  `
    <section>
      <h1>Rajasthan Tour Packages</h1>
      <p>Browse handcrafted Rajasthan tour packages covering Jaipur, Udaipur, Jodhpur, Jaisalmer desert safari, Pushkar, Mount Abu, Ranthambore tiger safari, and the Golden Triangle tour. Request a free personalised quote.</p>
      <ul>
        ${packages
          .map(
            (p) =>
              `<li><article><h2><a href="/packages/${esc(p.slug)}/">${esc(p.title)}</a></h2><p>${esc(p.durationLabel)} • ${esc(p.cities.join(' → '))}</p><p>${esc(p.overview)}</p></article></li>`
          )
          .join('')}
      </ul>
    </section>
  `
);

// =====================================================================
// 3. INDIVIDUAL PACKAGE PAGES (/packages/:slug/)
// =====================================================================
for (const pkg of packages) {
  const guide = packageSeoGuides[pkg.slug] || {};
  const matchedDests = destinations.filter((d) =>
    pkg.cities.some((c) => c.toLowerCase() === d.name.toLowerCase())
  );
  writeRoute(
    `/packages/${pkg.slug}/`,
    getPackageSeo(pkg),
    `
      <article>
        <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/packages/">Tour Packages</a> &gt; <span>${esc(pkg.title)}</span></nav>
        <h1>${esc(pkg.title)}</h1>
        <p>${esc(pkg.durationLabel)} • ${esc(pkg.cities.join(' → '))} • Best Season: ${esc(pkg.bestSeason)}</p>
        <h2>Overview</h2>
        <p>${esc(pkg.overview)}</p>
        ${guide.extendedCopy ? `<p>${esc(guide.extendedCopy)}</p>` : ''}
        <h2>Highlights</h2>
        <ul>${pkg.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
        ${guide.whoFor ? `<h2>Who This Tour Is For</h2><p>${esc(guide.whoFor)}</p>` : ''}
        ${guide.travelTips ? `<h2>Helpful Travel Tips</h2><p>${esc(guide.travelTips)}</p>` : ''}
        <h2>Day-Wise Itinerary</h2>
        <ol>${pkg.itinerary.map((d) => `<li><h3>Day ${d.day}: ${esc(d.title)}</h3><p>${esc(d.description)}</p></li>`).join('')}</ol>
        <h2>Inclusions</h2>
        <ul>${pkg.inclusions.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        <h2>Exclusions</h2>
        <ul>${pkg.exclusions.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
        ${
          matchedDests.length
            ? `<h2>Destinations Covered</h2><ul>${matchedDests
                .map((d) => `<li><a href="/destinations/${esc(d.id)}/">${esc(d.name)} — ${esc(d.nickname)}</a></li>`)
                .join('')}</ul>`
            : ''
        }
        <p><a href="/contact/">Request a Free Quote</a> | <a href="/car-rental/">Private AC Car Rental</a></p>
      </article>
    `
  );
}

// =====================================================================
// 4. DESTINATIONS LIST (/destinations/)
// =====================================================================
writeRoute(
  '/destinations/',
  staticPagesSeo.destinations,
  `
    <section>
      <h1>Top Destinations in Rajasthan</h1>
      <p>Explore the royal heritage cities, sacred lakes, hill station, tiger reserve, and golden dunes of Rajasthan with private AC car rental and experienced local drivers.</p>
      <ul>
        ${destinations
          .map(
            (d) =>
              `<li><article><h2><a href="/destinations/${esc(d.id)}/">${esc(d.name)} — ${esc(d.nickname)}</a></h2><p>Best time: ${esc(d.bestTime)} • Ideal stay: ${esc(d.idealDuration)}</p><p>${esc(d.description)}</p><p><a href="/packages/${esc(d.relatedPackage)}/">View Related Package</a></p></article></li>`
          )
          .join('')}
      </ul>
    </section>
  `
);

// =====================================================================
// 5. INDIVIDUAL DESTINATION PAGES (/destinations/:id/)
// =====================================================================
for (const dest of destinations) {
  const guide = destinationSeoGuides[dest.id] || {};
  const relPkgs = packages.filter(
    (p) =>
      p.slug === dest.relatedPackage ||
      p.cities.some((c) => c.toLowerCase() === dest.name.toLowerCase())
  );
  writeRoute(
    `/destinations/${dest.id}/`,
    getDestinationSeo(dest),
    `
      <article>
        <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/destinations/">Destinations</a> &gt; <span>${esc(dest.name)}</span></nav>
        <h1>${esc(dest.name)} Tour &amp; Sightseeing</h1>
        <p>${esc(dest.nickname)} • Best Time: ${esc(dest.bestTime)} • Ideal Stay: ${esc(dest.idealDuration)}</p>
        <h2>About ${esc(dest.name)}</h2>
        <p>${esc(dest.description)}</p>
        ${guide.extendedCopy ? `<p>${esc(guide.extendedCopy)}</p>` : ''}
        <h2>Top Highlights in ${esc(dest.name)}</h2>
        <ul>${dest.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
        ${guide.whoFor ? `<h2>Who It Is Best For</h2><p>${esc(guide.whoFor)}</p>` : ''}
        ${guide.travelTips ? `<h2>Local Travel Tips</h2><p>${esc(guide.travelTips)}</p>` : ''}
        ${
          relPkgs.length
            ? `<h2>Tour Packages Covering ${esc(dest.name)}</h2><ul>${relPkgs
                .map((p) => `<li><a href="/packages/${esc(p.slug)}/">${esc(p.title)} (${esc(p.durationLabel)})</a></li>`)
                .join('')}</ul>`
            : ''
        }
        <p><a href="/contact/">Plan Your ${esc(dest.name)} Trip</a> | <a href="/car-rental/">Book Private Car with Driver</a></p>
      </article>
    `
  );
}

// =====================================================================
// 6. CAR RENTAL (/car-rental/)
// =====================================================================
writeRoute(
  '/car-rental/',
  staticPagesSeo.carRental,
  `
    <section>
      <h1>Car Rental with Driver in Rajasthan</h1>
      <p>Clean, air-conditioned private vehicles—Swift Dzire, Ertiga, Innova Crysta, and Force Tempo Traveller—with courteous English- and Hindi-speaking chauffeurs across Rajasthan.</p>
      <ul>
        ${siteConfig.fleet
          .map(
            (car) =>
              `<li><article><h2>${esc(car.name)} (${esc(car.category)})</h2><p>${esc(car.seats)} • ${esc(car.luggage)} • Ideal for ${esc(car.idealFor)}</p><ul>${car.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></article></li>`
          )
          .join('')}
      </ul>
      <h2>${esc(carRentalGuide.heading)}</h2>
      ${carRentalGuide.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
      <p><a href="/contact/">Request a Custom Car Rental Quote</a> | <a href="/packages/">View Rajasthan Tour Packages</a></p>
    </section>
  `
);

// =====================================================================
// 7. ABOUT (/about/)
// =====================================================================
writeRoute(
  '/about/',
  staticPagesSeo.about,
  `
    <section>
      <h1>About ${esc(siteConfig.brandName)}</h1>
      <p>Founded in ${siteConfig.foundedYear} by ${esc(siteConfig.founder.name)}, ${esc(siteConfig.brandName)} creates authentic Rajasthan tour packages, desert safaris, wildlife tours, and reliable private AC car rental with driver.</p>
      <p>${esc(siteConfig.founder.bio)}</p>
      <p><a href="/packages/">Browse Tour Packages</a> | <a href="/destinations/">Explore Destinations</a> | <a href="/contact/">Contact Us</a></p>
    </section>
  `
);

// =====================================================================
// 8. CONTACT (/contact/)
// =====================================================================
writeRoute(
  '/contact/',
  staticPagesSeo.contact,
  `
    <section>
      <h1>Contact ${esc(siteConfig.brandName)}</h1>
      <p>Call or WhatsApp our Jaipur team to plan your custom Rajasthan tour package or private car rental with driver.</p>
      <ul>
        <li>Address: ${esc(siteConfig.address)}</li>
        <li>Phone / WhatsApp: <a href="${esc(siteConfig.phoneLink)}">${esc(siteConfig.phoneDisplay)}</a></li>
        <li>Email: <a href="mailto:${esc(siteConfig.email)}">${esc(siteConfig.email)}</a></li>
        <li>Hours: ${esc(siteConfig.workingHours)}</li>
        ${siteConfig.social?.instagram ? `<li>Instagram: <a href="${esc(siteConfig.social.instagram)}">${esc(siteConfig.social.instagram)}</a></li>` : ''}
      </ul>
      <p><a href="/packages/">Explore Tour Packages</a> | <a href="/car-rental/">Car Rental Fleet</a></p>
    </section>
  `
);

// =====================================================================
// 9. STYLED 404 PAGE (dist/404.html)
// =====================================================================
writeRoute(
  '/404.html',
  staticPagesSeo.notFound,
  `
    <section>
      <h1>Page Not Found</h1>
      <p>The page you are looking for does not exist or may have moved.</p>
      <p><a href="/">Home</a> | <a href="/packages/">Tour Packages</a> | <a href="/destinations/">Destinations</a> | <a href="/car-rental/">Car Rental</a> | <a href="/contact/">Contact Us</a></p>
    </section>
  `
);

// =====================================================================
// 10. AUTO-GENERATED SITEMAP.XML + ROBOTS.TXT
// =====================================================================
const routes = getAllIndexableRoutes();
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${esc(canonicalUrl(r.path))}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml);
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml);

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteUrlWithSlash}sitemap.xml
`;

fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt);
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt);

console.log(
  `Prerendered ${routes.length} indexable routes + 404.html, generated sitemap.xml (${routes.length} URLs) and robots.txt for ${siteUrl}`
);
