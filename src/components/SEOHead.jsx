import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';
import { absUrl, canonicalUrl } from '../data/seoData';

function setMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Zero-dependency React 18 head manager that stays 100% synced with
 * build-time prerendered HTML tags during client-side route transitions.
 */
export default function SEOHead({
  title,
  description,
  path = '/',
  ogImage = '/images/og-default.jpg',
  ogType = 'website',
  robots = 'index, follow, max-image-preview:large',
  schemas = [],
}) {
  const schemaJson = JSON.stringify(schemas);

  useEffect(() => {
    const fullTitle = title || siteConfig.brandName;
    const fullDesc = description || '';
    const canon = canonicalUrl(path);
    const imgUrl = absUrl(ogImage);

    document.title = fullTitle;
    setMeta('meta[name="description"]', { name: 'description', content: fullDesc });
    setMeta('meta[name="robots"]', { name: 'robots', content: robots });
    setMeta('meta[name="application-name"]', { name: 'application-name', content: siteConfig.brandName });
    setMeta('meta[name="apple-mobile-web-app-title"]', {
      name: 'apple-mobile-web-app-title',
      content: siteConfig.brandName,
    });

    if (robots.includes('noindex')) {
      const existingCanon = document.head.querySelector('link[rel="canonical"]');
      if (existingCanon) existingCanon.remove();
    } else {
      setLink('canonical', canon);
    }

    // Open Graph
    setMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle });
    setMeta('meta[property="og:description"]', { property: 'og:description', content: fullDesc });
    setMeta('meta[property="og:type"]', { property: 'og:type', content: ogType });
    setMeta('meta[property="og:url"]', { property: 'og:url', content: canon });
    setMeta('meta[property="og:image"]', { property: 'og:image', content: imgUrl });
    setMeta('meta[property="og:image:width"]', { property: 'og:image:width', content: '1200' });
    setMeta('meta[property="og:image:height"]', { property: 'og:image:height', content: '630' });
    setMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: siteConfig.brandName });
    setMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'en_IN' });

    // Twitter
    setMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle });
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: fullDesc });
    setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: imgUrl });

    // Optional Search Console verification meta tags (rendered only when set)
    if (siteConfig.googleSiteVerification) {
      setMeta('meta[name="google-site-verification"]', {
        name: 'google-site-verification',
        content: siteConfig.googleSiteVerification,
      });
    }
    if (siteConfig.bingSiteVerification) {
      setMeta('meta[name="msvalidate.01"]', {
        name: 'msvalidate.01',
        content: siteConfig.bingSiteVerification,
      });
    }

    // Replace runtime JSON-LD blocks (keeps DOM spotless on every route change)
    document.head
      .querySelectorAll('script[type="application/ld+json"][data-rss-seo="true"]')
      .forEach((node) => node.remove());

    const parsedSchemas = JSON.parse(schemaJson);
    parsedSchemas.forEach((schemaObj) => {
      if (!schemaObj) return;
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-rss-seo', 'true');
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });
  }, [title, description, path, ogImage, ogType, robots, schemaJson]);

  return null;
}
