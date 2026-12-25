import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaCrown,
  FaCar,
  FaRoute,
  FaShieldAlt,
  FaLandmark,
  FaHeadset,
  FaChevronLeft,
  FaChevronRight,
  FaChevronDown,
  FaQuoteLeft,
  FaWhatsapp,
  FaArrowRight,
  FaTimes,
} from 'react-icons/fa';
import HeroSection from '../components/HeroSection';
import AnimatedCounter from '../components/AnimatedCounter';
import FounderSection from '../components/FounderSection';
import PackageCard from '../components/PackageCard';
import SEOHead from '../components/SEOHead';
import { staticPagesSeo } from '../data/seoData';
import { toWebp } from '../utils/images';
import { trackWhatsAppClick } from '../utils/analytics';
import {
  SectionHeading,
  MandalaDivider,
  PaisleyCorner,
} from '../components/DecorativePatterns';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import packagesData from '../data/packages.json';
import destinationsData from '../data/destinations.json';
import { useEnquiry } from '../context/EnquiryContext';
import { useLanguage } from '../context/LanguageContext';

const iconMap = {
  crown: FaCrown,
  car: FaCar,
  route: FaRoute,
  shield: FaShieldAlt,
  palace: FaLandmark,
  support: FaHeadset,
};

export default function Home() {
  const { openEnquiry } = useEnquiry();
  const { t, dict } = useLanguage();
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const featuredPackages = packagesData.filter((p) => p.featured).slice(0, 6);
  const gallery = siteConfig.gallery;
  const testimonials = dict.testimonials || siteConfig.testimonials;
  const faqs = dict.faqs || siteConfig.faqs;
  const whyList = dict.whyChooseUs || siteConfig.whyChooseUs;
  const statLabels = dict.home?.stats || siteConfig.stats.map((s) => s.label);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % gallery.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, gallery.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIdx((i) => (i + 1) % testimonials.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const currentTestimonial = testimonials[testimonialIdx] || testimonials[0];

  return (
    <div className="bg-blockprint">
      <SEOHead {...staticPagesSeo.home} />
      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. INTRO / ABOUT STRIP WITH ANIMATED COUNTERS */}
      <section id="royal-intro" className="relative py-14 sm:py-20">
        <PaisleyCorner className="absolute left-2 top-2 hidden h-20 w-20 lg:block" />
        <PaisleyCorner className="absolute right-2 top-2 hidden h-20 w-20 -scale-x-100 lg:block" />

        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="font-accent text-xl italic text-saffron-dark sm:text-2xl">
              {t('home.introPhrase')}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold text-maroon-deep sm:text-4xl">
              {t('home.introTitle')} &amp; Car Rental with Driver
              <span className="mt-1.5 block font-sans text-sm font-medium tracking-wide text-maroon/80 sm:text-base">
                {t('home.introPrefix')}{' '}
                <strong className="font-semibold text-maroon-deep">{siteConfig.brandName}</strong>
              </span>
            </h1>
            <MandalaDivider className="my-4" />
            <p className="text-sm leading-relaxed text-sandstone-dark/85 sm:text-base">
              {t('home.introBody')}
            </p>
          </motion.div>

          {/* Animated Counters Grid */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:mt-12 lg:grid-cols-4 lg:gap-6">
            {siteConfig.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rajput-border rounded-2xl bg-white/90 px-4 py-6 text-center shadow-card"
              >
                <p className="font-serif text-3xl font-bold text-saffron-dark sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-maroon-deep/80">
                  {statLabels[idx] || stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. POPULAR PACKAGES (6 CARDS) */}
      <section className="bg-blockprint-warm border-y border-gold/25 py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 3xl:max-w-[1680px]">
          <SectionHeading
            eyebrow={t('home.packagesEyebrow')}
            title={t('home.packagesTitle')}
            subtitle={t('home.packagesSubtitle')}
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {featuredPackages.map((pkg, idx) => (
              <PackageCard key={pkg.id} pkg={pkg} index={idx} />
            ))}
          </div>

          <div className="mt-11 text-center">
            <Link
              to="/packages/"
              className="inline-flex items-center gap-2.5 rounded-full bg-maroon px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-sandstone shadow-royal transition hover:-translate-y-0.5 hover:bg-saffron"
            >
              {t('home.viewAllPackages')}
              <FaArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. TOP DESTINATIONS (JHAROKHA ARCH CARDS) */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 3xl:max-w-[1680px]">
          <SectionHeading
            eyebrow={t('home.destEyebrow')}
            title={t('home.destTitle')}
            subtitle={t('home.destSubtitle')}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 xs:grid-cols-2 lg:grid-cols-4">
            {destinationsData.map((dest, idx) => {
              const loc = dict.destinationsText?.[dest.id] || {};
              const name = loc.name || dest.name;
              const nickname = loc.nickname || dest.nickname;
              const bestTime = loc.bestTime || dest.bestTime;
              return (
                <motion.div
                  key={dest.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: (idx % 4) * 0.08 }}
                  className="group"
                >
                  <Link
                    to={`/destinations/${dest.id}/`}
                    className="block overflow-hidden border-2 border-gold/40 bg-white p-2 shadow-card transition duration-300 jharokha-arch-frame hover:-translate-y-1.5 hover:border-saffron hover:shadow-royal"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden jharokha-arch-frame bg-maroon-deep">
                      <picture>
                        <source srcSet={toWebp(dest.image)} type="image/webp" />
                        <img
                          src={dest.image}
                          alt={`${name} — ${nickname} heritage tour in Rajasthan`}
                          width={640}
                          height={800}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </picture>
                      <div className="absolute inset-0 bg-gradient-to-t from-maroon-deep/90 via-maroon-deep/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5 text-center text-sandstone">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light">
                          {nickname}
                        </p>
                        <h3 className="mt-1 font-serif text-xl font-bold sm:text-2xl">
                          {name}
                        </h3>
                        <p className="mt-1 text-[11px] text-sandstone-warm/80">
                          {t('home.bestLabel')}: {bestTime}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US (6 ICON CARDS) */}
      <section className="relative overflow-hidden bg-royal-pattern py-16 text-sandstone sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 3xl:max-w-[1680px]">
          <SectionHeading
            dark
            eyebrow={t('home.whyEyebrow')}
            title={t('home.whyTitle')}
            subtitle={t('home.whySubtitle')}
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.whyChooseUs.map((item, idx) => {
              const Icon = iconMap[item.icon] || FaCrown;
              const copy = whyList[idx] || item;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
                  className="group rounded-2xl border border-gold/30 bg-white/5 p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:border-gold hover:bg-white/10"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron-gradient text-sandstone shadow-gold transition group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif text-lg font-bold text-gold-light">
                    {copy.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-sandstone-warm/80">
                    {copy.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. PHOTO GALLERY (MASONRY WITH LIGHTBOX) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 3xl:max-w-[1680px]">
          <SectionHeading
            eyebrow={t('home.galleryEyebrow')}
            title={t('home.galleryTitle')}
            subtitle={t('home.gallerySubtitle')}
          />

          <div className="mt-12 columns-2 gap-4 space-y-4 md:columns-3 lg:columns-4">
            {gallery.map((item, idx) => {
              const gCopy = dict.galleryText?.[item.id] || {};
              const title = gCopy.title || item.title;
              const location = gCopy.location || item.location;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: (idx % 4) * 0.05 }}
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-gold/30 bg-sandstone-warm text-left shadow-card focus:outline-none"
                  aria-label={`${title} — ${location}`}
                >
                  <picture>
                    <source srcSet={toWebp(item.image)} type="image/webp" />
                    <img
                      src={item.image}
                      alt={`${title}, ${location} — Rajasthan travel photo`}
                      width={item.tall ? 600 : 800}
                      height={item.tall ? 800 : 600}
                      loading="lazy"
                      decoding="async"
                      className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                        item.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
                      }`}
                    />
                  </picture>
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-maroon-deep/85 via-transparent to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="font-serif text-sm font-bold text-sandstone">{title}</p>
                    <p className="text-[11px] text-gold-light">{location}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS (TEXT-ONLY CAROUSEL) */}
      <section className="bg-blockprint-warm border-y border-gold/25 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow={t('home.testimonialsEyebrow')}
            title={t('home.testimonialsTitle')}
          />

          <div className="relative mt-10 rounded-3xl rajput-border bg-white p-7 text-center shadow-royal sm:p-12">
            <FaQuoteLeft className="mx-auto h-8 w-8 text-saffron/45" />

            <div className="mt-6 min-h-[160px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIdx}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="font-accent text-xl italic leading-relaxed text-maroon-deep sm:text-2xl">
                    “{currentTestimonial.quote}”
                  </p>
                  <div className="mt-6">
                    <p className="font-serif text-base font-bold text-maroon-deep">
                      {currentTestimonial.name}
                    </p>
                    <p className="mt-0.5 text-xs text-sandstone-dark/70">
                      {currentTestimonial.location} •{' '}
                      <span className="font-medium text-saffron-dark">
                        {currentTestimonial.trip}
                      </span>
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIdx((i) => (i - 1 + testimonials.length) % testimonials.length)
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-maroon/25 text-maroon transition hover:bg-maroon hover:text-sandstone"
              >
                <FaChevronLeft className="h-3.5 w-3.5" />
              </button>

              <div className="flex items-center gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`${idx + 1}`}
                    onClick={() => setTestimonialIdx(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === testimonialIdx ? 'w-7 bg-saffron' : 'w-2 bg-gold/40'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setTestimonialIdx((i) => (i + 1) % testimonials.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-maroon/25 text-maroon transition hover:bg-maroon hover:text-sandstone"
              >
                <FaChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. MEET THE FOUNDER SECTION */}
      <FounderSection />

      {/* 9. FAQ ACCORDION (5 QUESTIONS) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={t('home.faqEyebrow')}
            title={t('home.faqTitle')}
          />

          <div className="mt-10 space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-gold/35 bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                  >
                    <span className="font-serif text-sm font-bold text-maroon-deep sm:text-base">
                      {faq.question}
                    </span>
                    <FaChevronDown
                      className={`h-4 w-4 shrink-0 text-saffron transition-transform duration-300 ${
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
                        <p className="border-t border-sandstone-warm px-5 pt-3 pb-5 text-sm leading-relaxed text-sandstone-dark/80 sm:px-6">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA BANNER */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: 'url(/images/sam-sand-dunes.jpg)' }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-deep/92 via-maroon/80 to-maroon-deep/88" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-sandstone sm:px-6">
          <p className="font-accent text-xl italic text-gold-light sm:text-2xl">
            {t('home.ctaPhrase')}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {t('home.ctaTitle')}
          </h2>
          <MandalaDivider dark className="my-5" />
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-sandstone-warm/90 sm:text-base">
            {t('home.ctaBody')}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="rounded-full bg-saffron px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-white shadow-gold transition hover:-translate-y-0.5 hover:bg-saffron-light sm:text-sm"
            >
              {t('hero.planMyTrip')}
            </button>
            <a
              href={buildWhatsAppUrl(t('whatsappMessages.default'))}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackWhatsAppClick('home-cta-banner')}
              className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-white/10 px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-sandstone backdrop-blur-sm transition hover:bg-[#25D366] hover:border-[#25D366] hover:text-white sm:text-sm"
            >
              <FaWhatsapp className="h-4 w-4" />
              {t('home.ctaChat')}
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={t('home.galleryTitle')}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label={t('modal.close')}
              className="absolute right-5 top-5 rounded-full border border-white/30 bg-black/40 p-2.5 text-white hover:bg-saffron"
            >
              <FaTimes className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Previous"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i - 1 + gallery.length) % gallery.length);
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/40 p-3 text-white hover:bg-saffron sm:left-6"
            >
              <FaChevronLeft className="h-4 w-4" />
            </button>

            <div
              className="max-h-[86vh] max-w-5xl text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={gallery[lightboxIdx].image}
                alt={dict.galleryText?.[gallery[lightboxIdx].id]?.title || gallery[lightboxIdx].title}
                className="mx-auto max-h-[75vh] w-auto rounded-2xl border border-gold/40 object-contain shadow-2xl"
              />
              <p className="mt-4 font-serif text-lg font-bold text-sandstone">
                {dict.galleryText?.[gallery[lightboxIdx].id]?.title || gallery[lightboxIdx].title}
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-gold-light">
                {dict.galleryText?.[gallery[lightboxIdx].id]?.location || gallery[lightboxIdx].location}
              </p>
            </div>

            <button
              type="button"
              aria-label="Next"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i + 1) % gallery.length);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/40 p-3 text-white hover:bg-saffron sm:right-6"
            >
              <FaChevronRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
