import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaCompass, FaCar, FaPhoneAlt } from 'react-icons/fa';
import SEOHead from '../components/SEOHead';
import { MandalaDivider } from '../components/DecorativePatterns';
import { staticPagesSeo } from '../data/seoData';

export default function NotFound() {
  return (
    <div className="bg-blockprint flex min-h-[78vh] items-center justify-center px-4 pt-32 pb-20">
      <SEOHead {...staticPagesSeo.notFound} />

      <div className="mx-auto max-w-2xl rounded-3xl rajput-border bg-white p-8 text-center shadow-royal sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-saffron-dark">
          Error 404
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-maroon-deep sm:text-5xl">
          Page Not Found
        </h1>
        <MandalaDivider className="my-5" />
        <p className="mx-auto max-w-md text-sm leading-relaxed text-sandstone-dark/80 sm:text-base">
          The royal trail you followed doesn’t exist or may have moved. Explore our curated
          Rajasthan tour packages, destinations, or private car rental with driver instead.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-xs font-semibold uppercase tracking-wider text-sandstone transition hover:bg-saffron"
          >
            <FaHome className="h-3.5 w-3.5" />
            Home
          </Link>
          <Link
            to="/packages/"
            className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-saffron-dark"
          >
            <FaCompass className="h-3.5 w-3.5" />
            Tour Packages
          </Link>
          <Link
            to="/car-rental/"
            className="inline-flex items-center gap-2 rounded-full border border-maroon/35 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-maroon-deep transition hover:bg-maroon hover:text-sandstone"
          >
            <FaCar className="h-3.5 w-3.5" />
            Car Rental
          </Link>
          <Link
            to="/contact/"
            className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-maroon-deep transition hover:border-saffron hover:text-saffron-dark"
          >
            <FaPhoneAlt className="h-3 w-3" />
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
