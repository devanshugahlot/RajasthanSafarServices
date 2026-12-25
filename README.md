# Rajasthan Safar Services

**Tagline:** *Journey Through the Land of Kings*

A responsive, Rajasthani-themed tourism & private car rental website built with **React 18**, **Vite**, **React Router**, **Tailwind CSS**, **Framer Motion**, and **React Icons**.

No backend is required — enquiries open directly in **WhatsApp** with a prefilled message and include a **mailto** email fallback.

---

## Features

- **Custom Brand Identity:** Bespoke SVG chhatri/jharokha logo (`src/components/Logo.jsx`) with horizontal light variant and standalone favicon (`public/favicon.svg`).
- **Complete Rajasthan Aesthetic:** Jharokha arch cards, Rajput double ornamental borders, block-print background textures, mandala & paisley dividers, drifting desert sand particles, floating brass lanterns, and a saffron–maroon–gold color palette.
- **Full-Screen Cinematic Hero:** 7-slide auto-playing slideshow with Ken Burns slow zoom, cross-fade, staggered word reveal animations, touch swipe, prev/next arrows, pause on hover, dual CTAs, quick-enquiry bar, and scroll indicator.
- **Pages Included:**
  - **Home** (Hero, animated counters, 6 popular packages, 8 arch-framed destinations, 6 Why Choose Us cards, masonry photo gallery with keyboard lightbox, text-only testimonials carousel, 5-question FAQ accordion, final CTA banner, footer)
  - **Packages** (8 curated itineraries with duration filters: `1–5 Days`, `6–10 Days`, `10+ Days`)
  - **Package Detail** (Image gallery, overview, highlights, day-wise itinerary accordion, inclusions/exclusions, sticky enquiry sidebar)
  - **Destinations** (Jaipur, Udaipur, Jodhpur, Jaisalmer, Pushkar, Mount Abu, Ranthambore, Bikaner)
  - **Car Rental** (Swift Dzire, Ertiga, Innova Crysta, Force Tempo Traveller with WhatsApp booking)
  - **About Us** & **Contact** (with enquiry form and embedded map)
- **Mobile-First & Responsive:** Designed for `360px` phones through `2560px` 4K displays, with a slide-in mobile drawer and bottom Call / WhatsApp / Plan Trip bar.
- **Accessibility & Performance:** Respects `prefers-reduced-motion`, route-level code splitting (`React.lazy`), lazy-loaded images, semantic HTML, ARIA labels, `robots.txt`, and `sitemap.xml`.

---

## Quick Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## How to Edit All Site Content

Open **`src/data/siteConfig.js`** to update:

- `showPrices` (`false` by default — hides all prices site-wide and shows *Price on Request* / *Get Best Quote* / *Request a Free Quote* CTAs via `src/components/Price.jsx`. Flip to `true` anytime to display stored prices again.)
- Brand name, tagline & founded year
- Phone number (`phoneDisplay`, `phoneHref`)
- WhatsApp number (`whatsappNumber` — country code + digits only, e.g. `9198XXXXXXXX`)
- Email address, office address, working hours & map embed URL
- Social media links
- Hero slideshow slides & headings
- Car rental fleet cards & per-km tariff rates
- Stats counters, Why Choose Us items, photo gallery, testimonials & FAQs

To edit **tour packages** or **destinations**:

- `src/data/packages.json` (8 packages with itineraries, inclusions/exclusions & prices)
- `src/data/destinations.json` (8 Rajasthan cities with highlights & best travel season)

---

## How to Replace Images

All images live in **`public/images/`**. Simply replace any file with your own high-resolution **1920px–3840px** WebP or JPG image using the exact same filename (or update the filename path in `src/data/siteConfig.js`, `src/data/packages.json`, and `src/data/destinations.json`):

- `hawa-mahal.jpg`
- `amber-fort.jpg`
- `city-palace-udaipur.jpg`
- `lake-pichola-sunset.jpg`
- `jaisalmer-fort.jpg`
- `sam-sand-dunes.jpg`
- `mehrangarh-fort.jpg`
- `pushkar-lake.jpg`
- `mount-abu.jpg`
- `ranthambore-tiger.jpg`
- `bikaner-junagarh.jpg`
- `rajasthani-folk-dance.jpg`
- `turbans-puppets.jpg`
- `desert-sunset-camp.jpg`
- `car-swift-dzire.jpg`
- `car-ertiga.jpg`
- `car-innova-crysta.jpg`
- `car-tempo-traveller.jpg`

---

## Deployment (Vercel / Netlify)

### Vercel (Recommended — canonical host `https://rajasthansafarservices.in`)
1. Push this project to GitHub.
2. Import the repository at [vercel.com](https://vercel.com).
3. Keep defaults: **Framework Preset:** Vite, **Build Command:** `npm run build` (runs Vite build + static prerenderer + sitemap/robots generator), **Output Directory:** `dist`.
4. Go to **Vercel → Project Settings → Domains** and add both:
   - `rajasthansafarservices.in` (Primary / Canonical)
   - `www.rajasthansafarservices.in` (Redirects 301 to root domain via `vercel.json`)
5. Add these **exact DNS records** at your domain registrar:
   - **Root domain (`@`):** Type `A` | Name `@` | Value `76.76.21.21`
   - **WWW subdomain:** Type `CNAME` | Name `www` | Value `cname.vercel-dns.com`
6. Wait for DNS propagation & automatic HTTPS SSL certificate issuance on Vercel.

> Optional environment variable: set `VITE_SITE_URL=https://rajasthansafarservices.in` in Vercel if deploying staging/custom previews.

### Hindi / Multi-Language SEO Note
Currently, the Hindi language switcher (`EN / हिं`) updates text client-side on the same URLs, so **no `hreflang` tags** are emitted pointing to identical URLs. English (`<html lang="en">`) remains the canonical indexable version. If you later want Hindi pages to rank separately on Google, creating dedicated `/hi/...` routes with bidirectional `hreflang="en-IN"` / `hreflang="hi-IN"` can be added as a separate future upgrade.

### Editing SEO Metadata
- Central domain, phone, WhatsApp, email, verification tokens & GA4 ID: `src/data/siteConfig.js`
- Page titles, meta descriptions, canonical URLs & JSON-LD schema builders: `src/data/seoData.js`
- Extended package/destination/car-rental SEO copy: `src/data/seoCopy.js`
- Re-run `npm run build` after changes to regenerate prerendered HTML, `sitemap.xml`, and `robots.txt`.

### Netlify
1. Push to GitHub or drag & drop the built `dist/` folder at [app.netlify.com](https://app.netlify.com).
2. **Build Command:** `npm run build`
3. **Publish Directory:** `dist`
4. A `public/_redirects` rule (`/* /index.html 200`) ensures direct links like `/packages` work on refresh.

---

## Project Structure

```text
public/
  favicon.svg
  robots.txt
  sitemap.xml
  images/                # All Rajasthan & vehicle imagery
src/
  components/            # Header, Footer, HeroSection, EnquiryModal, Logo, Patterns, Cards
  context/               # EnquiryModal global state
  data/                  # siteConfig.js, packages.json, destinations.json
  pages/                 # Home, Packages, PackageDetail, Destinations, CarRental, About, Contact
  App.jsx
  index.css
  main.jsx
```
