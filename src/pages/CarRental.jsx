import React from 'react';
import { motion } from 'framer-motion';
import {
  FaUsers,
  FaSuitcaseRolling,
  FaSnowflake,
  FaWhatsapp,
  FaCheck,
  FaShieldAlt,
} from 'react-icons/fa';
import PageBanner from '../components/PageBanner';
import SEOHead from '../components/SEOHead';
import { staticPagesSeo } from '../data/seoData';
import { carRentalGuide } from '../data/seoCopy';
import { toWebp } from '../utils/images';
import { trackWhatsAppClick } from '../utils/analytics';
import { SectionHeading } from '../components/DecorativePatterns';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import Price from '../components/Price';

export default function CarRental() {
  const { t, dict } = useLanguage();

  return (
    <div className="bg-blockprint min-h-screen">
      <SEOHead {...staticPagesSeo.carRental} />
      <PageBanner
        eyebrow={t('carRental.eyebrow')}
        title={t('carRental.title')}
        subtitle={t('carRental.subtitle')}
        image="/images/amber-fort.jpg"
        breadcrumbs={[
          { name: t('nav.home'), path: '/' },
          { name: t('nav.carRental'), path: '/car-rental/' },
        ]}
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 3xl:max-w-[1680px]">
        <SectionHeading
          eyebrow={t('carRental.sectionEyebrow')}
          title={t('carRental.sectionTitle')}
          subtitle={t('carRental.sectionSubtitle')}
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {siteConfig.fleet.map((car, idx) => {
            const loc = dict.fleetText?.[car.id] || {};
            const name = loc.name || car.name;
            const category = loc.category || car.category;
            const seats = loc.seats || car.seats;
            const luggage = loc.luggage || car.luggage;
            const idealFor = loc.idealFor || car.idealFor;
            const features = loc.features || car.features;

            return (
              <motion.article
                key={car.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.1 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-gold/35 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-royal"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-sandstone-warm">
                  <picture>
                    <source srcSet={toWebp(car.image)} type="image/webp" />
                    <img
                      src={car.image}
                      alt={`${name} — ${category} rental with driver in Rajasthan`}
                      width={960}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </picture>
                  <span className="absolute left-4 top-4 rounded-full border border-gold/50 bg-maroon-deep/85 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold-light backdrop-blur-sm">
                    {category}
                  </span>
                  {siteConfig.showPrices && (
                    <Price
                      value={car.ratePerKm}
                      className="absolute bottom-3.5 right-4 rounded-full bg-sandstone/95 px-4 py-1.5 font-serif text-sm font-bold text-maroon-deep shadow"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-bold text-maroon-deep">
                      {name}
                    </h3>
                    <span className="text-xs font-medium text-saffron-dark">
                      {idealFor}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2 rounded-2xl bg-sandstone p-3.5 text-xs font-medium text-maroon-deep sm:grid-cols-3">
                    <span className="inline-flex items-center gap-1.5">
                      <FaUsers className="text-saffron shrink-0" /> {seats}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FaSuitcaseRolling className="text-saffron shrink-0" /> {luggage}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FaSnowflake className="text-peacock shrink-0" /> {t('carRental.fullAc')}
                    </span>
                  </div>

                  <ul className="mt-5 grid gap-2 text-sm text-sandstone-dark/80 sm:grid-cols-2">
                    {features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <FaCheck className="mt-1 h-3 w-3 shrink-0 text-saffron" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <a
                      href={buildWhatsAppUrl(
                        `${t('whatsappMessages.carPrefix')} ${name} (${category}) ${t('whatsappMessages.carSuffix')}`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackWhatsAppClick(`car-rental-${car.id}`)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow transition hover:brightness-95"
                    >
                      <FaWhatsapp className="h-4 w-4" />
                      {siteConfig.showPrices ? t('carRental.bookWa') : t('carRental.getQuoteWa')}
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-14 rounded-3xl rajput-border bg-white p-7 shadow-card sm:p-9">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-maroon text-gold-light">
              <FaShieldAlt className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-maroon-deep">
                {t('carRental.policyTitle')}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-sandstone-dark/80">
                {t('carRental.policyBody')}
              </p>
            </div>
          </div>
        </div>

        <article className="mt-10 rounded-3xl border border-gold/30 bg-white p-7 shadow-card sm:p-9 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-maroon-deep">
            {carRentalGuide.heading}
          </h2>
          {carRentalGuide.paragraphs.map((p) => (
            <p key={p.slice(0, 32)} className="text-sm leading-relaxed text-sandstone-dark/85 sm:text-base">
              {p}
            </p>
          ))}
        </article>
      </section>
    </div>
  );
}
