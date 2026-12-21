import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import en from '../locales/en.json';
import hi from '../locales/hi.json';

const STORAGE_KEY = 'rss-lang';
const DEVANAGARI_FONT_ID = 'rss-devanagari-fonts';
const dicts = { en, hi };

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'hi') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function loadDevanagariFonts() {
  if (document.getElementById(DEVANAGARI_FONT_ID)) return;
  const link = document.createElement('link');
  link.id = DEVANAGARI_FONT_ID;
  link.rel = 'stylesheet';
  link.href =
    'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@600;700;800&display=swap';
  document.head.appendChild(link);
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);

  const setLang = useCallback((next) => {
    const normalized = next === 'hi' ? 'hi' : 'en';
    setLangState(normalized);
    try {
      localStorage.setItem(STORAGE_KEY, normalized);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang === 'hi') {
      loadDevanagariFonts();
      document.documentElement.classList.add('lang-hi');
    } else {
      document.documentElement.classList.remove('lang-hi');
    }
  }, [lang]);

  const t = useCallback(
    (path, fallback = '') => {
      const parts = path.split('.');
      let val = dicts[lang];
      for (const p of parts) {
        if (val && typeof val === 'object' && p in val) val = val[p];
        else {
          val = undefined;
          break;
        }
      }
      if (val !== undefined) return val;
      // Fallback to English dict
      let enVal = dicts.en;
      for (const p of parts) {
        if (enVal && typeof enVal === 'object' && p in enVal) enVal = enVal[p];
        else return fallback || path;
      }
      return enVal;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dict: dicts[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
