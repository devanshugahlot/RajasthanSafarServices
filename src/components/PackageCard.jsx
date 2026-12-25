import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaClock, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';
import { useEnquiry } from '../context/EnquiryContext';
import { useLanguage } from '../context/LanguageContext';
import { siteConfig } from '../data/siteConfig';
import { toWebp } from '../utils/images';
import Price from './Price';

export default function PackageCard({ pkg, index = 0 }) {
  const { openEnquiry } = useEnquiry();
  const { t, dict } = useLanguage();
  const localized = dict.packagesText?.[pkg.id] || {};
  const title = localized.title || pkg.title;
  const subtitle = localized.subtitle || pkg.subtitle;
  const durationLabel = localized.durationLabel || pkg.durationLabel;
  const category = localized.category || pkg.category;
  const cities = pkg.cities.map((c) => dict.citiesMap?.[c] || c);

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-royal"
    >
      {/* Image (clickable to open package details) */}
      <Link
        to={`/packages/${pkg.slug}/`}
        aria-label={`${title} — ${t('packageCard.viewDetails')}`}
        className="relative block aspect-[16/10] overflow-hidden bg-sandstone-warm focus:outline-none"
      >
        <picture>
          <source srcSet={toWebp(pkg.image)} type="image/webp" />
          <img
            src={pkg.image}
            alt={`${title} — ${cities.join(', ')} Rajasthan tour package`}
            width={800}
            height={500}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </picture>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/70 via-transparent to-transparent" />

        <span className="absolute left-3.5 top-3.5 rounded-full border border-gold/50 bg-maroon-deep/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold-light backdrop-blur-sm">
          {category}
        </span>

        <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-sandstone/95 px-3 py-1 text-[11px] font-semibold text-maroon-deep shadow">
          <FaClock className="h-3 w-3 text-saffron" />
          {durationLabel}
        </span>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-bold leading-snug text-maroon-deep transition group-hover:text-saffron-dark sm:text-[1.18rem]">
          <Link to={`/packages/${pkg.slug}/`}>{title}</Link>
        </h3>

        <p className="mt-2 flex items-start gap-1.5 text-xs font-medium text-peacock">
          <FaMapMarkerAlt className="mt-0.5 h-3 w-3 shrink-0 text-saffron" />
          <span>{cities.join(' • ')}</span>
        </p>

        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-sandstone-dark/75 sm:text-[13px]">
          {subtitle}
        </p>

        <div className="my-4 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent" />

        {/* Price / Quote + Actions */}
        <div className="mt-auto space-y-3">
          {siteConfig.showPrices ? (
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] uppercase tracking-wider text-sandstone-dark/60">
                {t('packageCard.startingFrom')}
              </span>
              <div>
                <Price
                  value={pkg.priceFormatted}
                  suffix={t('packageCard.perPerson')}
                  className="font-serif text-xl font-bold text-maroon-deep"
                  suffixClassName="text-[11px] text-sandstone-dark/65"
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-gold/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-maroon-deep">
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-dark" aria-hidden="true" />
                {t('packageCard.priceOnRequest')}
              </span>
              <span className="text-[11px] font-medium text-sandstone-dark/65">
                {t('packageCard.customisable')}
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <Link
              to={`/packages/${pkg.slug}/`}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-maroon/35 px-2.5 py-2.5 text-center text-[10px] font-semibold uppercase tracking-wider text-maroon-deep transition hover:border-maroon hover:bg-maroon hover:text-sandstone sm:text-[11px]"
            >
              <span>{t('packageCard.viewDetails')}</span>
              <FaArrowRight className="h-2.5 w-2.5 shrink-0" />
            </Link>
            <button
              type="button"
              onClick={() => openEnquiry({ packageName: title, destination: cities.join(', ') })}
              className="rounded-full bg-saffron px-2.5 py-2.5 text-center text-[10px] font-semibold uppercase tracking-wider text-white transition hover:bg-saffron-dark sm:text-[11px]"
            >
              {siteConfig.showPrices ? t('packageCard.enquire') : t('packageCard.getBestQuote')}
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
