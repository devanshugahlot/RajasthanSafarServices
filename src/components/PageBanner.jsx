import React from 'react';
import { motion } from 'framer-motion';
import { JharokhaBottomBorder, MandalaDivider } from './DecorativePatterns';
import Breadcrumbs from './Breadcrumbs';
import { toWebp } from '../utils/images';

export default function PageBanner({
  eyebrow,
  title,
  subtitle,
  image = '/images/amber-fort.jpg',
  breadcrumbs = [],
}) {
  return (
    <section className="relative overflow-hidden bg-maroon-deep pt-28 pb-14 text-center text-sandstone sm:pt-36 sm:pb-20">
      <picture>
        <source srcSet={toWebp(image)} type="image/webp" />
        <img
          src={image}
          alt={`${title} banner`}
          width={1600}
          height={1067}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
          loading="eager"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-deep/85 via-maroon-deep/75 to-maroon-deep/95" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
        {breadcrumbs.length > 0 && (
          <div className="mb-4 flex justify-center">
            <Breadcrumbs dark items={breadcrumbs} />
          </div>
        )}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          {eyebrow && (
            <p className="mb-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              <span className="h-1.5 w-1.5 rotate-45 bg-saffron-light" />
              {eyebrow}
              <span className="h-1.5 w-1.5 rotate-45 bg-saffron-light" />
            </p>
          )}
          <h1 className="font-serif text-3xl font-bold tracking-wide sm:text-5xl">
            {title}
          </h1>
          <MandalaDivider dark className="my-4" />
          {subtitle && (
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-sandstone-warm/90 sm:text-base">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>

      <JharokhaBottomBorder fill="#FBF5EA" className="absolute inset-x-0 -bottom-px" />
    </section>
  );
}
