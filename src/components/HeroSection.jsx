import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  FaChevronLeft,
  FaChevronRight,
  FaWhatsapp,
  FaSearch,
  FaChevronDown,
} from 'react-icons/fa';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import { trackWhatsAppClick } from '../utils/analytics';
import { toWebp } from '../utils/images';
import { JharokhaBottomBorder, BrassLantern } from './DecorativePatterns';
import { useEnquiry } from '../context/EnquiryContext';
import { useLanguage } from '../context/LanguageContext';

const SLIDE_INTERVAL = 5000;

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 7) % 96}%`,
  bottom: `${(i * 11) % 35}%`,
  size: i % 3 === 0 ? 4 : i % 2 === 0 ? 3 : 2,
  duration: `${8 + (i % 7) * 1.6}s`,
  delay: `${(i * 0.7) % 6}s`,
}));

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [quickDest, setQuickDest] = useState('Jaipur');
  const [quickDate, setQuickDate] = useState('');
  const [quickTravellers, setQuickTravellers] = useState('2');
  const touchStartX = useRef(null);
  const prefersReduced = useReducedMotion();
  const { openEnquiry } = useEnquiry();
  const { t, dict } = useLanguage();

  const slides = siteConfig.heroSlides;
  const activeSlide = slides[index];
  const slideCopy = dict.hero?.slides?.[activeSlide.id] || activeSlide;

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [paused, prefersReduced, slides.length]);

  // Prefetch remaining hero slides lazily after first paint so LCP stays fast
  useEffect(() => {
    const prefetch = () => {
      slides.slice(1).forEach((s) => {
        const img = new Image();
        img.src = toWebp(s.image);
      });
    };
    const timer = window.setTimeout(prefetch, 1800);
    return () => window.clearTimeout(timer);
  }, [slides]);

  const goPrev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((prev) => (prev + 1) % slides.length);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const localizedDest = dict.citiesMap?.[quickDest] || quickDest;
    openEnquiry({
      destination: localizedDest,
      date: quickDate,
      travellers: quickTravellers,
      message: `${t('hero.destination')}: ${localizedDest} | ${t('hero.travellers')}: ${quickTravellers}${quickDate ? ` | ${t('hero.travelDate')}: ${quickDate}` : ''}`,
    });
  };

  const words = slideCopy.heading.split(' ');

  return (
    <section
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-maroon-deep text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Featured Rajasthan Destinations Slideshow"
    >
      {/* Background Slideshow */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.05, ease: 'easeInOut' }}
          className="absolute inset-0 z-0"
        >
          <picture className="block h-full w-full">
            <source srcSet={toWebp(activeSlide.image)} type="image/webp" />
            <img
              src={activeSlide.image}
              alt={activeSlide.alt}
              width={1600}
              height={1067}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding={index === 0 ? 'sync' : 'async'}
              className={`h-full w-full object-cover object-center ${
                prefersReduced ? '' : 'animate-ken-burns'
              }`}
            />
          </picture>
        </motion.div>
      </AnimatePresence>

      {/* Rich dark gradient overlay for razor-sharp readability */}
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-maroon-deep/75 via-maroon-deep/40 to-maroon-deep/90"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/55 via-transparent to-black/35"
        aria-hidden="true"
      />

      {/* Subtle floating brass lanterns (desktop) */}
      <div className="pointer-events-none absolute right-[7%] top-0 z-20 hidden opacity-70 lg:block">
        <BrassLantern className="h-24 w-12" />
      </div>
      <div className="pointer-events-none absolute right-[13%] top-0 z-20 hidden opacity-50 xl:block">
        <BrassLantern className="h-16 w-8" />
      </div>

      {/* Drifting golden desert sand particles */}
      {!prefersReduced && (
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
          {particles.map((p) => (
            <span
              key={p.id}
              className="particle-drift absolute rounded-full bg-gold-light/70"
              style={{
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDuration: p.duration,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Prev / Next Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-3 top-[46%] z-30 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gold/45 bg-maroon-deep/45 p-3 text-gold-light backdrop-blur-sm transition hover:bg-saffron hover:text-white sm:flex lg:left-6"
      >
        <FaChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-3 top-[46%] z-30 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gold/45 bg-maroon-deep/45 p-3 text-gold-light backdrop-blur-sm transition hover:bg-saffron hover:text-white sm:flex lg:right-6"
      >
        <FaChevronRight className="h-4 w-4" />
      </button>

      {/* Main Content */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 pt-28 pb-6 sm:px-8 lg:px-16 3xl:max-w-[1680px]">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-gold/45 bg-maroon-deep/45 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light backdrop-blur-sm sm:text-xs"
              >
                <span className="h-1.5 w-1.5 rotate-45 bg-saffron-light" />
                {slideCopy.eyebrow}
              </motion.p>

              <div
                role="heading"
                aria-level="2"
                className="font-serif text-[2.25rem] font-bold leading-[1.1] tracking-wide text-sandstone drop-shadow-lg xs:text-[2.6rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] 3xl:text-[5rem]"
              >
                {words.map((word, wIdx) => (
                  <motion.span
                    key={`${activeSlide.id}-${wIdx}`}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: prefersReduced ? 0 : 0.08 * wIdx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="mr-[0.26em] inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: prefersReduced ? 0 : 0.32 }}
                className="mt-5 max-w-xl text-sm leading-relaxed text-sandstone-warm/95 drop-shadow sm:text-base lg:text-lg"
              >
                {slideCopy.subtitle}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          {/* Dual CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-9">
            <button
              type="button"
              onClick={() => openEnquiry({ destination: dict.citiesMap?.[activeSlide.destinationValue] || activeSlide.destinationValue })}
              className="rounded-full bg-saffron px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-gold transition hover:-translate-y-0.5 hover:bg-saffron-light sm:text-sm"
            >
              {t('hero.planMyTrip')}
            </button>
            <a
              href={buildWhatsAppUrl(
                `${t('whatsappMessages.heroPrefix')} ${slideCopy.heading} ${t('whatsappMessages.heroSuffix')}`
              )}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackWhatsAppClick('hero-cta')}
              className="inline-flex items-center gap-2.5 rounded-full border border-gold/60 bg-maroon-deep/55 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-sandstone backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-[#25D366] hover:border-[#25D366] hover:text-white sm:text-sm"
            >
              <FaWhatsapp className="h-4 w-4" />
              {t('hero.whatsappUs')}
            </a>
          </div>

          {/* Slide Dots + Counter */}
          <div className="mt-7 flex items-center gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`Go to slide ${idx + 1}: ${s.heading}`}
                  onClick={() => setIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === index
                      ? 'w-9 bg-gold-light'
                      : 'w-2.5 bg-sandstone/45 hover:bg-sandstone/80'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-medium tracking-widest text-gold-light/90">
              {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Floating Quick-Enquiry Bar + Scroll Indicator + Jharokha Bottom Edge */}
      <div className="relative z-20">
        <div className="mx-auto max-w-[1160px] px-4 pb-6 sm:px-6 lg:pb-7">
          <form
            onSubmit={handleQuickSearch}
            className="grid grid-cols-1 gap-3 rounded-2xl border border-gold/40 bg-sandstone/95 p-3.5 text-sandstone-dark shadow-royal backdrop-blur-md sm:grid-cols-2 lg:grid-cols-[1.3fr_1.1fr_0.9fr_auto] lg:items-end lg:gap-4 lg:p-4"
          >
            <label className="flex flex-col gap-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-maroon">
                {t('hero.destination')}
              </span>
              <select
                value={quickDest}
                onChange={(e) => setQuickDest(e.target.value)}
                className="w-full rounded-xl border border-sandstone-border bg-white px-3.5 py-2.5 text-sm font-medium text-sandstone-dark focus:border-saffron focus:outline-none"
              >
                {['Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer', 'Pushkar', 'Mount Abu', 'Ranthambore', 'Bikaner', 'Full Rajasthan Tour'].map((city) => (
                  <option key={city} value={city}>
                    {dict.citiesMap?.[city] || city}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-maroon">
                {t('hero.travelDate')}
              </span>
              <input
                type="date"
                value={quickDate}
                onChange={(e) => setQuickDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full rounded-xl border border-sandstone-border bg-white px-3.5 py-2.5 text-sm font-medium text-sandstone-dark focus:border-saffron focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-maroon">
                {t('hero.travellers')}
              </span>
              <select
                value={quickTravellers}
                onChange={(e) => setQuickTravellers(e.target.value)}
                className="w-full rounded-xl border border-sandstone-border bg-white px-3.5 py-2.5 text-sm font-medium text-sandstone-dark focus:border-saffron focus:outline-none"
              >
                {['1', '2', '3', '4', '5-6', '7-10', '10+ Group'].map((n) => (
                  <option key={n} value={n}>
                    {n === '10+ Group' ? t('hero.groupOption') : `${n} ${n === '1' ? t('hero.guest') : t('hero.guests')}`}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-maroon px-6 text-xs font-semibold uppercase tracking-wider text-sandstone transition hover:bg-saffron sm:col-span-2 lg:col-span-1 lg:w-auto"
            >
              <FaSearch className="h-3.5 w-3.5" />
              {t('hero.getQuote')}
            </button>
          </form>

          {/* Subtle scroll-down indicator */}
          <div className="mt-3 hidden justify-center lg:flex">
            <a
              href="#royal-intro"
              aria-label={t('hero.scroll')}
              className="inline-flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.26em] text-gold-light/85 transition hover:text-gold-light"
            >
              <span>{t('hero.scroll')}</span>
              <motion.span
                animate={prefersReduced ? {} : { y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              >
                <FaChevronDown className="h-3 w-3" />
              </motion.span>
            </a>
          </div>
        </div>

        {/* Decorative Jharokha Scallop Bottom Edge */}
        <JharokhaBottomBorder fill="#FBF5EA" className="-mb-px" />
      </div>
    </section>
  );
}
