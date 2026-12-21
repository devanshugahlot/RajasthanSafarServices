import React, { useState } from 'react';
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from 'react-icons/fa';
import PageBanner from '../components/PageBanner';
import { siteConfig, buildWhatsAppUrl, buildMailtoUrl } from '../data/siteConfig';

export default function Contact() {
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

  const buildText = () =>
    [
      `Namaste ${siteConfig.brandName}!`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Destination: ${form.destination}`,
      form.date ? `Travel Date: ${form.date}` : null,
      `Travellers: ${form.travellers}`,
      form.message ? `Message: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const validate = () => {
    if (!form.name.trim() || form.phone.replace(/\D/g, '').length < 8) {
      setError('Please enter your name and a valid phone / WhatsApp number.');
      return false;
    }
    setError('');
    return true;
  };

  return (
    <div className="bg-blockprint min-h-screen">
      <PageBanner
        eyebrow="Get In Touch"
        title="Contact Our Jaipur Team"
        subtitle="Have a question about routes, hotel upgrades or private AC cars? Message us on WhatsApp, call or send a note below."
        image="/images/pushkar-lake.jpg"
      />

      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          {/* Contact Details + Map */}
          <div className="space-y-6">
            <div className="rounded-3xl rajput-border bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-maroon-deep">
                Speak With a Travel Planner
              </h2>
              <ul className="mt-6 space-y-5 text-sm text-sandstone-dark/85">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron/15 text-saffron-dark">
                    <FaMapMarkerAlt className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-maroon">Office Address</p>
                    <p className="mt-0.5">{siteConfig.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron/15 text-saffron-dark">
                    <FaPhoneAlt className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-maroon">Phone</p>
                    <a href={siteConfig.phoneHref} className="mt-0.5 block font-medium hover:text-saffron-dark">
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                    <FaWhatsapp className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-maroon">WhatsApp</p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-0.5 block font-medium text-green-700 hover:underline"
                    >
                      Start Instant WhatsApp Chat
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron/15 text-saffron-dark">
                    <FaEnvelope className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-maroon">Email</p>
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
                    <p className="text-xs font-semibold uppercase tracking-wider text-maroon">Hours</p>
                    <p className="mt-0.5">{siteConfig.workingHours}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Embedded Map */}
            <div className="overflow-hidden rounded-3xl border border-gold/40 bg-white shadow-card">
              <iframe
                title="Rajasthan Safar Services Jaipur Location"
                src={siteConfig.mapEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-royal sm:p-9">
            <h2 className="font-serif text-2xl font-bold text-maroon-deep sm:text-3xl">
              Send Us a Trip Enquiry
            </h2>
            <p className="mt-2 text-sm text-sandstone-dark/75">
              Share a few quick details and we will reply via WhatsApp or email with a tailored plan.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!validate()) return;
                window.open(buildWhatsAppUrl(buildText()), '_blank', 'noopener,noreferrer');
              }}
              className="mt-6 space-y-4"
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                    Full Name *
                  </span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-sandstone-border px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                    Phone / WhatsApp *
                  </span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-xl border border-sandstone-border px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                    Email
                  </span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-sandstone-border px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                    Destination / Interest
                  </span>
                  <select
                    value={form.destination}
                    onChange={(e) => setForm({ ...form, destination: e.target.value })}
                    className="w-full rounded-xl border border-sandstone-border bg-white px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                  >
                    {['Full Rajasthan Tour', 'Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer Desert Safari', 'Pushkar', 'Mount Abu', 'Ranthambore Safari', 'Car Rental Only'].map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                    Preferred Travel Date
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
                    Travellers
                  </span>
                  <select
                    value={form.travellers}
                    onChange={(e) => setForm({ ...form, travellers: e.target.value })}
                    className="w-full rounded-xl border border-sandstone-border bg-white px-3.5 py-2.5 text-sm focus:border-saffron focus:outline-none"
                  >
                    {['1', '2', '3', '4', '5-6', '7-10', '10+ Group'].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-maroon">
                  Message
                </span>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your preferred duration, hotels, car type or special occasions..."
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
                  Send via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!validate()) return;
                    window.location.href = buildMailtoUrl(
                      `Tour Enquiry — ${form.destination}`,
                      buildText()
                    );
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-maroon px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-maroon transition hover:bg-maroon hover:text-sandstone"
                >
                  <FaEnvelope className="h-3.5 w-3.5" />
                  Email Fallback
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
