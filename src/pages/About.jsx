import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaShieldAlt, FaMapMarkedAlt, FaHandshake } from 'react-icons/fa';
import PageBanner from '../components/PageBanner';
import AnimatedCounter from '../components/AnimatedCounter';
import { SectionHeading } from '../components/DecorativePatterns';
import { siteConfig } from '../data/siteConfig';
import { useEnquiry } from '../context/EnquiryContext';

const values = [
  {
    icon: FaHeart,
    title: 'Atithi Devo Bhava',
    text: 'Every guest is welcomed like royalty—with genuine care, local stories and warmth from pickup to farewell.',
  },
  {
    icon: FaShieldAlt,
    title: 'Safety & Comfort First',
    text: 'Police-verified chauffeurs, sanitized AC vehicles and 24/7 trip monitoring give families total peace of mind.',
  },
  {
    icon: FaMapMarkedAlt,
    title: 'True Local Insight',
    text: 'Skip tourist traps. We guide you to authentic folk evenings, sunrise viewpoints and timeless artisan quarters.',
  },
  {
    icon: FaHandshake,
    title: 'Personalised Quotes',
    text: 'Transparent, tailored quotes covering stays, transfers and allowances—clear inclusions before you travel.',
  },
];

export default function About() {
  const { openEnquiry } = useEnquiry();

  return (
    <div className="bg-blockprint min-h-screen">
      <PageBanner
        eyebrow="Our Story"
        title={`About ${siteConfig.brandName}`}
        subtitle="Born in Jaipur with a simple promise: to share the living beauty, music, forts and heartfelt hospitality of Rajasthan with every traveller."
        image="/images/city-palace-udaipur.jpg"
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
            <img
              src="/images/rajasthani-folk-dance.jpg"
              alt="Traditional Rajasthani folk culture and hospitality"
              className="aspect-[4/3] w-full object-cover jharokha-clip"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-saffron-dark">
              Since {siteConfig.foundedYear} • Jaipur, Rajasthan
            </p>
            <h2 className="font-serif text-3xl font-bold text-maroon-deep sm:text-4xl">
              Crafting Memorable Journeys Through the Land of Kings
            </h2>
            <p className="text-sm leading-relaxed text-sandstone-dark/85 sm:text-base">
              Founded by lifelong Rajasthani travel planners and highway chauffeurs, <strong>{siteConfig.brandName}</strong> bridges old-world royal hospitality with modern dependability. Over the years, we have hosted thousands of families, honeymooners, photographers and international explorers across every corner of the state.
            </p>
            <p className="text-sm leading-relaxed text-sandstone-dark/85 sm:text-base">
              Because we operate our own local network of AC sedans, Innova Crysta SUVs and heritage hotel partnerships, every journey stays personal, flexible and thoughtfully tailored—whether it is a romantic weekend in Udaipur or a ten-day desert expedition ending under the stars in Jaisalmer.
            </p>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="mt-2 rounded-full bg-maroon px-7 py-3 text-xs font-semibold uppercase tracking-widest text-sandstone transition hover:bg-saffron"
            >
              Start Planning With Us
            </button>
          </motion.div>
        </div>

        {/* Counters */}
        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {siteConfig.stats.map((stat) => (
            <div
              key={stat.label}
              className="rajput-border rounded-2xl bg-white px-4 py-6 text-center shadow-card"
            >
              <p className="font-serif text-3xl font-bold text-saffron-dark sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-maroon-deep/80">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="mt-20">
          <SectionHeading
            eyebrow="Our Values"
            title="What Guides Every Journey"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = v.icon;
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
