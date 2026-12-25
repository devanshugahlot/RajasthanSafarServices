import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

function FounderImage({ src, fallback, alt, className, objectPosition, width, height }) {
  const [stage, setStage] = useState(0); // 0=webp, 1=jpg, 2=initials

  if (stage === 2) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-maroon text-gold-light font-serif text-5xl font-bold select-none ${className}`}
      >
        AK
      </div>
    );
  }

  return (
    <img
      src={stage === 0 ? src : fallback}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      onError={() => setStage((s) => s + 1)}
      className={className}
      style={{ objectPosition }}
    />
  );
}

export default function FounderSection() {
  const { t, dict } = useLanguage();
  const founder = siteConfig.founder;
  const stats =
    Array.isArray(founder.stats) && founder.stats.length > 0
      ? dict.founder?.stats?.length > 0
        ? dict.founder.stats
        : founder.stats
      : [];

  return (
    <section
      id="founder"
      aria-label={t('founder.eyebrow')}
      className="relative border-y border-gold/30 bg-white py-14 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Subtle decorative corner motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 hidden h-64 w-64 rounded-full border border-gold/20 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -bottom-20 hidden h-56 w-56 rounded-full border border-saffron/15 lg:block"
      />

      <div className="mx-auto max-w-[1220px] px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col items-center gap-8 text-center lg:grid lg:grid-cols-[minmax(0,410px)_1fr] lg:items-center lg:gap-14 lg:text-left">
          {/* Mobile Round Photo (< 1024px) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:hidden"
          >
            <div
              className="mx-auto h-48 w-48 overflow-hidden rounded-full border-4 shadow-xl xs:h-52 xs:w-52 sm:h-60 sm:w-60"
              style={{ borderColor: '#F5A000' }}
            >
              <FounderImage
                src={founder.photoCircle}
                fallback={founder.photoCircleFallback}
                alt={t('founder.alt')}
                width={800}
                height={800}
                objectPosition="43% 34%"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Desktop Jharokha Arch Frame Photo (>= 1024px) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative hidden lg:block"
          >
            {/* Subtle decorative frame pattern behind arch */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -left-4 inset-0 jharokha-arch-frame border border-gold/45 bg-saffron/5"
            />
            <div className="relative overflow-hidden border-[3px] border-gold bg-white p-2 shadow-royal jharokha-arch-frame">
              <div className="relative overflow-hidden aspect-[4/5] jharokha-arch-frame bg-maroon-deep">
                <FounderImage
                  src={founder.photo}
                  fallback={founder.photoFallback}
                  alt={t('founder.alt')}
                  width={1080}
                  height={1350}
                  objectPosition="50% 24%"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-deep/85 via-maroon-deep/35 to-transparent px-5 pt-12 pb-5 text-center text-sandstone"
                >
                  <p className="font-serif text-lg font-bold tracking-wide text-gold-light">
                    {t('founder.name')}
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.22em] text-sandstone-warm/90">
                    {t('founder.role')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Founder Copy & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-2xl break-words"
          >
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9C5708] sm:text-xs">
              {t('founder.eyebrow')}
            </p>

            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-maroon-deep sm:text-4xl">
              {t('founder.name')}
            </h2>

            <p className="mt-1.5 font-sans text-sm font-medium text-[#8C2B1A] sm:text-[15px]">
              {t('founder.role')}
            </p>

            <p className="mt-4 text-sm leading-[1.7] text-sandstone-dark/85 sm:text-base sm:leading-[1.75]">
              {t('founder.bio')}
            </p>

            {stats.length > 0 && (
              <>
                {/* Thin divider */}
                <div className="my-6 h-px w-full bg-gold/40" />

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-3 sm:gap-6">
                  {stats.map((stat) => (
                    <div key={stat.label} className="min-w-0">
                      <p className="font-serif text-2xl font-bold text-maroon-deep sm:text-3xl">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[11px] font-medium leading-snug text-sandstone-dark/75 sm:text-xs">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
