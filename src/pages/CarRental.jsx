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
import { SectionHeading } from '../components/DecorativePatterns';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import Price from '../components/Price';

export default function CarRental() {
  return (
    <div className="bg-blockprint min-h-screen">
      <PageBanner
        eyebrow="Private AC Fleet"
        title="Car Rental With Driver"
        subtitle="Travel comfortably across royal highways in spotless, air-conditioned vehicles driven by courteous, experienced Rajasthan chauffeurs."
        image="/images/amber-fort.jpg"
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 3xl:max-w-[1680px]">
        <SectionHeading
          eyebrow="Choose Your Ride"
          title="Our Well-Maintained Fleet"
          subtitle="Available for Jaipur airport transfers, single-city sightseeing, multi-city Rajasthan circuits and wedding group logistics."
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {siteConfig.fleet.map((car, idx) => (
            <motion.article
              key={car.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 2) * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-gold/35 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-royal"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-sandstone-warm">
                <img
                  src={car.image}
                  alt={car.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full border border-gold/50 bg-maroon-deep/85 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold-light backdrop-blur-sm">
                  {car.category}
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
                    {car.name}
                  </h3>
                  <span className="text-xs font-medium text-saffron-dark">
                    {car.idealFor}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 rounded-2xl bg-sandstone p-3.5 text-xs font-medium text-maroon-deep sm:grid-cols-3">
                  <span className="inline-flex items-center gap-1.5">
                    <FaUsers className="text-saffron" /> {car.seats}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FaSuitcaseRolling className="text-saffron" /> {car.luggage}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FaSnowflake className="text-peacock" /> Full AC Cabin
                  </span>
                </div>

                <ul className="mt-5 grid gap-2 text-sm text-sandstone-dark/80 sm:grid-cols-2">
                  {car.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <FaCheck className="mt-1 h-3 w-3 shrink-0 text-saffron" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <a
                    href={buildWhatsAppUrl(
                      `Namaste ${siteConfig.brandName}! I would like to book the ${car.name} (${car.category}) for a Rajasthan trip. Please share availability and a personalised quote.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow transition hover:brightness-95"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                    {siteConfig.showPrices ? 'Book via WhatsApp' : 'Get Quote on WhatsApp'}
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Transparent quote note */}
        <div className="mt-14 rounded-3xl rajput-border bg-white p-7 shadow-card sm:p-9">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-maroon text-gold-light">
              <FaShieldAlt className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-maroon-deep">
                Transparent, Personalised Quotes
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-sandstone-dark/80">
                {siteConfig.showPrices
                  ? 'Rates shown are indicative per-km outstation tariffs (minimum 250 km/day). Fuel and vehicle maintenance are included. Driver night allowance, toll taxes, parking fees and interstate permits are clearly itemized in your written WhatsApp quote before confirmation—no hidden charges ever.'
                  : 'Every private car booking includes a spotless AC vehicle, fuel for your agreed route and a courteous local chauffeur. All tolls, parking, interstate permits and driver allowances are clearly listed in your tailored WhatsApp quote before confirmation—zero hidden surprises.'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
