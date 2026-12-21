import React, { useState } from 'react';
import PageBanner from '../components/PageBanner';
import PackageCard from '../components/PackageCard';
import packagesData from '../data/packages.json';
import { useEnquiry } from '../context/EnquiryContext';

const filters = [
  { id: 'all', label: 'All Packages' },
  { id: '1-5', label: '1 – 5 Days' },
  { id: '6-10', label: '6 – 10 Days' },
  { id: '10+', label: '10+ Days' },
];

export default function Packages() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { openEnquiry } = useEnquiry();

  const filtered =
    activeFilter === 'all'
      ? packagesData
      : packagesData.filter((p) => p.durationBucket === activeFilter);

  return (
    <div className="bg-blockprint min-h-screen">
      <PageBanner
        eyebrow="Handcrafted Journeys"
        title="Rajasthan Tour Packages"
        subtitle="Flexible private itineraries across forts, lakes, desert camps and wildlife reserves—every trip is tailored around your schedule."
        image="/images/jaisalmer-fort.jpg"
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 3xl:max-w-[1680px]">
        {/* Duration Filters */}
        <div
          className="mb-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          role="tablist"
          aria-label="Filter tour packages by duration"
        >
          {filters.map((f) => {
            const active = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(f.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
                  active
                    ? 'bg-maroon text-gold-light shadow-royal border border-gold/50'
                    : 'border border-gold/40 bg-white text-maroon-deep hover:border-saffron hover:text-saffron-dark'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Packages Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filtered.map((pkg, idx) => (
            <PackageCard key={pkg.id} pkg={pkg} index={idx} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-sm text-sandstone-dark/75">
            No packages match this duration right now.
          </p>
        )}

        {/* Custom Itinerary Callout */}
        <div className="mt-16 rounded-3xl rajput-border bg-royal-pattern p-8 text-center text-sandstone shadow-royal sm:p-12">
          <h2 className="font-serif text-2xl font-bold text-gold-light sm:text-3xl">
            Want a Different Combination of Cities?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-sandstone-warm/85">
            Combine Ranthambore with Udaipur, add Mount Abu or upgrade every night to heritage palace hotels. We design your custom route within 24 hours.
          </p>
          <button
            type="button"
            onClick={() => openEnquiry({ destination: 'Custom Rajasthan Route' })}
            className="mt-6 rounded-full bg-saffron px-8 py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-gold transition hover:bg-saffron-light"
          >
            Request Custom Itinerary
          </button>
        </div>
      </section>
    </div>
  );
}
