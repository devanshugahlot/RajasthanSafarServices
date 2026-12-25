import React, { useState } from 'react';
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaInstagram,
} from 'react-icons/fa';
import PageBanner from '../components/PageBanner';
import SEOHead from '../components/SEOHead';
import { staticPagesSeo } from '../data/seoData';
import { siteConfig, buildWhatsAppUrl, buildMailtoUrl } from '../data/siteConfig';
import { trackCallClick, trackWhatsAppClick, trackEnquirySubmit } from '../utils/analytics';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t, dict } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    destination: 'Full Rajasthan Tour',
    date: '',
    travellers: '2',
    message: '',
  });
  const [error, setError] = useState('');

  const destOptions = [
    'Full Rajasthan Tour',
    'Jaipur',
    'Udaipur',
    'Jodhpur',
    'Jaisalmer Desert Safari',
    'Pushkar',
    'Mount Abu',
    'Ranthambore Safari',
    'Car Rental Only',
  ];

  const buildText = () =>
    [
      `${t('whatsappMessages.default')}`,
      `${t('contact.fullName').replace(' *', '')}: ${form.name}`,
      `${t('contact.phoneField').replace(' *', '')}: ${form.phone}`,
      form.email ? `${t('contact.emailField')}: ${form.email}` : null,
      `${t('contact.destinationField')}: ${dict.citiesMap?.[form.destination] || form.destination}`,
      form.date ? `${t('contact.dateField')}: ${form.date}` : null,
      `${t('contact.travellersField')}: ${form.travellers}`,
      form.message ? `${t('contact.messageField')}: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const validate = () => {
    if (!form.name.trim() || form.phone.replace(/\D/g, '').length < 8) {
      setError(t('contact.errorRequired'));
      return false;
    }
    setError('');
    return true;
  };

  return (
    <div className="bg-blockprint min-h-screen">
      <SEOHead {...staticPagesSeo.contact} />
      <PageBanner
        eyebrow={t('contact.eyebrow')}
        title={t('contact.title')}
        subtitle={t('contact.subtitle')}
        image="/images/pushkar-lake.jpg"
        breadcrumbs={[
          { name: t('nav.home'), path: '/' },
          { name: t('nav.contact'), path: '/contact/' },
        ]}
      />

      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <div className="rounded-3xl rajput-border bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-maroon-deep">
                {t('contact.cardTitle')}
              </h2>
              <ul className="mt-6 space-y-5 text-sm text-sandstone-dark/85">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron/15 text-saffron-dark">
                    <FaMapMarkerAlt className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-maroon">
                      {t('contact.addressLabel')}
                    </p>
                    <p className="mt-0.5">{siteConfig.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron/15 text-saffron-dark">
                    <FaPhoneAlt className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-maroon">
                      {t('contact.phoneLabel')}
                    </p>
                    <a
                      href={siteConfig.phoneHref}
                      onClick={() => trackCallClick('contact-page')}
                      className="mt-0.5 block font-medium hover:text-saffron-dark"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                    <FaWhatsapp className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-maroon">
                      {t('contact.whatsappLabel')}
                    </p>
                    <a
                      href={buildWhatsAppUrl(t('whatsappMessages.default'))}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackWhatsAppClick('contact-page')}
                      className="mt-0.5 block font-medium text-green-700 hover:underline"
                    >
                      {t('contact.whatsappCta')}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron/15 text-saffron-dark">
                    <FaEnvelope className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-maroon">
                      {t('contact.emailLabel')}
                    </p>
                    <a href={`mailto:${siteConfig.email}`} className="mt-0.5 block break-all hover:text-saffron-dark">
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron/15 text-saffron-dark">
                    <FaClock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-maroon">
                      {t('contact.hoursLabel')}
                    </p>
                    <p className="mt-0.5">{t('contact.hoursValue')}</p>
                  </div>
                </li>
                {siteConfig.social?.instagram && (
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron/15 text-saffron-dark">
                      <FaInstagram className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-maroon">
                        Instagram
                      </p>
                      <a
                        href={siteConfig.social.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-0.5 block font-medium break-all hover:text-saffron-dark"
                      >
                        @jaipur.sightseeingtaxies07
                      </a>
                    </div>
                  </li>
                )}
              </ul>
            </div>

            <div className="overflow-hidden rounded-3xl border border-gold/40 bg-white shadow-card">
              <iframe
                title={`${siteConfig.brandName} Location`}
                src={siteConfig.mapEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-royal sm:p-9">
            <h2 className="font-serif text-2xl font-bold text-maroon-deep sm:text-3xl">
              {t('contact.formTitle')}
            </h2>
            <p className="mt-2 text-sm text-sandstone-dark/75">
              {t('contact.formSubtitle')}
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!validate()) return;
                trackEnquirySubmit('contact-page', 'whatsapp');
                window.open(buildWhatsAppUrl(buildText()), '_blank', 'noopener,noreferrer');
              }}
              className="mt-6 space-y-4"
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                    {t('contact.fullName')}
                  </span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t('contact.namePlaceholder')}
                    className="w-full rounded-xl border border-sandstone-border px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                    {t('contact.phoneField')}
                  </span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={siteConfig.phoneDisplay}
                    className="w-full rounded-xl border border-sandstone-border px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                    {t('contact.emailField')}
                  </span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={siteConfig.email}
                    className="w-full rounded-xl border border-sandstone-border px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                    {t('contact.destinationField')}
                  </span>
                  <select
                    value={form.destination}
                    onChange={(e) => setForm({ ...form, destination: e.target.value })}
                    className="w-full rounded-xl border border-sandstone-border bg-white px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                  >
                    {destOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {dict.citiesMap?.[opt] || opt}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                    {t('contact.dateField')}
                  </span>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-xl border border-sandstone-border px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                    {t('contact.travellersField')}
                  </span>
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
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                  {t('contact.messageField')}
                </span>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={t('contact.messagePlaceholder')}
                  className="w-full rounded-xl border border-sandstone-border px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                />
              </label>

              {error && <p className="text-xs font-medium text-red-700">{error}</p>}

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow transition hover:brightness-95"
                >
                  <FaWhatsapp className="h-4 w-4" />
                  {t('contact.sendWhatsApp')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!validate()) return;
                    trackEnquirySubmit('contact-page', 'email');
                    window.location.href = buildMailtoUrl(
                      `${siteConfig.brandName} — ${dict.citiesMap?.[form.destination] || form.destination}`,
                      buildText()
                    );
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-maroon px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-maroon transition hover:bg-maroon hover:text-sandstone"
                >
                  <FaEnvelope className="h-3.5 w-3.5" />
                  {t('contact.emailFallback')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
