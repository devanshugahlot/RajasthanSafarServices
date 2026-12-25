import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FaCalendarAlt,
  FaClock,
  FaCheck,
  FaArrowLeft,
  FaWhatsapp,
  FaLightbulb,
  FaUsers,
  FaCar,
} from 'react-icons/fa';
import destinationsData from '../data/destinations.json';
import packagesData from '../data/packages.json';
import { destinationSeoGuides } from '../data/seoCopy';
import { getDestinationSeo } from '../data/seoData';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { trackWhatsAppClick } from '../utils/analytics';
import { toWebp } from '../utils/images';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import PackageCard from '../components/PackageCard';
import { JharokhaBottomBorder } from '../components/DecorativePatterns';
import { useEnquiry } from '../context/EnquiryContext';
import { useLanguage } from '../context/LanguageContext';

export default function DestinationDetail() {
  const { slug } = useParams();
  const { openEnquiry } = useEnquiry();
  const { t, dict } = useLanguage();

  const dest = destinationsData.find((d) => d.id === slug);

  if (!dest) {
    return (
      <div className="bg-blockprint min-h-[75vh] pt-36 pb-20 px-4 text-center">
        <h1 className="font-serif text-3xl font-bold text-maroon-deep">Destination Not Found</h1>
        <p className="mt-3 text-sm text-sandstone-dark/75">
          Please explore our curated Rajasthan destinations below.
        </p>
        <Link
          to="/destinations/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-xs font-semibold uppercase tracking-wider text-sandstone"
        >
          <FaArrowLeft className="h-3 w-3" /> All Destinations
        </Link>
      </div>
    );
  }

  const loc = dict.destinationsText?.[dest.id] || {};
  const name = loc.name || dest.name;
  const nickname = loc.nickname || dest.nickname;
  const bestTime = loc.bestTime || dest.bestTime;
  const idealDuration = loc.idealDuration || dest.idealDuration;
  const description = loc.description || dest.description;
  const highlights = loc.highlights || dest.highlights;
  const seoGuide = destinationSeoGuides[dest.id] || {};

  // Match all packages visiting this city (fallback to featured relatedPackage)
  const relatedPackages = packagesData.filter(
    (p) =>
      p.slug === dest.relatedPackage ||
      p.cities.some((c) => c.toLowerCase() === dest.name.toLowerCase())
  );

  const otherDestinations = destinationsData.filter((d) => d.id !== dest.id).slice(0, 4);

  return (
    <div className="bg-blockprint min-h-screen">
      <SEOHead {...getDestinationSeo(dest)} />

      {/* Banner */}
      <section className="relative bg-maroon-deep pt-28 pb-14 text-sandstone sm:pt-32 sm:pb-16">
        <picture>
          <source srcSet={toWebp(dest.image)} type="image/webp" />
          <img
            src={dest.image}
            alt={`${name} (${nickname}) heritage view in Rajasthan`}
            width={1600}
            height={1067}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover opacity-32"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-deep/90 via-maroon-deep/80 to-maroon-deep/95" />

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <Breadcrumbs
            dark
            items={[
              { name: t('nav.home'), path: '/' },
              { name: t('nav.destinations'), path: '/destinations/' },
              { name, path: `/destinations/${dest.id}/` },
            ]}
          />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
            {nickname}
          </p>
          <h1 className="mt-1.5 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
            {name} Tour &amp; Sightseeing
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-sandstone-warm/90">
            <span className="inline-flex items-center gap-2">
              <FaCalendarAlt className="text-saffron-light" /> {t('destinationsPage.bestTime')}: {bestTime}
            </span>
            <span className="inline-flex items-center gap-2">
              <FaClock className="text-gold-light" /> {t('destinationsPage.idealStay')}: {idealDuration}
            </span>
          </div>
        </div>
        <JharokhaBottomBorder fill="#FBF5EA" className="absolute inset-x-0 -bottom-px" />
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr]">
          <div className="space-y-8">
            <div className="overflow-hidden rounded-3xl border-2 border-gold/40 bg-sandstone-warm shadow-card aspect-[16/10]">
              <picture>
                <source srcSet={toWebp(dest.image)} type="image/webp" />
                <img
                  src={dest.image}
                  alt={`${name} — ${nickname}, top attractions and sightseeing in Rajasthan`}
                  width={1600}
                  height={1067}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>

            <article className="rounded-3xl border border-gold/30 bg-white p-6 shadow-card sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl font-bold text-maroon-deep">
                About {name}
              </h2>
              <p className="text-sm leading-relaxed text-sandstone-dark/85 sm:text-base">
                {description}
              </p>
              {seoGuide.extendedCopy && (
                <p className="text-sm leading-relaxed text-sandstone-dark/85 sm:text-base">
                  {seoGuide.extendedCopy}
                </p>
              )}

              <div className="pt-2">
                <h3 className="font-serif text-lg font-bold text-maroon-deep">
                  Top Highlights in {name}
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-sandstone-dark/85">
                      <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-saffron/15 text-saffron-dark">
                        <FaCheck className="h-2.5 w-2.5" />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {(seoGuide.whoFor || seoGuide.travelTips) && (
              <div className="grid gap-6 sm:grid-cols-2">
                {seoGuide.whoFor && (
                  <div className="rounded-2xl border border-gold/35 bg-white p-6 shadow-card">
                    <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-maroon-deep">
                      <FaUsers className="h-4 w-4 text-saffron" />
                      Who It Is Best For
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-sandstone-dark/80">
                      {seoGuide.whoFor}
                    </p>
                  </div>
                )}
                {seoGuide.travelTips && (
                  <div className="rounded-2xl border border-gold/35 bg-white p-6 shadow-card">
                    <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-maroon-deep">
                      <FaLightbulb className="h-4 w-4 text-gold-dark" />
                      Local Travel Tips
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-sandstone-dark/80">
                      {seoGuide.travelTips}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sticky Planning Card */}
          <aside className="lg:sticky lg:top-24 lg:self-start space-y-6">
            <div className="overflow-hidden rounded-3xl border border-gold/45 bg-white shadow-royal">
              <div className="bg-royal-pattern px-6 py-5 text-sandstone border-b border-gold/30">
                <p className="text-[11px] uppercase tracking-[0.24em] text-gold-light">
                  Custom Private Tour
                </p>
                <p className="mt-1 font-serif text-2xl font-bold">
                  Plan Your {name} Trip
                </p>
              </div>
              <div className="space-y-3.5 p-6">
                <p className="text-sm leading-relaxed text-sandstone-dark/80">
                  Tell us your dates and group size. Our Jaipur team builds a custom {name}
                  itinerary with private AC car, vetted hotels, and transparent pricing on request.
                </p>
                <button
                  type="button"
                  onClick={() => openEnquiry({ destination: name })}
                  className="w-full rounded-full bg-saffron py-3 text-xs font-semibold uppercase tracking-wider text-white shadow transition hover:bg-saffron-dark"
                >
                  {t('packageDetail.sidebarTitle')}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Namaste Rajasthan Safar Services! I'd like to plan a private ${name} tour. Please share a customised quote.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackWhatsAppClick(`destination-${dest.id}`)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-xs font-semibold uppercase tracking-wider text-white shadow transition hover:brightness-95"
                >
                  <FaWhatsapp className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <Link
                  to="/car-rental/"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-maroon/35 py-2.5 text-xs font-semibold uppercase tracking-wider text-maroon-deep transition hover:bg-maroon hover:text-sandstone"
                >
                  <FaCar className="h-3.5 w-3.5" />
                  Book Private Car with Driver
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-gold/30 bg-white p-5 shadow-card">
              <h3 className="font-serif text-base font-bold text-maroon-deep">
                Explore Other Destinations
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {otherDestinations.map((od) => (
                  <li key={od.id}>
                    <Link
                      to={`/destinations/${od.id}/`}
                      className="flex items-center justify-between rounded-lg px-2 py-1.5 text-maroon-deep transition hover:bg-sandstone hover:text-saffron-dark"
                    >
                      <span>{od.name}</span>
                      <span className="text-xs text-sandstone-dark/60">{od.nickname}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Related Packages */}
        {relatedPackages.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-2xl font-bold text-maroon-deep sm:text-3xl">
              Tour Packages Covering {name}
            </h2>
            <p className="mt-2 text-sm text-sandstone-dark/75">
              Every itinerary can be customized for your travel dates, preferred stays, and group size.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPackages.map((pkg, idx) => (
                <PackageCard key={pkg.id} pkg={pkg} index={idx} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
