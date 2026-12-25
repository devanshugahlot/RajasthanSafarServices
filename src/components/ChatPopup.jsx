import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { HiX } from 'react-icons/hi';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import { trackWhatsAppClick } from '../utils/analytics';
import { useLanguage } from '../context/LanguageContext';

const DISMISS_KEY = 'rss-chat-popup-dismissed';

function FounderAvatar({ alt }) {
  const [stage, setStage] = useState(0); // 0=webp, 1=jpg, 2=initials
  if (stage === 2) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon font-serif text-sm font-bold text-gold-light select-none"
      >
        AK
      </div>
    );
  }
  return (
    <img
      src={stage === 0 ? siteConfig.founder.avatar : siteConfig.founder.avatarFallback}
      alt={alt}
      width={40}
      height={40}
      loading="lazy"
      decoding="async"
      onError={() => setStage((s) => s + 1)}
      className="h-10 w-10 rounded-full object-cover object-center"
    />
  );
}

export default function ChatPopup({ isOpen, onOpen, onClose, suppressAuto }) {
  const { t } = useLanguage();

  // Auto-open once ~8 seconds after first load unless already dismissed or modal open
  useEffect(() => {
    if (suppressAuto) return;
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      dismissed = false;
    }
    if (dismissed) return;

    const timer = setTimeout(() => {
      onOpen();
    }, 8000);
    return () => clearTimeout(timer);
  }, [onOpen, suppressAuto]);

  // Close with Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        try {
          localStorage.setItem(DISMISS_KEY, '1');
        } catch {
          // ignore
        }
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleClose = () => {
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // ignore
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && !suppressAuto && (
        <motion.aside
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-label={t('chat.cta')}
          className="fixed bottom-[64px] right-3 z-50 w-[calc(100vw-24px)] max-w-[300px] overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-2xl lg:bottom-[86px] lg:right-6"
        >
          {/* Header Row */}
          <div className="flex items-center justify-between gap-3 border-b border-sandstone-warm px-4 py-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative shrink-0">
                <FounderAvatar alt={t('founder.alt')} />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500"
                />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="truncate font-sans text-sm font-bold text-maroon-deep">
                  {t('founder.name')}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  {t('chat.onlineNow')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label={t('chat.close')}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sandstone-dark/60 transition hover:bg-sandstone hover:text-maroon-deep"
            >
              <HiX className="h-4 w-4" />
            </button>
          </div>

          {/* Message Bubble */}
          <div className="p-4">
            <div className="rounded-2xl rounded-tl-sm bg-[#F7ECDD] p-3.5 text-[13px] leading-relaxed text-sandstone-dark">
              {t('chat.greeting')}
            </div>

            {/* Footer Button */}
            <a
              href={buildWhatsAppUrl(t('chat.whatsappPrefill'))}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackWhatsAppClick('chat-popup')}
              className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-[#0F6B4F] px-4 py-2.5 text-xs font-semibold text-white shadow transition hover:brightness-110"
            >
              <FaWhatsapp className="h-4 w-4 shrink-0" />
              <span>{t('chat.cta')}</span>
            </a>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
