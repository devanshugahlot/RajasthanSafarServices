import { siteConfig } from '../data/siteConfig';

let gaLoaded = false;

/**
 * Lazily injects Google Analytics 4 only when a valid measurement ID is configured.
 * Defers loading until browser idle (or short timeout) so first paint is never delayed.
 */
export function initAnalytics() {
  const id = (siteConfig.gaMeasurementId || '').trim();
  if (!id || gaLoaded || typeof window === 'undefined') return;
  gaLoaded = true;

  const inject = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', id, { send_page_view: true });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(inject, { timeout: 3000 });
  } else {
    window.setTimeout(inject, 1800);
  }
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  if (!siteConfig.gaMeasurementId) return;
  try {
    window.gtag('event', eventName, params);
  } catch {
    // ignore analytics errors
  }
}

export function trackWhatsAppClick(source = 'site') {
  trackEvent('whatsapp_click', { event_category: 'engagement', source });
}

export function trackCallClick(source = 'site') {
  trackEvent('call_click', { event_category: 'engagement', source });
}

export function trackEnquirySubmit(source = 'modal', channel = 'whatsapp') {
  trackEvent('enquiry_submit', {
    event_category: 'conversion',
    source,
    channel,
  });
}
