import React from 'react';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import { useEnquiry } from '../context/EnquiryContext';

export default function FloatingActions() {
  const { openEnquiry } = useEnquiry();

  return (
    <>
      {/* Desktop Sticky Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Rajasthan Safar Services on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl lg:flex"
      >
        <FaWhatsapp className="h-5 w-5" />
        <span>WhatsApp Us</span>
      </a>

      {/* Mobile Bottom Sticky Bar (Call + WhatsApp + Plan Trip) */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-gold/40 bg-maroon-deep/95 text-sandstone shadow-2xl backdrop-blur-md lg:hidden">
        <a
          href={siteConfig.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-medium transition active:bg-white/10"
        >
          <FaPhoneAlt className="h-4 w-4 text-gold-light" />
          <span>Call Now</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 border-x border-gold/25 bg-[#1da851] py-2.5 text-[11px] font-semibold text-white"
        >
          <FaWhatsapp className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openEnquiry()}
          className="flex flex-col items-center justify-center gap-0.5 bg-saffron py-2.5 text-[11px] font-semibold text-white"
        >
          <span>Plan Trip</span>
        </button>
      </div>
    </>
  );
}
