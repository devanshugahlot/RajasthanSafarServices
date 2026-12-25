import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaClock,
  FaMapMarkerAlt,
  FaCheck,
  FaTimes,
  FaWhatsapp,
  FaArrowLeft,
  FaSun,
  FaEnvelope,
} from 'react-icons/fa';
import packagesData from '../data/packages.json';
import destinationsData from '../data/destinations.json';
import { packageSeoGuides } from '../data/seoCopy';
import { getPackageSeo } from '../data/seoData';
import { buildWhatsAppUrl, buildMailtoUrl, siteConfig } from '../data/siteConfig';
import { trackEnquirySubmit } from '../utils/analytics';
import { toWebp } from '../utils/images';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import { JharokhaBottomBorder } from '../components/DecorativePatterns';
import { useLanguage } from '../context/LanguageContext';
import Price from '../components/Price';

export default function PackageDetail() {
  const { slug } = useParams();
  const { t, dict } = useLanguage();
  const pkg = packagesData.find((p) => p.slug === slug);

  const [selectedImg, setSelectedImg] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', date: '', travellers: '2', message: '' });
  const [formErr, setFormErr] = useState('');

  if (!pkg) {
    return (
      <div className="bg-blockprint min-h-[75vh] pt-36 pb-20 px-4 text-center">
        <h1 className="font-serif text-3xl font-bold text-maroon-deep">{t('packageDetail.notFoundTitle')}</h1>
        <p className="mt-3 text-sm text-sandstone-dark/75">
          {t('packageDetail.notFoundBody')}
        </p>
        <Link
          to="/packages"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-xs font-semibold uppercase tracking-wider text-sandstone"
        >
          <FaArrowLeft className="h-3 w-3" /> {t('packageDetail.backBtn')}
        </Link>
      </div>
    );
  }

  const loc = dict.packagesText?.[pkg.id] || {};
  const title = loc.title || pkg.title;
  const durationLabel = loc.durationLabel || pkg.durationLabel;
  const bestSeason = loc.bestSeason || pkg.bestSeason;
  const overview = loc.overview || pkg.overview;
  const highlights = loc.highlights || pkg.highlights;
  const itinerary = loc.itinerary || pkg.itinerary;
  const inclusions = loc.inclusions || pkg.inclusions;
  const exclusions = loc.exclusions || pkg.exclusions;
  const cities = pkg.cities.map((c) => dict.citiesMap?.[c] || c);

  const gallery = pkg.gallery?.length ? pkg.gallery : [pkg.image];
  const seoGuide = packageSeoGuides[pkg.slug] || {};
  const matchedDestinations = destinationsData.filter((d) =>
    pkg.cities.some((c) => c.toLowerCase() === d.name.toLowerCase())
  );

  const handleSidebarEnquiry = (viaEmail = false) => {
    if (!form.name.trim() || form.phone.replace(/\D/g, '').length < 8) {
      setFormErr(t('packageDetail.errorRequired'));
      return;
    }
    setFormErr('');
    const body = [
      `${t('whatsappMessages.default')}`,
      `${title} (${durationLabel})`,
      `${t('modal.nameLabel').replace(' *', '')}: ${form.name}`,
      `${t('modal.phoneLabel').replace(' *', '')}: ${form.phone}`,
      form.date ? `${t('modal.dateLabel')}: ${form.date}` : null,
      `${t('modal.travellersLabel')}: ${form.travellers}`,
      form.message ? `${t('contact.messageField')}: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    if (viaEmail) {
      trackEnquirySubmit(`package-${pkg.slug}`, 'email');
      window.location.href = buildMailtoUrl(`${siteConfig.brandName}: ${title}`, body);
    } else {
      trackEnquirySubmit(`package-${pkg.slug}`, 'whatsapp');
      window.open(buildWhatsAppUrl(body), '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="bg-blockprint min-h-screen">
      <SEOHead {...getPackageSeo(pkg)} />
      <section className="relative bg-maroon-deep pt-28 pb-14 text-sandstone sm:pt-32 sm:pb-16">
        <picture>
          <source srcSet={toWebp(pkg.image)} type="image/webp" />
          <img
            src={pkg.image}
            alt={`${title} hero banner`}
            width={1600}
            height={1067}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-deep/90 via-maroon-deep/80 to-maroon-deep/95" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <Breadcrumbs
            dark
            items={[
              { name: t('nav.home'), path: '/' },
              { name: t('nav.packages'), path: '/packages/' },
              { name: title, path: `/packages/${pkg.slug}/` },
            ]}
          />
          <Link
            to="/packages/"
            className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-light hover:text-white"
          >
            <FaArrowLeft className="h-3 w-3" /> {t('packageDetail.backAll')}
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-sandstone-warm/90">
            <span className="inline-flex items-center gap-2">
              <FaClock className="text-saffron-light" /> {durationLabel}
            </span>
            <span className="inline-flex items-center gap-2">
              <FaMapMarkerAlt className="text-saffron-light" /> {cities.join(' → ')}
            </span>
            <span className="inline-flex items-center gap-2">
              <FaSun className="text-gold-light" /> {t('packageDetail.bestLabel')}: {bestSeason}
            </span>
          </div>
        </div>
        <JharokhaBottomBorder fill="#FBF5EA" className="absolute inset-x-0 -bottom-px" />
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.65fr_1fr] lg:px-10 lg:py-16">
        <div className="space-y-10">
          <div className="space-y-3">
            <div className="overflow-hidden rounded-3xl border-2 border-gold/35 bg-sandstone-warm shadow-card aspect-[16/10]">
              <picture>
                <source srcSet={toWebp(gallery[selectedImg])} type="image/webp" />
                <img
                  src={gallery[selectedImg]}
                  alt={`${title} — scenic view ${selectedImg + 1} in Rajasthan`}
                  width={1200}
                  height={750}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>
            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImg(i)}
                    aria-label={`View gallery photo ${i + 1} of ${title}`}
                    className={`overflow-hidden rounded-xl border-2 aspect-[4/3] transition ${
                      i === selectedImg
                        ? 'border-saffron shadow-md'
                        : 'border-gold/25 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <picture>
                      <source srcSet={toWebp(img)} type="image/webp" />
                      <img
                        src={img}
                        alt={`${title} thumbnail ${i + 1}`}
                        width={320}
                        height={240}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </picture>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-gold/30 bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-serif text-2xl font-bold text-maroon-deep">{t('packageDetail.overview')}</h2>
            <p className="mt-3 text-sm leading-relaxed text-sandstone-dark/85 sm:text-base">
              {overview}
            </p>
            {seoGuide.extendedCopy && (
              <p className="mt-3 text-sm leading-relaxed text-sandstone-dark/85 sm:text-base">
                {seoGuide.extendedCopy}
              </p>
            )}
            <h3 className="mt-6 font-serif text-lg font-bold text-maroon-deep">{t('packageDetail.highlights')}</h3>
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
            {(seoGuide.whoFor || seoGuide.travelTips) && (
              <div className="mt-6 grid gap-4 border-t border-sandstone-warm pt-5 sm:grid-cols-2">
                {seoGuide.whoFor && (
                  <div>
                    <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-maroon">
                      Who This Tour Is For
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-sandstone-dark/80 sm:text-sm">
                      {seoGuide.whoFor}
                    </p>
                  </div>
                )}
                {seoGuide.travelTips && (
                  <div>
                    <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-maroon">
                      Helpful Travel Tips
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-sandstone-dark/80 sm:text-sm">
                      {seoGuide.travelTips}
                    </p>
                  </div>
                )}
              </div>
            )}
            {matchedDestinations.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-sandstone-warm pt-4 text-xs">
                <span className="font-semibold uppercase tracking-wider text-maroon">
                  Explore Destinations:
                </span>
                {matchedDestinations.map((d) => (
                  <Link
                    key={d.id}
                    to={`/destinations/${d.id}/`}
                    className="rounded-full border border-gold/40 bg-sandstone px-3 py-1 font-medium text-maroon-deep transition hover:border-saffron hover:text-saffron-dark"
                  >
                    {dict.citiesMap?.[d.name] || d.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif text-2xl font-bold text-maroon-deep">
                {t('packageDetail.itinerary')}
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-sandstone px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-maroon">
                <FaClock className="h-3 w-3 text-saffron" />
                {durationLabel}
              </span>
            </div>

            <div className="relative space-y-5">
              {/* Vertical golden-saffron timeline line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-[19px] top-6 w-[2px] bg-gradient-to-b from-saffron via-gold to-maroon/40 sm:left-[23px]"
              />

              {itinerary.map((item, idx) => (
                <motion.article
                  key={item.day}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                  className="relative flex gap-3.5 sm:gap-5"
                >
                  {/* Numbered Royal Timeline Node */}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-royal-pattern font-serif text-xs font-bold text-gold-light shadow-md sm:h-12 sm:w-12 sm:text-sm">
                    {String(item.day).padStart(2, '0')}
                  </div>

                  {/* Always-Visible Professional Day Card */}
                  <div className="flex-1 rounded-2xl border border-gold/35 bg-white p-4 shadow-card transition hover:border-saffron/60 hover:shadow-royal sm:p-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-saffron/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-saffron-dark sm:text-[11px]">
                        {t('packageDetail.day')} {item.day}
                      </span>
                      <h3 className="font-serif text-base font-bold leading-snug text-maroon-deep sm:text-lg">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 border-t border-sandstone-warm pt-2.5 text-sm leading-relaxed text-sandstone-dark/80 sm:text-[14.5px]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-green-700/25 bg-white p-6 shadow-card">
              <h3 className="font-serif text-lg font-bold text-green-800">{t('packageDetail.inclusions')}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-sandstone-dark/85">
                {inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5">
                    <FaCheck className="mt-1 h-3.5 w-3.5 shrink-0 text-green-700" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-maroon/25 bg-white p-6 shadow-card">
              <h3 className="font-serif text-lg font-bold text-maroon">{t('packageDetail.exclusions')}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-sandstone-dark/85">
                {exclusions.map((exc) => (
                  <li key={exc} className="flex items-start gap-2.5">
                    <FaTimes className="mt-1 h-3.5 w-3.5 shrink-0 text-maroon" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-3xl border border-gold/45 bg-white shadow-royal">
            <div className="bg-royal-pattern px-6 py-5 text-sandstone border-b border-gold/30">
              {siteConfig.showPrices ? (
                <>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-gold-light">
                    {t('packageDetail.startingPrice')}
                  </p>
                  <p className="mt-1">
                    <Price
                      value={pkg.priceFormatted}
                      suffix={t('packageCard.perPerson')}
                      className="font-serif text-3xl font-bold"
                      suffixClassName="font-sans text-xs font-normal text-sandstone-warm/80"
                    />
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-gold-light">
                    {t('packageDetail.sidebarEyebrow')}
                  </p>
                  <p className="mt-1 font-serif text-2xl font-bold">
                    {t('packageDetail.sidebarTitle')}
                  </p>
                </>
              )}
            </div>

            <div className="space-y-3.5 p-6">
              <h3 className="font-serif text-lg font-bold text-maroon-deep">
                {t('packageDetail.sidebarFormTitle')}
              </h3>
              <input
                type="text"
                placeholder={t('packageDetail.namePlaceholder')}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-sandstone-border px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
              />
              <input
                type="tel"
                placeholder={t('packageDetail.phonePlaceholder')}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-sandstone-border px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full rounded-xl border border-sandstone-border px-3 py-2.5 text-xs focus:border-saffron focus:outline-none"
                />
                <select
                  value={form.travellers}
                  onChange={(e) => setForm({ ...form, travellers: e.target.value })}
                  className="w-full rounded-xl border border-sandstone-border px-3 py-2.5 text-xs focus:border-saffron focus:outline-none"
                >
                  {['1', '2', '3', '4', '5-6', '7-10', '10+ Group'].map((n) => (
                    <option key={n} value={n}>
                      {n === '10+ Group' ? t('hero.groupOption') : `${n} ${n === '1' ? t('hero.guest') : t('hero.guests')}`}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                rows={3}
                placeholder={t('packageDetail.notesPlaceholder')}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl border border-sandstone-border px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
              />
              {formErr && <p className="text-xs text-red-700">{formErr}</p>}

              <button
                type="button"
                onClick={() => handleSidebarEnquiry(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-xs font-semibold uppercase tracking-wider text-white shadow transition hover:brightness-95"
              >
                <FaWhatsapp className="h-4 w-4" /> {t('packageDetail.sendWhatsApp')}
              </button>
              <button
                type="button"
                onClick={() => handleSidebarEnquiry(true)}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-maroon py-2.5 text-xs font-semibold uppercase tracking-wider text-maroon transition hover:bg-maroon hover:text-sandstone"
              >
                <FaEnvelope className="h-3.5 w-3.5" /> {t('packageDetail.emailFallback')}
              </button>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
