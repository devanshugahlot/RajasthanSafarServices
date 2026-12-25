import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaShieldAlt, FaMapMarkedAlt, FaHandshake } from 'react-icons/fa';
import PageBanner from '../components/PageBanner';
import AnimatedCounter from '../components/AnimatedCounter';
import SEOHead from '../components/SEOHead';
import { staticPagesSeo } from '../data/seoData';
import { toWebp } from '../utils/images';
import { SectionHeading } from '../components/DecorativePatterns';
import { siteConfig } from '../data/siteConfig';
import { useEnquiry } from '../context/EnquiryContext';
import { useLanguage } from '../context/LanguageContext';

const valueIcons = [FaHeart, FaShieldAlt, FaMapMarkedAlt, FaHandshake];

export default function About() {
  const { openEnquiry } = useEnquiry();
  const { t, dict } = useLanguage();
  const values = dict.about?.values || [];
  const statLabels = dict.home?.stats || siteConfig.stats.map((s) => s.label);

  return (
    <div className="bg-blockprint min-h-screen">
      <SEOHead {...staticPagesSeo.about} />
      <PageBanner
        eyebrow={t('about.eyebrow')}
        title={`${t('about.titlePrefix')} ${siteConfig.brandName}`}
        subtitle={t('about.subtitle')}
        image="/images/city-palace-udaipur.jpg"
        breadcrumbs={[
          { name: t('nav.home'), path: '/' },
          { name: t('nav.about'), path: '/about/' },
        ]}
      />

      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden border-2 border-gold/45 bg-white p-2 shadow-royal jharokha-clip"
          >
            <picture>
              <source srcSet={toWebp('/images/rajasthani-folk-dance.jpg')} type="image/webp" />
              <img
                src="/images/rajasthani-folk-dance.jpg"
                alt="Traditional Rajasthani folk dance cultural evening in Jaisalmer"
                width={960}
                height={720}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover jharokha-clip"
              />
            </picture>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-saffron-dark">
              {siteConfig.foundedYear} • {t('about.sinceLabel')}
            </p>
            <h2 className="font-serif text-3xl font-bold text-maroon-deep sm:text-4xl">
              {t('about.heading')}
            </h2>
            <p className="text-sm leading-relaxed text-sandstone-dark/85 sm:text-base">
              {t('about.p1Prefix')} <strong>{siteConfig.brandName}</strong>{' '}
              {t('about.p1Suffix')}
            </p>
            <p className="text-sm leading-relaxed text-sandstone-dark/85 sm:text-base">
              {t('about.p2')}
            </p>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="mt-2 rounded-full bg-maroon px-7 py-3 text-xs font-semibold uppercase tracking-widest text-sandstone transition hover:bg-saffron"
            >
              {t('about.cta')}
            </button>
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {siteConfig.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="rajput-border rounded-2xl bg-white px-4 py-6 text-center shadow-card"
            >
              <p className="font-serif text-3xl font-bold text-saffron-dark sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-maroon-deep/80">
                {statLabels[idx] || stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <SectionHeading
            eyebrow={t('about.valuesEyebrow')}
            title={t('about.valuesTitle')}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <div
                  key={v.title}
                  className="rounded-2xl border border-gold/30 bg-white p-6 text-center shadow-card"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron/15 text-saffron-dark">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-maroon-deep">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-sandstone-dark/80 sm:text-sm">
                    {v.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
