import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import { trackCallClick, trackWhatsAppClick } from '../utils/analytics';
import { useEnquiry } from '../context/EnquiryContext';
import { useLanguage } from '../context/LanguageContext';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const { openEnquiry } = useEnquiry();
  const { t } = useLanguage();

  const navItems = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.packages'), to: '/packages/' },
    { label: t('nav.destinations'), to: '/destinations/' },
    { label: t('nav.carRental'), to: '/car-rental/' },
    { label: t('nav.about'), to: '/about/' },
    { label: t('nav.contact'), to: '/contact/' },
  ];

  const isHome = pathname === '/';
  const solidHeader = scrolled || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solidHeader
            ? 'bg-maroon-deep/95 shadow-royal backdrop-blur-md border-b border-gold/25 py-2'
            : 'bg-gradient-to-b from-maroon-deep/80 via-maroon-deep/40 to-transparent py-3'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-10 3xl:max-w-[1680px]">
          <Link to="/" className="shrink-0 focus:outline-none" aria-label={`${siteConfig.brandName} Home`}>
            <Logo
              variant="dark"
              heightClass="h-[46px] xs:h-[52px] sm:h-[60px] lg:h-[62px] xl:h-[68px]"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium tracking-wide whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-gold-light'
                      : 'text-sandstone/90 hover:text-gold-light'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-gold-gradient"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={siteConfig.phoneHref}
              onClick={() => trackCallClick('header-desktop')}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-3.5 py-2 text-xs font-medium text-sandstone transition hover:border-gold hover:bg-gold/15"
            >
              <FaPhoneAlt className="h-3 w-3 text-gold-light" />
              <span className="hidden xl:inline">{siteConfig.phoneDisplay}</span>
              <span className="xl:hidden">{t('nav.call')}</span>
            </a>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="whitespace-nowrap rounded-full bg-saffron px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-gold transition hover:bg-saffron-light"
            >
              {t('nav.planMyTrip')}
            </button>
            <LanguageSwitcher />
          </div>

          {/* Mobile Language Switcher + Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gold/35 bg-maroon-deep/60 text-sandstone transition hover:border-gold hover:text-gold-light"
              aria-label={t('nav.menuOpen')}
            >
              <HiOutlineMenuAlt3 className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 right-0 z-50 flex w-[84vw] max-w-sm flex-col bg-royal-pattern text-sandstone shadow-2xl border-l border-gold/30 lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between gap-2 border-b border-gold/25 px-4 py-4">
                <Logo variant="dark" heightClass="h-[48px]" />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/35 text-sandstone hover:text-gold-light"
                  aria-label={t('nav.menuClose')}
                >
                  <HiX className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-6">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-3 font-serif text-lg tracking-wide transition ${
                        isActive
                          ? 'bg-gold/15 text-gold-light border border-gold/30'
                          : 'text-sandstone/90 hover:bg-white/5 hover:text-gold-light'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="pt-4">
                  <LanguageSwitcher inDrawer />
                </div>
              </nav>

              <div className="space-y-3 border-t border-gold/25 p-5">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    openEnquiry();
                  }}
                  className="w-full rounded-full bg-saffron py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-gold transition hover:bg-saffron-light"
                >
                  {t('nav.planMyTrip')}
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={siteConfig.phoneHref}
                    onClick={() => trackCallClick('mobile-drawer')}
                    className="flex items-center justify-center gap-2 rounded-full border border-gold/40 py-2.5 text-xs font-semibold text-sandstone"
                  >
                    <FaPhoneAlt className="h-3.5 w-3.5 text-gold-light" />
                    {t('nav.callNow')}
                  </a>
                  <a
                    href={buildWhatsAppUrl(t('whatsappMessages.default'))}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackWhatsAppClick('mobile-drawer')}
                    className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-2.5 text-xs font-semibold text-white"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                    {t('nav.whatsapp')}
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
