import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from 'react-icons/fa';
import Logo from './Logo';
import { JharokhaBottomBorder } from './DecorativePatterns';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import { useEnquiry } from '../context/EnquiryContext';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { openEnquiry } = useEnquiry();
  const { t, dict } = useLanguage();
  const year = new Date().getFullYear();

  const cities = ['Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer', 'Pushkar', 'Mount Abu', 'Ranthambore', 'Bikaner'];

  return (
    <footer className="relative bg-royal-pattern text-sandstone pb-16 lg:pb-0">
      {/* Decorative top scallop transitioning from previous light section */}
      <div className="-mt-px rotate-180">
        <JharokhaBottomBorder fill="#FBF5EA" />
      </div>

      <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-10 sm:px-6 lg:px-10 3xl:max-w-[1680px]">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Logo variant="navbar" heightClass="h-[56px] sm:h-[66px]" />
            <p className="font-accent text-lg italic text-gold-light">
              “{t('footer.tagline')}”
            </p>
            <p className="text-sm leading-relaxed text-sandstone-warm/80">
              {t('footer.bio')}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-gold-light transition hover:border-gold hover:bg-saffron hover:text-white"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-gold-light transition hover:border-gold hover:bg-saffron hover:text-white"
              >
                <FaFacebookF className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-gold-light transition hover:border-gold hover:bg-saffron hover:text-white"
              >
                <FaYoutube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-base font-semibold tracking-wider text-gold-light">
              {t('footer.explore')}
            </h3>
            <ul className="space-y-2.5 text-sm text-sandstone-warm/85">
              <li><Link to="/" className="transition hover:text-gold-light">{t('nav.home')}</Link></li>
              <li><Link to="/packages" className="transition hover:text-gold-light">{t('nav.packages')}</Link></li>
              <li><Link to="/destinations" className="transition hover:text-gold-light">{t('nav.destinations')}</Link></li>
              <li><Link to="/car-rental" className="transition hover:text-gold-light">{t('nav.carRental')}</Link></li>
              <li><Link to="/about" className="transition hover:text-gold-light">{t('nav.about')}</Link></li>
              <li><Link to="/contact" className="transition hover:text-gold-light">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          {/* Top Cities */}
          <div>
            <h3 className="mb-4 font-serif text-base font-semibold tracking-wider text-gold-light">
              {t('footer.destinations')}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-2 text-sm text-sandstone-warm/85">
              {cities.map((city) => (
                <li key={city}>
                  <Link
                    to="/destinations"
                    className="transition hover:text-gold-light"
                  >
                    {dict.citiesMap?.[city] || city}
                  </Link>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="mt-5 inline-flex items-center rounded-full border border-gold/45 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold-light transition hover:bg-saffron hover:border-saffron hover:text-white"
            >
              {t('footer.customPlanner')}
            </button>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 font-serif text-base font-semibold tracking-wider text-gold-light">
              {t('footer.reachUs')}
            </h3>
            <ul className="space-y-3.5 text-sm text-sandstone-warm/85">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 h-4 w-4 shrink-0 text-saffron-light" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="h-3.5 w-3.5 shrink-0 text-saffron-light" />
                <a href={siteConfig.phoneHref} className="transition hover:text-gold-light">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="h-4 w-4 shrink-0 text-[#25D366]" />
                <a
                  href={buildWhatsAppUrl(t('whatsappMessages.default'))}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-gold-light"
                >
                  {t('footer.whatsappConcierge')}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="h-3.5 w-3.5 shrink-0 text-saffron-light" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition hover:text-gold-light"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gold/25 pt-6 text-center text-xs text-sandstone-warm/70 sm:flex-row sm:text-left">
          <p>
            © {year} {siteConfig.brandName}. {t('footer.rights')}
          </p>
          <p className="font-accent text-sm italic text-gold-light/90">
            {t('footer.crafted')}
          </p>
        </div>
      </div>
    </footer>
  );
}
