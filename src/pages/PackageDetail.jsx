import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaClock,
  FaMapMarkerAlt,
  FaCheck,
  FaTimes,
  FaChevronDown,
  FaWhatsapp,
  FaArrowLeft,
  FaSun,
  FaEnvelope,
} from 'react-icons/fa';
import packagesData from '../data/packages.json';
import { buildWhatsAppUrl, buildMailtoUrl, siteConfig } from '../data/siteConfig';
import { JharokhaBottomBorder } from '../components/DecorativePatterns';
import { useLanguage } from '../context/LanguageContext';
import Price from '../components/Price';

export default function PackageDetail() {
  const { slug } = useParams();
  const { t, dict } = useLanguage();
  const pkg = packagesData.find((p) => p.slug === slug);

  const [selectedImg, setSelectedImg] = useState(0);
  const [openDay, setOpenDay] = useState(1);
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
      window.location.href = buildMailtoUrl(`${siteConfig.brandName}: ${title}`, body);
    } else {
      window.open(buildWhatsAppUrl(body), '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="bg-blockprint min-h-screen">
      <section className="relative bg-maroon-deep pt-28 pb-14 text-sandstone sm:pt-32 sm:pb-16">
        <img
          src={pkg.image}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-deep/90 via-maroon-deep/80 to-maroon-deep/95" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-light hover:text-white"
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
              <img
                src={gallery[selectedImg]}
                alt={`${title} ${selectedImg + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImg(i)}
                    className={`overflow-hidden rounded-xl border-2 aspect-[4/3] transition ${
                      i === selectedImg
                        ? 'border-saffron shadow-md'
                        : 'border-gold/25 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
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
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-maroon-deep mb-4">
              {t('packageDetail.itinerary')}
            </h2>
            <div className="space-y-3">
              {itinerary.map((item) => {
                const isOpen = openDay === item.day;
                return (
                  <div
                    key={item.day}
                    className="overflow-hidden rounded-2xl border border-gold/35 bg-white shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenDay(isOpen ? 0 : item.day)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span className="shrink-0 rounded-full bg-maroon px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-light">
                          {t('packageDetail.day')} {item.day}
                        </span>
                        <span className="font-serif text-sm font-bold text-maroon-deep sm:text-base">
                          {item.title}
                        </span>
                      </div>
                      <FaChevronDown
                        className={`h-4 w-4 shrink-0 text-saffron transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-sandstone-warm px-5 pt-3 pb-5 text-sm leading-relaxed text-sandstone-dark/80">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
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
