# SEO Checklist — Rajasthan Safar Services

Canonical Live Domain: **`https://rajasthansafarservices.in/`**
Last Updated: December 2026

---

## ✅ Completed Technical SEO Work

- **Site Name & Identity:**
  - Single source of truth in `src/data/siteConfig.js`: `siteUrl = https://rajasthansafarservices.in` (supports `VITE_SITE_URL`).
  - Consistent brand name **Rajasthan Safar Services** (`alternateName`: `Rajasthan Safar`, `RSS Tours`) across `<title>`, `og:site_name`, `application-name`, `apple-mobile-web-app-title`, and JSON-LD `WebSite` + `TravelAgency`/`LocalBusiness` schema.
- **Google-Compliant Favicon & Manifest:**
  - Generated `public/favicon.ico` (multi-size 16/32/48px), `favicon.svg`, `favicon-48x48.png`, `favicon-96x96.png`, `favicon-144x144.png`, `favicon-192x192.png`, `favicon-512x512.png`, `apple-touch-icon.png` (180×180), `site.webmanifest`, and `public/images/org-logo-512.png` (512×512).
- **Build-Time Static Prerendering (Zero-JS Indexable HTML):**
  - `scripts/prerender.mjs` runs automatically during `npm run build` and generates full semantic HTML (real `<header>`, `<nav>`, `<main>`, single `<h1>`, original H2/H3 content, internal links, `<footer>`, meta tags, canonicals, and JSON-LD) for **22 indexable routes + `404.html`**:
    - `/`, `/packages/`, `/destinations/`, `/car-rental/`, `/about/`, `/contact/`
    - All 8 `/packages/<slug>/` detail pages
    - All 8 new `/destinations/<id>/` detail guide pages
    - Styled `dist/404.html` with `noindex, follow`
- **Per-Page Metadata & Branded OG Cards:**
  - Unique `<title>`, `<meta name="description">`, `robots` (`index, follow, max-image-preview:large`), absolute trailing-slash canonical URL, Open Graph (`1200×630`), and Twitter Card tags managed in `src/data/seoData.js` and `src/components/SEOHead.jsx`.
  - Branded 1200×630 OG images generated from real site photography (`public/images/og-default.jpg`, 8 package OG cards, 8 destination OG cards).
- **Structured Data (JSON-LD, No Fake Data, No Prices):**
  - Home: `WebSite`, `["TravelAgency","LocalBusiness"]` (no `priceRange`, no unverified `address`, no fake ratings/reviews), and `FAQPage` (matching visible FAQs).
  - Package pages: `TouristTrip` (with `ItemList` day-wise itinerary, **no `offers`/prices**) + `BreadcrumbList`.
  - Destination pages: `TouristDestination` + `BreadcrumbList`.
  - Inner pages: `BreadcrumbList` (+ `AboutPage` / `ContactPage`).
  - `showPrices = false` preserved across the entire website and schema.
- **Sitelink-Friendly Structure & Internal Linking:**
  - Real `<a href>` navigation in header and footer linking to all main pages, top 6 packages, and all 8 destination pages.
  - Visible breadcrumbs on all inner/detail pages.
  - Extended 150–250 word original SEO editorial guides for every package, every destination, and Car Rental (`src/data/seoCopy.js`).
  - Cross-linking between packages ↔ destinations ↔ car rental ↔ contact.
- **Sitemap & Robots:**
  - Auto-generated on build at `dist/sitemap.xml` (22 unique URLs, `<lastmod>`, trailing slashes) and `dist/robots.txt` pointing to `https://rajasthansafarservices.in/sitemap.xml`.
- **Domain Redirects & Security Headers (`vercel.json`):**
  - `trailingSlash: true`, 301 redirect from `www.rajasthansafarservices.in` to `https://rajasthansafarservices.in` (leaves `rajasthansafarservices.vercel.app` unaffected).
  - **Note:** The redirect from `rajasthansafarservices.vercel.app` → `https://rajasthansafarservices.in` is temporarily **removed** so the site remains fully usable on Vercel before the custom `.in` DNS is connected. Once `rajasthansafarservices.in` loads cleanly in your browser, add this rule back inside `vercel.json` `"redirects"`:
    ```json
    {
      "source": "/:path*",
      "has": [{ "type": "host", "value": "rajasthansafarservices.vercel.app" }],
      "destination": "https://rajasthansafarservices.in/:path*",
      "permanent": true
    }
    ```
  - Security headers (`HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`) + immutable caching for `/assets` and `/images`.
- **Core Web Vitals & Performance:**
  - Converted 18 large JPG photos to optimized WebP (**8.52 MB saved / 77% smaller!**) with `<picture>` fallback and explicit `width`/`height` attributes.
  - Preloaded first hero slide (`hawa-mahal.webp`) with `fetchpriority="high"`; remaining hero slides prefetch lazily after first paint.
  - Fonts loaded with `display=swap`; Devanagari fonts load lazily only when Hindi is selected.
