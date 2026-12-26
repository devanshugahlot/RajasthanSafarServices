import { siteConfig, siteUrl, siteUrlWithSlash } from './siteConfig.js';
import packagesData from './packages.json' with { type: 'json' };
import destinationsData from './destinations.json' with { type: 'json' };
import { packageSeoGuides, destinationSeoGuides } from './seoCopy.js';

export function absUrl(path = '/') {
  if (!path) return siteUrlWithSlash;
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${siteUrl}${clean}`;
}

export function canonicalUrl(pathname = '/') {
  if (!pathname || pathname === '/') return siteUrlWithSlash;
  const clean = pathname.split('?')[0].split('#')[0];
  const withLead = clean.startsWith('/') ? clean : `/${clean}`;
  const withTrail = withLead.endsWith('/') ? withLead : `${withLead}/`;
  return `${siteUrl}${withTrail}`;
}

/**
 * Shared Organization / TravelAgency JSON-LD entity.
 * Strict data integrity: NO priceRange, NO fake ratings/reviews, NO unverified address.
 */
export function buildOrganizationNode() {
  const realSameAs = Object.values(siteConfig.social || {}).filter(
    (u) => typeof u === 'string' && u.startsWith('https://')
  );

  const node = {
    '@type': ['TravelAgency', 'LocalBusiness'],
    '@id': `${siteUrlWithSlash}#organization`,
    name: siteConfig.brandName,
    alternateName: siteConfig.alternateNames,
    url: siteUrlWithSlash,
    logo: {
      '@type': 'ImageObject',
      url: absUrl('/images/org-logo-512.png'),
      width: 512,
      height: 512,
    },
    image: absUrl('/images/og-default.jpg'),
    description:
      'Rajasthan tour packages, Golden Triangle tours, Thar desert safaris, Ranthambore tiger safaris, and private AC car rental with experienced driver across Rajasthan, India.',
    areaServed: {
      '@type': 'State',
      name: 'Rajasthan',
      containedInPlace: {
        '@type': 'Country',
        name: 'India',
      },
    },
    founder: {
      '@type': 'Person',
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.role,
    },
    openingHours: siteConfig.openingHours,
    availableLanguage: ['English', 'Hindi'],
  };

  // Only include phone if real (no placeholder X)
  if (siteConfig.phoneSchema && !/x/i.test(siteConfig.phoneSchema)) {
    node.telephone = siteConfig.phoneSchema;
  }

  // Only include email if real (no placeholder)
  if (siteConfig.email && !/example\.com|placeholder|xxx/i.test(siteConfig.email)) {
    node.email = siteConfig.email;
  }

  // Only include PostalAddress when explicitly verified by the owner
  if (siteConfig.isAddressVerified && siteConfig.addressParts) {
    node.address = {
      '@type': 'PostalAddress',
      ...siteConfig.addressParts,
    };
  }

  if (realSameAs.length > 0) {
    node.sameAs = realSameAs;
  }

  return node;
}

export function buildWebSiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${siteUrlWithSlash}#website`,
    name: siteConfig.brandName,
    alternateName: siteConfig.alternateNames,
    url: siteUrlWithSlash,
    inLanguage: ['en-IN', 'hi-IN'],
    publisher: { '@id': `${siteUrlWithSlash}#organization` },
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function buildHomeSchema() {
  return [
    {
      '@context': 'https://schema.org',
      '@graph': [buildWebSiteNode(), buildOrganizationNode()],
    },
    buildFaqSchema(siteConfig.faqs),
  ];
}

export function buildPackageSchema(pkg) {
  const url = canonicalUrl(`/packages/${pkg.slug}`);
  const orgRef = { '@id': `${siteUrlWithSlash}#organization` };
  // Strictly NO offers / NO prices anywhere
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: pkg.title,
      description: pkg.overview,
      url,
      image: absUrl(`/images/og/pkg-${pkg.slug}.jpg`),
      touristType: pkg.category,
      provider: orgRef,
      itinerary: {
        '@type': 'ItemList',
        numberOfItems: pkg.itinerary.length,
        itemListElement: pkg.itinerary.map((step) => ({
          '@type': 'ListItem',
          position: step.day,
          name: `Day ${step.day}: ${step.title}`,
          description: step.description,
        })),
      },
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Tour Packages', path: '/packages/' },
      { name: pkg.title, path: `/packages/${pkg.slug}/` },
    ]),
  ];
}

export function buildDestinationSchema(dest) {
  const url = canonicalUrl(`/destinations/${dest.id}`);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: `${dest.name} — ${dest.nickname}`,
      description: dest.description,
      url,
      image: absUrl(`/images/og/dest-${dest.id}.jpg`),
      containedInPlace: {
        '@type': 'State',
        name: 'Rajasthan',
        containedInPlace: { '@type': 'Country', name: 'India' },
      },
      touristType: dest.highlights,
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations/' },
      { name: dest.name, path: `/destinations/${dest.id}/` },
    ]),
  ];
}

