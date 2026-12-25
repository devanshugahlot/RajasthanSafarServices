import React, { useState } from 'react';
import PageBanner from '../components/PageBanner';
import PackageCard from '../components/PackageCard';
import SEOHead from '../components/SEOHead';
import { staticPagesSeo } from '../data/seoData';
import packagesData from '../data/packages.json';
import { useEnquiry } from '../context/EnquiryContext';
import { useLanguage } from '../context/LanguageContext';

export default function Packages() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { openEnquiry } = useEnquiry();
  const { t } = useLanguage();

  const filters = [
    { id: 'all', label: t('packagesPage.filters.all') },
    { id: '1-5', label: t('packagesPage.filters.1-5') },
    { id: '6-10', label: t('packagesPage.filters.6-10') },
    { id: '10+', label: t('packagesPage.filters.10+') },
  ];

  const filtered =
    activeFilter === 'all'
      ? packagesData
      : packagesData.filter((p) => p.durationBucket === activeFilter);

  return (
    <div className="bg-blockprint min-h-screen">
      <SEOHead {...staticPagesSeo.packages} />
      <PageBanner
        eyebrow={t('packagesPage.eyebrow')}
        title={t('packagesPage.title')}
        subtitle={t('packagesPage.subtitle')}
        image="/images/jaisalmer-fort.jpg"
        breadcrumbs={[
          { name: t('nav.home'), path: '/' },
          { name: t('nav.packages'), path: '/packages/' },
        ]}
      />

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 3xl:max-w-[1680px]">
        <div
          className="mb-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          role="tablist"
          aria-label={t('packagesPage.title')}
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filtered.map((pkg, idx) => (
            <PackageCard key={pkg.id} pkg={pkg} index={idx} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-sm text-sandstone-dark/75">
            {t('packagesPage.empty')}
          </p>
        )}

        <div className="mt-16 rounded-3xl rajput-border bg-royal-pattern p-8 text-center text-sandstone shadow-royal sm:p-12">
          <h2 className="font-serif text-2xl font-bold text-gold-light sm:text-3xl">
            {t('packagesPage.customTitle')}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-sandstone-warm/85">
            {t('packagesPage.customBody')}
          </p>
          <button
            type="button"
            onClick={() => openEnquiry({ destination: t('hero.fullTour') })}
            className="mt-6 rounded-full bg-saffron px-8 py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-gold transition hover:bg-saffron-light"
          >
            {t('packagesPage.customCta')}
          </button>
        </div>
      </section>
    </div>
  );
}
