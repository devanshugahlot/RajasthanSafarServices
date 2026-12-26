/**
 * ============================================================
 *  RAJASTHAN SAFAR SERVICES — CENTRAL SITE CONFIGURATION
 * ============================================================
 *  Update phone numbers, WhatsApp number, email, office address,
 *  social links, fleet pricing, hero slides, and FAQs right here.
 */

const envSiteUrl =
  typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_SITE_URL
    ? String(import.meta.env.VITE_SITE_URL).trim()
    : '';

export const siteUrl = (envSiteUrl || 'https://rajasthansafarservices.in').replace(/\/+$/, '');
export const siteUrlWithSlash = `${siteUrl}/`;

export const siteConfig = {
  brandName: 'Rajasthan Safar Services',
  alternateNames: ['Rajasthan Safar', 'RSS Tours'],
  shortName: 'Rajasthan',
  subName: 'SAFAR SERVICES',
  tagline: 'Journey Through the Land of Kings',
  siteUrl,
  domain: 'rajasthansafarservices.in',
  foundedYear: 2010,

  // ---- ANALYTICS & SEARCH CONSOLE VERIFICATION HOOKS ----
  // Leave blank until ready; meta tags & GA4 script only render when set.
  googleSiteVerification: '',
  bingSiteVerification: '',
  gaMeasurementId: '',

  // ---- PRICE VISIBILITY FLAG ----
  // Set to true to show package prices and car rental rates across the site.
  // Keep false to display "Price on Request" / "Get Best Quote" CTAs instead.
  showPrices: false,

  // ---- LOGO OVERRIDE FLAG ----
  // Set to true to render public/images/logo-custom.{webp,png} instead of the inline SVG logo.
  useCustomLogo: true,

  // ---- FOUNDER SECTION CONFIG ----
  founder: {
    name: 'Ankush Kumar',
    role: 'Founder & Tour Operator',
    roleHi: 'संस्थापक एवं टूर ऑपरेटर',
    photo: '/images/founder-arch.webp',
    photoFallback: '/images/founder-arch.jpg',
    photoCircle: '/images/founder-circle.webp',
    photoCircleFallback: '/images/founder-circle.jpg',
    avatar: '/images/founder-avatar.webp',
    avatarFallback: '/images/founder-avatar.jpg',
    alt: 'Ankush Kumar, Founder of Rajasthan Safar Services',
    bio: 'Born and raised in Rajasthan, I started Rajasthan Safar Services out of a genuine love for sharing the warmth, heritage and hidden beauty of my homeland. I personally review every itinerary for comfort, safety and cultural depth so every guest travels like family—not just a tourist.',
    bioHi: 'राजस्थान की धरती में पले-बढ़े होने के कारण मैंने अपने राज्य की असल मेहमाननवाज़ी, विरासत और अनदेखी खूबसूरती को मेहमानों तक पहुँचाने के लिए Rajasthan Safar Services की शुरुआत की। मैं खुद हर यात्रा कार्यक्रम की आराम, सुरक्षा और सांस्कृतिक अनुभव के लिए जाँच करता हूँ, ताकि हर यात्री सिर्फ़ सैलानी नहीं बल्कि परिवार की तरह घूमे।',
    stats: [],
  },

  // ---- WHATSAPP CHAT POPUP ----
  chatPopup: {
    greetingEn:
      "Planning a Trip? Hi, I'm Ankush Kumar. I'll help you plan a safe, authentic and personalised Rajasthan tour experience.",
    greetingHi:
      'क्या आप यात्रा की योजना बना रहे हैं? नमस्ते, मैं Ankush Kumar हूँ। मैं आपकी एक सुरक्षित, प्रामाणिक और मनचाही राजस्थान यात्रा की योजना बनाने में मदद करूँगा।',
    prefillEn:
      "Hi Ankush, I'm planning a Rajasthan trip and would like some help.",
    prefillHi:
      'नमस्ते अंकुश जी, मैं राजस्थान की यात्रा की योजना बना रहा/रही हूँ और मुझे थोड़ी सहायता चाहिए।',
  },

  // ---- CONTACT DETAILS ----
  phone: '+91 86196 01481',
  phoneLink: 'tel:+918619601481',
  phoneDisplay: '+91 86196 01481',
  phoneHref: 'tel:+918619601481',
  phoneSchema: '+91-86196-01481',
  whatsappNumber: '918619601481', // Country code + number, digits only
  whatsappDefaultMessage:
    'Namaste Rajasthan Safar Services! I would like to plan a Rajasthan trip. Please share details and a personalised quote.',
  email: 'rajsthansafarservices@gmail.com',
  address: '14 Heritage Plaza, MI Road, Near Panch Batti, Jaipur, Rajasthan 302001',
  addressParts: {
    streetAddress: '14 Heritage Plaza, MI Road, Near Panch Batti',
    addressLocality: 'Jaipur',
    addressRegion: 'Rajasthan',
    postalCode: '302001',
    addressCountry: 'IN',
  },
  // Confirmed registered office address included in TravelAgency PostalAddress schema.
  isAddressVerified: true,
  workingHours: 'Open Daily: 8:00 AM – 10:00 PM IST (24/7 On-Trip Support)',
  openingHours: 'Mo-Su 08:00-22:00',

  // ---- GOOGLE MAP EMBED (Jaipur MI Road Placeholder) ----
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=75.7850%2C26.9050%2C75.8250%2C26.9350&layer=mapnik&marker=26.9154%2C75.8058',

  // ---- SOCIAL LINKS ----
  social: {
    instagram: 'https://www.instagram.com/jaipur.sightseeingtaxies07/',
  },

  // ---- STATS / COUNTERS ----
  stats: [
    { value: 12, suffix: '+', label: 'Years of Royal Hospitality' },
    { value: 18500, suffix: '+', label: 'Happy Travellers Hosted' },
    { value: 45, suffix: '+', label: 'Curated Heritage Tours' },
    { value: 24, suffix: '/7', label: 'Local Chauffeur Support' },
  ],

  // ---- HERO SLIDESHOW (7 Cinematic Slides) ----
  heroSlides: [
    {
      id: 'jaipur-hawa-mahal',
      image: '/images/hawa-mahal.jpg',
      alt: 'Hawa Mahal Palace of Winds in Jaipur glowing at golden sunrise',
      eyebrow: 'The Pink City',
      heading: 'Jaipur, The Pink City',
      subtitle:
        'Wander beneath honeycombed sandstone palaces, royal courtyards and lively spice bazaars bathed in morning gold.',
      destinationValue: 'Jaipur',
    },
    {
      id: 'jaipur-amber-fort',
      image: '/images/amber-fort.jpg',
      alt: 'Amber Fort Jaipur reflected over calm Maota Lake at sunset',
      eyebrow: 'Rajput Splendour',
      heading: 'Amber Fort at Sunset',
      subtitle:
        'Witness mirror-work halls and hilltop ramparts mirrored gracefully across tranquil Maota Lake.',
      destinationValue: 'Jaipur',
    },
    {
      id: 'udaipur-palace',
      image: '/images/city-palace-udaipur.jpg',
      alt: 'City Palace Udaipur overlooking serene Lake Pichola during golden hour',
      eyebrow: 'City of Lakes',
      heading: 'Udaipur, Royal Serenity',
      subtitle:
        'Drift across shimmering Lake Pichola as marble palaces glow amber along the Aravalli horizon.',
      destinationValue: 'Udaipur',
    },
    {
      id: 'jaisalmer-fort',
      image: '/images/jaisalmer-fort.jpg',
      alt: 'Jaisalmer Fort rising above the golden sandstone town at sunset',
      eyebrow: 'Sonar Quila',
      heading: 'Jaisalmer, The Golden Fort',
      subtitle:
        'Step inside a living medieval citadel carved from honey-gold sandstone in the heart of the Thar.',
      destinationValue: 'Jaisalmer',
    },
    {
      id: 'sam-dunes',
      image: '/images/sam-sand-dunes.jpg',
      alt: 'Camel caravan crossing Sam Sand Dunes in Jaisalmer at sunset',
      eyebrow: 'Thar Desert Safari',
      heading: 'Golden Dunes & Camel Trails',
      subtitle:
        'Ride into glowing saffron horizons, hear folk ballads beside bonfires and sleep beneath a canopy of stars.',
      destinationValue: 'Jaisalmer',
    },
    {
      id: 'jodhpur-blue-city',
      image: '/images/mehrangarh-fort.jpg',
      alt: 'Mehrangarh Fort Jodhpur towering over cobalt blue old city houses',
      eyebrow: 'The Blue City',
      heading: 'Mehrangarh, Sky Citadel',
      subtitle:
        'Stand atop mighty cliffs gazing over an indigo sea of heritage homes echoing stories of Marwar bravery.',
      destinationValue: 'Jodhpur',
    },
    {
      id: 'ranthambore-wild',
      image: '/images/ranthambore-tiger.jpg',
      alt: 'Royal Bengal Tiger beside ancient ruins in Ranthambore National Park',
      eyebrow: 'Wild Rajasthan',
      heading: 'Ranthambore Royal Safari',
      subtitle:
        'Track the majestic Bengal tiger through ancient fortress ruins, tranquil lakes and golden dry forests.',
      destinationValue: 'Ranthambore',
    },
  ],

  // ---- CAR RENTAL FLEET ----
  fleet: [
    {
      id: 'swift-dzire',
      name: 'Maruti Swift Dzire',
      category: 'AC Sedan',
      seats: '4 Passengers + Driver',
      luggage: '2 Large Bags + 2 Cabin Bags',
      ratePerKm: '₹11 / km',
      idealFor: 'Couples & Solo Explorers',
      image: '/images/car-swift-dzire.jpg',
      features: [
        'Dual-zone chilled AC',
        'Experienced English/Hindi chauffeur',
        'Clean cushioned seating',
        'Music system & phone charger',
      ],
    },
    {
      id: 'ertiga',
      name: 'Maruti Suzuki Ertiga',
      category: 'AC Family MUV',
      seats: '6 Passengers + Driver',
      luggage: '3 Large Bags + 2 Cabin Bags',
      ratePerKm: '₹14 / km',
      idealFor: 'Small Families & Friends',
      image: '/images/car-ertiga.jpg',
      features: [
        'Rear AC vents for every row',
        'Smooth highway suspension',
        'Generous legroom & fold seats',
        'First-aid kit & mineral water',
      ],
    },
    {
      id: 'innova-crysta',
      name: 'Toyota Innova Crysta',
      category: 'Premium AC SUV',
      seats: '7 Passengers + Driver',
      luggage: '4 Large Bags + 3 Cabin Bags',
      ratePerKm: '₹18 / km',
      idealFor: 'Luxury Family Road Trips',
      image: '/images/car-innova-crysta.jpg',
      features: [
        'Captain seats for long safaris',
        'Whisper-quiet luxury cabin',
        'Complimentary Wi-Fi on request',
        'Highway veteran local chauffeur',
      ],
    },
    {
      id: 'tempo-traveller',
      name: 'Force Tempo Traveller',
      category: 'Luxury AC Coach (12 / 16 Seater)',
      seats: '12–16 Passengers + Driver',
      luggage: '10+ Bags Dedicated Carrier',
      ratePerKm: '₹26 / km',
      idealFor: 'Wedding Groups & Corporate Tours',
      image: '/images/car-tempo-traveller.jpg',
      features: [
        'Pushback Maharaja recliner seats',
        'Individual AC vents & reading lights',
        'Ample overhead & rear luggage space',
        'PA system for guided city tours',
      ],
    },
  ],

  // ---- WHY CHOOSE US (6 CARDS) ----
  whyChooseUs: [
    {
      id: 'local-experts',
      icon: 'crown',
      title: 'Born & Raised in Rajasthan',
      description:
        'Our Jaipur-based team knows every hidden stepwell, sunrise viewpoint and authentic local eatery beyond standard tourist maps.',
    },
    {
      id: 'private-chauffeur',
      icon: 'car',
      title: 'Well-Maintained AC Fleet',
      description:
        'Spotless sedans, Innova Crysta SUVs and Tempo Travellers driven by polite, uniformed chauffeurs trained for highway safety.',
    },
    {
      id: 'custom-itineraries',
      icon: 'route',
      title: '100% Tailor-Made Journeys',
      description:
        'Travel at your own royal pace. Upgrade stays to heritage havelis, add desert glamping or include private city guides anytime.',
    },
    {
      id: 'transparent-pricing',
      icon: 'shield',
      title: 'Transparent, Personalised Quotes',
      description:
        'No forced shopping stops or hidden surprises. Every tailored quote clearly lists accommodation, transport, fuel and driver allowances.',
    },
    {
      id: 'handpicked-stays',
      icon: 'palace',
      title: 'Heritage Havelis & Camps',
      description:
        'Carefully vetted boutique hotels, lakeside palaces and luxury Thar desert camps offering genuine Rajasthani hospitality.',
    },
    {
      id: 'support',
      icon: 'support',
      title: '24/7 On-Trip Assistance',
      description:
        'A dedicated trip coordinator stays one WhatsApp message away from airport pickup to your final farewell.',
    },
  ],

  // ---- PHOTO GALLERY (MASONRY) ----
  gallery: [
    {
      id: 'g1',
      image: '/images/hawa-mahal.jpg',
      title: 'Hawa Mahal at Dawn',
      location: 'Jaipur',
      tall: true,
    },
    {
      id: 'g2',
      image: '/images/sam-sand-dunes.jpg',
      title: 'Camel Caravan on Sam Dunes',
      location: 'Jaisalmer',
      tall: false,
    },
    {
      id: 'g3',
      image: '/images/lake-pichola-sunset.jpg',
      title: 'Twilight Over Lake Pichola',
      location: 'Udaipur',
      tall: true,
    },
    {
      id: 'g4',
      image: '/images/rajasthani-folk-dance.jpg',
      title: 'Traditional Ghoomar Evening',
      location: 'Jaisalmer Desert Camp',
      tall: false,
    },
    {
      id: 'g5',
      image: '/images/mehrangarh-fort.jpg',
      title: 'Mehrangarh & The Blue City',
      location: 'Jodhpur',
      tall: false,
    },
    {
      id: 'g6',
      image: '/images/turbans-puppets.jpg',
      title: 'Kathputli Puppets & Royal Turbans',
      location: 'Jaipur Bazaar',
      tall: true,
    },
    {
      id: 'g7',
      image: '/images/pushkar-lake.jpg',
      title: 'Evening Lamps at Pushkar Ghats',
      location: 'Pushkar',
      tall: false,
    },
    {
      id: 'g8',
      image: '/images/desert-sunset-camp.jpg',
      title: 'Starlit Luxury Desert Camp',
      location: 'Thar Desert',
      tall: false,
    },
    {
      id: 'g9',
      image: '/images/bikaner-junagarh.jpg',
      title: 'Junagarh Sandstone Carvings',
      location: 'Bikaner',
      tall: false,
    },
    {
      id: 'g10',
      image: '/images/mount-abu.jpg',
      title: 'Nakki Lake Hill Sunset',
      location: 'Mount Abu',
      tall: false,
    },
    {
      id: 'g11',
      image: '/images/ranthambore-tiger.jpg',
      title: 'Royal Bengal Tiger',
      location: 'Ranthambore',
      tall: false,
    },
    {
      id: 'g12',
      image: '/images/amber-fort.jpg',
      title: 'Amber Fort Golden Reflection',
      location: 'Jaipur',
      tall: false,
    },
  ],

  // ---- TESTIMONIALS (TEXT ONLY CAROUSEL) ----
  testimonials: [
    {
      id: 't1',
      name: 'Ananya & Rohan Mehta',
      location: 'Mumbai, Maharashtra',
      trip: '10 Days Royal Rajasthan',
      quote:
        'From our arrival in Jaipur to the magical sunset boat ride in Udaipur, everything felt effortless. Our chauffeur Rajesh ji was warm, punctual and knew every scenic chai stop along the desert highway.',
    },
    {
      id: 't2',
      name: 'David & Claire Harrison',
      location: 'London, United Kingdom',
      trip: '8 Days Desert Safari',
      quote:
        'Rajasthan Safar Services gave us the finest holiday of our lives. The boutique haveli in Jodhpur and the lantern-lit folk evening at Sam Sand Dunes were memories we will treasure forever.',
    },
    {
      id: 't3',
      name: 'Vikramaditya Nair',
      location: 'Bengaluru, Karnataka',
      trip: 'Innova Crysta Family Tour',
      quote:
        'Travelling with elderly parents and two young kids can be daunting, yet the spotless Innova Crysta, flexible daily pacing and instant WhatsApp support made our 7-day Rajasthan trip completely stress-free.',
    },
    {
      id: 't4',
      name: 'Priya & Kunal Sharma',
      location: 'New Delhi, India',
      trip: 'Udaipur Weekend Escape',
      quote:
        'Not a single forced shopping stop or unwanted detour. They customized our anniversary dinner overlooking Lake Pichola and sent a quick reminder before every sunrise excursion.',
    },
  ],

  // ---- FAQ ACCORDION (5 QUESTIONS) ----
  faqs: [
    {
      question: 'When is the best time to visit Rajasthan?',
      answer:
        'October to March offers the most pleasant weather for fort walks, desert camping and wildlife safaris. Days are comfortably sunny and evenings are cool—perfect for bonfires in Jaisalmer and boat rides in Udaipur.',
    },
    {
      question: 'Can we customize any tour package or hotel category?',
      answer:
        'Yes! Every itinerary is 100% flexible. You can add or remove cities, extend your stay, switch between cosy boutique hotels, 4-star heritage havelis or luxury palaces, and travel strictly at your own pace.',
    },
    {
      question: 'What is included in private car rental with driver?',
      answer:
        'Every private car booking covers a clean AC vehicle, fuel for the agreed route, a verified professional chauffeur, and driver allowance. Tolls, parking, monument entry tickets and interstate permits are clearly itemized upfront in your custom quote.',
    },
    {
      question: 'How do I book a tour or confirm my vehicle?',
      answer:
        'Simply click "Plan My Trip" or "WhatsApp Us" with your preferred dates and group size. Our Jaipur team sends a personalized itinerary and transparent quote within hours—no obligation required.',
    },
    {
      question: 'Is Rajasthan safe for families, couples and solo international travellers?',
      answer:
        'Absolutely. Rajasthan is one of India’s warmest and most hospitality-driven destinations. Our vetted chauffeurs stay with you throughout the journey, and our 24/7 coordinator monitors every hotel check-in and transfer.',
    },
  ],

  // ---- IMAGE CREDITS / ASSET NOTES ----
  imageCredits: [
    {
      source: 'Generated Bespoke Editorial Visuals (Zero Copyright Restrictions)',
      note: 'Hawa Mahal, Amber Fort, City Palace Udaipur, Lake Pichola, Jaisalmer Fort, Sam Sand Dunes, Mehrangarh Fort, Pushkar, Mount Abu, Ranthambore, Bikaner, and Rajasthani folk dance images stored in /public/images/.',
    },
    {
      source: 'Wikimedia Commons (Creative Commons)',
      note: 'Fleet vehicles (Suzuki Dzire, Suzuki Ertiga, Toyota Innova Crysta, Force Traveller), Kathputli puppets, and Jaisalmer desert tent sourced from Wikimedia Commons under CC licenses.',
    },
  ],
};

/**
 * Helper to build a prefilled WhatsApp link
 */
export function buildWhatsAppUrl(customMessage) {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  const message = encodeURIComponent(customMessage || siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${digits}?text=${message}`;
}

/**
 * Helper to build a mailto fallback link
 */
export function buildMailtoUrl(subject, body) {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
