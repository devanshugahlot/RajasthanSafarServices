import React, { useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { siteConfig } from '../data/siteConfig';
import { trackCallClick } from '../utils/analytics';
import { useEnquiry } from '../context/EnquiryContext';
import { useLanguage } from '../context/LanguageContext';
import ChatPopup from './ChatPopup';

export default function FloatingActions() {
  const { isOpen: modalOpen, openEnquiry } = useEnquiry();
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [chatOpen, setChatOpen] = useState(false);

  const openChat = useCallback(() => setChatOpen(true), []);
  const closeChat = useCallback(() => setChatOpen(false), []);
  const toggleChat = useCallback(() => setChatOpen((prev) => !prev), []);

  return (
    <>
      {/* Desktop Sticky Floating WhatsApp Button (toggles ChatPopup) */}
      <button
        type="button"
        onClick={toggleChat}
        aria-label={t('chat.cta')}
        aria-expanded={chatOpen}
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl lg:flex"
      >
        <FaWhatsapp className="h-5 w-5" />
        <span>{t('hero.whatsappUs')}</span>
      </button>

      {/* Mobile Right-Edge Vertical Side Tabs (< 1024px) */}
      <div
        className="fixed right-0 top-[42%] z-40 flex -translate-y-1/2 flex-col gap-3 lg:hidden"
        aria-label="Quick contact tabs"
      >
        <motion.a
          href={siteConfig.phoneHref}
          onClick={() => trackCallClick('mobile-side-tab')}
          initial={prefersReduced ? false : { x: 56, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          aria-label={t('sideTabs.callUs')}
          className="flex h-[120px] w-[44px] flex-col items-center justify-center gap-2 rounded-l-[12px] text-white shadow-lg transition active:brightness-90"
          style={{ backgroundColor: '#E08A00' }}
        >
          <span className="vertical-side-tab text-[12px] font-semibold tracking-[0.5px] whitespace-nowrap">
            {t('sideTabs.callUs')}
          </span>
          <FaPhoneAlt className="h-4 w-4 shrink-0" aria-hidden="true" />
        </motion.a>

        <motion.button
          type="button"
          onClick={toggleChat}
          initial={prefersReduced ? false : { x: 56, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          aria-label={t('sideTabs.chat')}
          aria-expanded={chatOpen}
          className="flex h-[120px] w-[44px] flex-col items-center justify-center gap-2 rounded-l-[12px] text-white shadow-lg transition active:brightness-90"
          style={{ backgroundColor: '#0F6B4F' }}
        >
          <span className="vertical-side-tab text-[12px] font-semibold tracking-[0.5px] whitespace-nowrap">
            {t('sideTabs.chat')}
          </span>
          <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
        </motion.button>
      </div>

      {/* Mobile Bottom Sticky Bar — Plan My Trip only (no duplicate Call/WhatsApp) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/40 bg-maroon-deep/95 px-4 py-2 shadow-2xl backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => openEnquiry()}
          className="w-full rounded-full bg-saffron py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow transition active:brightness-95"
        >
          {t('nav.planMyTrip')}
        </button>
      </div>

      {/* WhatsApp Chat Popup Card */}
      <ChatPopup
        isOpen={chatOpen}
        onOpen={openChat}
        onClose={closeChat}
        suppressAuto={modalOpen}
      />
    </>
  );
}
