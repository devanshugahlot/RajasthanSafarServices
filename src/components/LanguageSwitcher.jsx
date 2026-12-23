import React, { useState, useRef, useEffect } from 'react';
import { FaGlobe, FaChevronDown, FaCheck } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const OPTIONS = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिन्दी', short: 'हिं' },
];

export default function LanguageSwitcher({ inDrawer = false, tone = 'dark' }) {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const isLight = tone === 'light' && !inDrawer;

  const current = OPTIONS.find((o) => o.code === lang) || OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const onOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${inDrawer ? 'w-full' : ''}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('nav.language')}
        className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
          isLight
            ? 'border-maroon/30 bg-white/75 text-maroon-deep hover:border-maroon hover:bg-maroon/5'
            : 'border-gold/45 bg-maroon-deep/60 text-sandstone hover:border-gold hover:bg-gold/15'
        } ${inDrawer ? 'w-full py-2.5 justify-between px-4' : ''}`}
      >
        <span className="inline-flex items-center gap-1.5">
          <FaGlobe className={`h-3.5 w-3.5 shrink-0 ${isLight ? 'text-saffron-dark' : 'text-gold-light'}`} />
          <span>{inDrawer ? current.label : current.short}</span>
        </span>
        <FaChevronDown
          className={`h-2.5 w-2.5 transition-transform ${isLight ? 'text-maroon' : 'text-gold-light'} ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t('nav.language')}
          className={`z-50 mt-2 overflow-hidden rounded-xl border border-gold/30 bg-white py-1 shadow-xl ${
            inDrawer ? 'relative w-full' : 'absolute right-0 w-36'
          }`}
        >
          {OPTIONS.map((opt) => {
            const active = opt.code === lang;
            return (
              <button
                key={opt.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLang(opt.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs font-medium transition ${
                  active
                    ? 'bg-maroon/10 font-semibold text-maroon'
                    : 'text-sandstone-dark hover:bg-sandstone'
                }`}
              >
                <span>{opt.label}</span>
                {active && <FaCheck className="h-3 w-3 text-maroon shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
