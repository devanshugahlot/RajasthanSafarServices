import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaClock, FaArrowRight } from 'react-icons/fa';
import PageBanner from '../components/PageBanner';
import SEOHead from '../components/SEOHead';
import { staticPagesSeo } from '../data/seoData';
import { toWebp } from '../utils/images';
import destinationsData from '../data/destinations.json';
import { useEnquiry } from '../context/EnquiryContext';
import { useLanguage } from '../context/LanguageContext';

export default function Destinations() {
  const { openEnquiry } = useEnquiry();
  const { t, dict } = useLanguage();

  return (
    <div className="bg-blockprint min-h-screen">
      <SEOHead {...staticPagesSeo.destinations} />
      <PageBanner
        eyebrow={t('destinationsPage.eyebrow')}
        title={t('destinationsPage.title')}
        subtitle={t('destinationsPage.subtitle')}
        image="/images/mehrangarh-fort.jpg"
        breadcrumbs={[
          { name: t('nav.home'), path: '/' },
          { name: t('nav.destinations'), path: '/destinations/' },
        ]}
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 3xl:max-w-[1680px]">
        <div className="space-y-12">
          {destinationsData.map((dest, idx) => {
            const reverse = idx % 2 === 1;
            const loc = dict.destinationsText?.[dest.id] || {};
            const name = loc.name || dest.name;
            const nickname = loc.nickname || dest.nickname;
            const bestTime = loc.bestTime || dest.bestTime;
            const idealDuration = loc.idealDuration || dest.idealDuration;
            const description = loc.description || dest.description;
            const highlights = loc.highlights || dest.highlights;
            const tripSuffix = t('destinationsPage.tripSuffix');

            return (
              <motion.article
                key={dest.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55 }}
                className="grid items-center gap-7 rounded-3xl border border-gold/30 bg-white p-4 shadow-card sm:p-6 lg:grid-cols-2 lg:gap-10 lg:p-8"
              >
                <Link
                  to={`/destinations/${dest.id}/`}
                  className={`block overflow-hidden border-2 border-gold/40 p-1.5 jharokha-clip ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="overflow-hidden aspect-[16/10] jharokha-clip bg-sandstone-warm">
                    <picture>
                      <source srcSet={toWebp(dest.image)} type="image/webp" />
                      <img
                        src={dest.image}
                        alt={`${name} — ${nickname} attractions in Rajasthan`}
                        width={960}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </picture>
                  </div>
                </Link>

                <div className={`space-y-4 ${reverse ? 'lg:order-1' : ''}`}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-saffron-dark">
                    {nickname}
                  </p>
                  <h2 className="font-serif text-3xl font-bold text-maroon-deep sm:text-4xl">
                    <Link to={`/destinations/${dest.id}/`} className="transition hover:text-saffron-dark">
                      {name}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-sandstone-dark/80 sm:text-base">
                    {description}
                  </p>

                  <div className="flex flex-wrap gap-5 pt-1 text-xs font-medium text-peacock">
                    <span className="inline-flex items-center gap-1.5">
                      <FaCalendarAlt className="text-saffron" /> {t('destinationsPage.bestTime')}: {bestTime}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FaClock className="text-saffron" /> {t('destinationsPage.idealStay')}: {idealDuration}
                    </span>
                  </div>

                  <div>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-maroon">
                      {t('destinationsPage.highlights')}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-full border border-gold/35 bg-sandstone px-3 py-1 text-xs font-medium text-maroon-deep"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => openEnquiry({ destination: name })}
                      className="rounded-full bg-saffron px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-saffron-dark"
                    >
                      {t('destinationsPage.planTrip')} {name} {tripSuffix}
                    </button>
                    <Link
                      to={`/destinations/${dest.id}/`}
                      className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-maroon-deep transition hover:border-saffron hover:text-saffron-dark"
                    >
                      {name} Travel Guide
                      <FaArrowRight className="h-3 w-3" />
                    </Link>
                    <Link
                      to={`/packages/${dest.relatedPackage}/`}
                      className="inline-flex items-center gap-2 rounded-full border border-maroon/35 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-maroon-deep transition hover:bg-maroon hover:text-sandstone"
                    >
                      {t('destinationsPage.relatedPackage')}
                      <FaArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