export const staticPagesSeo = {
  home: {
    path: '/',
    title: 'Rajasthan Safar Services | Rajasthan Tour Packages & Car Rental',
    description:
      'Discover handcrafted Rajasthan tour packages, desert safaris, wildlife tours & private AC car rental with driver. Plan your royal journey today.',
    ogImage: '/images/og-default.jpg',
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large',
    schemas: buildHomeSchema(),
  },
  packages: {
    path: '/packages/',
    title: 'Rajasthan Tour Packages | Rajasthan Safar Services',
    description:
      'Browse 8 custom Rajasthan tour packages—Jaipur, Udaipur, Jodhpur, Jaisalmer desert safari & Golden Triangle. Request your free personalised quote.',
    ogImage: '/images/og-default.jpg',
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large',
    schemas: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Tour Packages', path: '/packages/' },
      ]),
    ],
  },
  destinations: {
    path: '/destinations/',
    title: 'Top Rajasthan Destinations | Rajasthan Safar Services',
    description:
      'Explore Jaipur, Udaipur, Jodhpur, Jaisalmer, Pushkar, Mount Abu, Ranthambore & Bikaner. Travel guides, best seasons & custom private tours.',
    ogImage: '/images/og-default.jpg',
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large',
    schemas: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Destinations', path: '/destinations/' },
      ]),
    ],
  },
  carRental: {
    path: '/car-rental/',
    title: 'Car Rental with Driver in Rajasthan | Rajasthan Safar Services',
    description:
      'Rent clean AC Swift Dzire, Ertiga, Innova Crysta & Tempo Traveller with experienced chauffeur across Rajasthan. Get a free WhatsApp quote now.',
    ogImage: '/images/og-default.jpg',
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large',
    schemas: [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Car Rental', path: '/car-rental/' },
      ]),
    ],
  },
  about: {
    path: '/about/',
    title: 'About Us | Rajasthan Safar Services',
    description:
      'Meet founder Ankush Kumar and our Jaipur-based team crafting authentic Rajasthan tours & private car rental since 2010. Plan your journey with us.',
    ogImage: '/images/og-default.jpg',
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: `About ${siteConfig.brandName}`,
        url: canonicalUrl('/about/'),
        mainEntity: { '@id': `${siteUrlWithSlash}#organization` },
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about/' },
      ]),
    ],
  },
  contact: {
    path: '/contact/',
    title: 'Contact Us | Rajasthan Safar Services',
    description: `Call ${siteConfig.phoneDisplay} or WhatsApp Rajasthan Safar Services to plan custom Rajasthan tour packages or book a private AC car with driver today.`,
    ogImage: '/images/og-default.jpg',
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large',
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: `Contact ${siteConfig.brandName}`,
        url: canonicalUrl('/contact/'),
        mainEntity: { '@id': `${siteUrlWithSlash}#organization` },
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Contact Us', path: '/contact/' },
      ]),
    ],
  },
  notFound: {
    path: '/404/',
    title: 'Page Not Found | Rajasthan Safar Services',
    description:
      'The page you are looking for could not be found. Explore our Rajasthan tour packages, top destinations, or private car rental with driver.',
    ogImage: '/images/og-default.jpg',
    ogType: 'website',
    robots: 'noindex, follow',
    schemas: [],
  },
};

export function getPackageSeo(pkg) {
  const guide = packageSeoGuides[pkg.slug] || {};
  return {
    path: `/packages/${pkg.slug}/`,
    title: guide.metaTitle || `${pkg.title} | ${siteConfig.brandName}`,
    description: guide.metaDescription || `${pkg.overview} Enquire now for a free custom quote.`.slice(0, 160),
    ogImage: `/images/og/pkg-${pkg.slug}.jpg`,
    ogType: 'article',
    robots: 'index, follow, max-image-preview:large',
    schemas: buildPackageSchema(pkg),
  };
}

export function getDestinationSeo(dest) {
  const guide = destinationSeoGuides[dest.id] || {};
  return {
    path: `/destinations/${dest.id}/`,
    title: guide.metaTitle || `${dest.name} Tour & Sightseeing | ${siteConfig.brandName}`,
    description: guide.metaDescription || `${dest.description} Plan your private tour today.`.slice(0, 160),
    ogImage: `/images/og/dest-${dest.id}.jpg`,
    ogType: 'article',
    robots: 'index, follow, max-image-preview:large',
    schemas: buildDestinationSchema(dest),
  };
}

export function getAllIndexableRoutes() {
  return [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/packages/', priority: '0.9', changefreq: 'weekly' },
    { path: '/destinations/', priority: '0.9', changefreq: 'weekly' },
    { path: '/car-rental/', priority: '0.85', changefreq: 'monthly' },
    { path: '/about/', priority: '0.7', changefreq: 'monthly' },
    { path: '/contact/', priority: '0.8', changefreq: 'monthly' },
    ...packagesData.map((p) => ({
      path: `/packages/${p.slug}/`,
      priority: '0.85',
      changefreq: 'monthly',
    })),
    ...destinationsData.map((d) => ({
      path: `/destinations/${d.id}/`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
  ];
}
