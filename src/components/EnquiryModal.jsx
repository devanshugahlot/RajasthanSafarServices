import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiX } from 'react-icons/hi';
import { FaWhatsapp, FaEnvelope, FaCheckCircle } from 'react-icons/fa';
import { useEnquiry } from '../context/EnquiryContext';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, buildMailtoUrl, siteConfig } from '../data/siteConfig';
import { trackEnquirySubmit } from '../utils/analytics';

export default function EnquiryModal() {
  const { isOpen, prefill, closeEnquiry } = useEnquiry();
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    destination: '',
    date: '',
    travellers: '2',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm({
        name: '',
        phone: '',
        email: '',
        destination: prefill.destination || prefill.packageName || t('hero.fullTour'),
        date: prefill.date || '',
        travellers: prefill.travellers || '2',
        message: prefill.message || (prefill.packageName ? `${prefill.packageName}` : ''),
      });
      setErrors({});
      setSubmitted(false);
    }
  }, [isOpen, prefill, t]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && closeEnquiry();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, closeEnquiry]);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = t('modal.errName');
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8)
      errs.phone = t('modal.errPhone');
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = t('modal.errEmail');
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const buildMessageText = () =>
    [
      `${t('whatsappMessages.default')}`,
      `${t('modal.nameLabel').replace(' *', '')}: ${form.name}`,
      `${t('modal.phoneLabel').replace(' *', '')}: ${form.phone}`,
      form.email ? `${t('contact.emailField')}: ${form.email}` : null,
      `${t('modal.destinationLabel')}: ${form.destination}`,
      form.date ? `${t('modal.dateLabel')}: ${form.date}` : null,
      `${t('modal.travellersLabel')}: ${form.travellers}`,
      form.message ? `${t('contact.messageField')}: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    trackEnquirySubmit('modal', 'whatsapp');
    window.open(buildWhatsAppUrl(buildMessageText()), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const handleEmailFallback = () => {
    if (!validate()) return;
    trackEnquirySubmit('modal', 'email');
    window.location.href = buildMailtoUrl(
      `${siteConfig.brandName} — ${form.destination}`,
      buildMessageText()
    );
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t('modal.title')}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeEnquiry}
            className="absolute inset-0 bg-maroon-deep/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28 }}
            className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-gold/45 bg-sandstone shadow-2xl"
          >
            {/* Header */}
            <div className="bg-royal-pattern px-6 py-5 text-sandstone border-b border-gold/30 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
                  {t('modal.eyebrow')}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold">
                  {t('modal.title')}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeEnquiry}
                aria-label={t('modal.close')}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/35 text-sandstone transition hover:bg-saffron hover:border-saffron hover:text-white"
              >
                <HiX className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="py-6 text-center space-y-4">
                  <FaCheckCircle className="mx-auto h-14 w-14 text-green-600" />
                  <h3 className="font-serif text-2xl font-bold text-maroon-deep">
                    {t('modal.successTitle')}, {form.name}!
                  </h3>
                  <p className="text-sm text-sandstone-dark/80 max-w-sm mx-auto">
                    {t('modal.successBody')}
                  </p>
                  <button
                    type="button"
                    onClick={closeEnquiry}
                    className="mt-2 rounded-full bg-maroon px-7 py-2.5 text-xs font-semibold uppercase tracking-wider text-sandstone hover:bg-saffron transition"
                  >
                    {t('modal.backBtn')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleWhatsAppSubmit} className="space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                        {t('modal.nameLabel')}
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder={t('modal.namePlaceholder')}
                        className="w-full rounded-xl border border-sandstone-border bg-white px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                        {t('modal.phoneLabel')}
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder={siteConfig.phoneDisplay}
                        className="w-full rounded-xl border border-sandstone-border bg-white px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                        {t('modal.emailLabel')}
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder={siteConfig.email}
                        className="w-full rounded-xl border border-sandstone-border bg-white px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                        {t('modal.destinationLabel')}
                      </label>
                      <input
                        type="text"
                        value={form.destination}
                        onChange={(e) => setForm({ ...form, destination: e.target.value })}
                        placeholder={t('modal.destinationPlaceholder')}
                        className="w-full rounded-xl border border-sandstone-border bg-white px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                        {t('modal.dateLabel')}
                      </label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full rounded-xl border border-sandstone-border bg-white px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                        {t('modal.travellersLabel')}
                      </label>
                      <select
                        value={form.travellers}
                        onChange={(e) => setForm({ ...form, travellers: e.target.value })}
                        className="w-full rounded-xl border border-sandstone-border bg-white px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                      >
                        {['1', '2', '3', '4', '5-6', '7-10', '10+ Group'].map((n) => (
                          <option key={n} value={n}>
                            {n === '10+ Group' ? t('hero.groupOption') : `${n} ${n === '1' ? t('hero.guest') : t('hero.guests')}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                      {t('modal.messageLabel')}
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={t('modal.messagePlaceholder')}
                      className="w-full rounded-xl border border-sandstone-border bg-white px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-3 pt-2 sm:grid-cols-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition hover:brightness-95"
                    >
                      <FaWhatsapp className="h-4 w-4" />
                      {t('modal.sendWhatsApp')}
                    </button>
                    <button
                      type="button"
                      onClick={handleEmailFallback}
                      className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-maroon px-5 py-3 text-xs font-semibold uppercase tracking-wider text-maroon transition hover:bg-maroon hover:text-sandstone"
                    >
                      <FaEnvelope className="h-3.5 w-3.5" />
                      {t('modal.sendEmail')}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