- **Contact Phone / WhatsApp Check:**
  - Confirmed everywhere reads from `src/data/siteConfig.js`: `+91 63753 09230`, `tel:+916375309230`, `916375309230`, schema `telephone: "+91-63753-09230"`.
- **Analytics & Verification Hooks:**
  - Ready fields in `src/data/siteConfig.js`: `googleSiteVerification`, `bingSiteVerification`, `gaMeasurementId`.
  - Lazy GA4 loader + `whatsapp_click`, `call_click`, `enquiry_submit` events in `src/utils/analytics.js`.

---

## ⚠️ Items Confirmed / Remaining Notes

1. **Office Street Address (`siteConfig.address`):** Verified — `'14 Heritage Plaza, MI Road, Near Panch Batti, Jaipur, Rajasthan 302001'` (`isAddressVerified: true`). Included in `TravelAgency` JSON-LD `PostalAddress` along with `email: rajsthansafarservices@gmail.com`.
2. **Founder Section Stats (`siteConfig.founder.stats`):** Set to `[]` (whole stats row is hidden cleanly until real numbers are added later).
3. **Social Profiles:** Only Instagram (`https://www.instagram.com/jaipur.sightseeingtaxies07/`) is kept in Footer, Contact page, and JSON-LD `sameAs`. Facebook and YouTube have been removed.
4. **Google/Bing Verification & GA4 ID:** Leave blank until you copy your real codes into `src/data/siteConfig.js`.

---

## ✏️ How to Edit Titles, Descriptions & SEO Copy

- **Main domain, phone, email, verification tokens, GA4:** edit `src/data/siteConfig.js`.
- **Page titles, meta descriptions & schema:** edit `src/data/seoData.js` (and `src/data/seoCopy.js` for package/destination/car-rental metadata & guides).
- After editing, run `npm run build` — prerendered HTML, `sitemap.xml`, and `robots.txt` rebuild automatically!

---

## 📋 Owner Ke Liye Manual Steps (Simple Hinglish)

1. **Vercel par Domain Connect karein:**
   - Vercel Dashboard → apna project → **Settings → Domains** mein jakar `rajasthansafarservices.in` aur `www.rajasthansafarservices.in` dono add karein.
   - Apne domain registrar (GoDaddy / Hostinger / Namecheap etc.) ke DNS settings mein yeh 2 records daalein:
     - **A Record:** Host `@` → Value `76.76.21.21`
     - **CNAME Record:** Host `www` → Value `cname.vercel-dns.com`
2. **Google Search Console Setup:**
   - [search.google.com/search-console](https://search.google.com/search-console) par **`rajasthansafarservices.in`** ko **"Domain property"** ke roop mein add karein aur DNS TXT record se verify karein.
   - Sitemaps section mein submit karein: `https://rajasthansafarservices.in/sitemap.xml`
   - **URL Inspection → Request indexing** se Home page, `/packages/`, `/destinations/`, `/car-rental/`, `/about/` aur `/contact/` submit karein.
3. **Bing Webmaster Tools:**
   - [bing.com/webmasters](https://www.bing.com/webmasters) par bhi Google Search Console se import ya DNS verify karke same sitemap submit karein.
4. **Google Business Profile (Maps Listing):**
   - Business Profile banayein & verify karein (Category: **Travel agency** / **Tour operator**). Exact wahi Name, Address aur Phone (`+91 63753 09230`) rakhein jo website par hai.
5. **Same NAP Everywhere:**
   - Website, Google Business Profile, Facebook, Instagram, YouTube, WhatsApp Business, Justdial aur TripAdvisor par bilkul identical **Name, Address, aur Phone** use karein.
6. **Real Backlinks & Customer Reviews:**
   - Tourism directories, TripAdvisor listing, aur local Jaipur business listings par apna link (`https://rajasthansafarservices.in`) add karein.
   - Real customers se Google Business Profile par genuine reviews maangein.
7. **Patience & Follow-up Check:**
   - Google results mein **Site Name, Favicon, aur Sitelinks** crawling ke baad dikhte hain — isme kuch din se lekar kai hafte lag sakte hain. 2 hafte baad Search Console mein Coverage / Indexing report zaroor check karein.

---

## 🌐 Hindi SEO Note (Optional Future Upgrade)

Abhi Hindi language toggle (`EN / हिं`) same URLs par client-side kaam karta hai, isliye duplicate/self-conflicting `hreflang` tags add nahi kiye gaye hain. Agar aap future mein Hindi keywords par alag se Google rank karna chahein, to dedicated `/hi/...` URLs banakar proper bidirectional `hreflang="en-IN"` / `hreflang="hi-IN"` add kiye ja sakte hain.
