import React from 'react';
import { siteConfig } from '../data/siteConfig';

/**
 * Rajasthan Safar Services Brand Logo
 * Variants:
 * - "full" (default): Full 1600x520 horizontal lockup on crisp white background
 * - "light": Same horizontal lockup mounted inside a white rounded card (for dark backgrounds)
 * - "icon": Square crown + RSS emblem (favicon / small spaces)
 *
 * Owner override:
 * Set `siteConfig.useCustomLogo = true` and drop `public/images/logo-custom.png`
 * to swap in a custom raster logo without editing components.
 */
export default function Logo({ variant = 'full', className = '', heightClass = '' }) {
  if (siteConfig.useCustomLogo) {
    const imgEl = (
      <img
        src="/images/logo-custom.png"
        alt={siteConfig.brandName}
        className={heightClass || 'h-12 w-auto object-contain sm:h-16'}
      />
    );
    if (variant === 'light') {
      return (
        <span
          className={`inline-flex items-center rounded-xl bg-white px-2.5 py-1.5 shadow-md ${className}`}
        >
          {imgEl}
        </span>
      );
    }
    return <span className={`inline-flex items-center ${className}`}>{imgEl}</span>;
  }

  if (variant === 'icon') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        className={className || 'h-10 w-10'}
        role="img"
        aria-label={`${siteConfig.brandName} Icon`}
      >
        <defs>
          <linearGradient id="rss-i-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F6D365" />
            <stop offset="50%" stopColor="#C9A227" />
            <stop offset="100%" stopColor="#8A6A12" />
          </linearGradient>
          <linearGradient id="rss-i-crimson" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D11922" />
            <stop offset="55%" stopColor="#B3121B" />
            <stop offset="100%" stopColor="#7A0A0F" />
          </linearGradient>
        </defs>
        <rect width="256" height="256" rx="44" fill="#FFFFFF" />
        <rect x="6" y="6" width="244" height="244" rx="38" fill="none" stroke="url(#rss-i-gold)" strokeWidth="4" />
        <g transform="translate(36,22) rotate(-8 90 50)">
          <path
            d="M22 86 L12 28 L52 54 L90 10 L128 54 L168 28 L158 86 Q90 98 22 86 Z"
            fill="url(#rss-i-gold)"
            stroke="#8A6A12"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="24" r="8" fill="url(#rss-i-gold)" stroke="#8A6A12" strokeWidth="2" />
          <circle cx="52" cy="48" r="5" fill="#F6D365" stroke="#8A6A12" strokeWidth="1.5" />
          <circle cx="90" cy="8" r="9.5" fill="url(#rss-i-gold)" stroke="#8A6A12" strokeWidth="2" />
          <circle cx="128" cy="48" r="5" fill="#F6D365" stroke="#8A6A12" strokeWidth="1.5" />
          <circle cx="168" cy="24" r="8" fill="url(#rss-i-gold)" stroke="#8A6A12" strokeWidth="2" />
          <circle cx="90" cy="68" r="6" fill="#B3121B" stroke="#F6D365" strokeWidth="1.8" />
        </g>
        <text
          x="128"
          y="188"
          textAnchor="middle"
          fontFamily="Montserrat, Poppins, Arial Black, sans-serif"
          fontSize="92"
          fontWeight="900"
          fontStyle="italic"
          letterSpacing="-3"
          transform="skewX(-7) translate(18,0)"
          fill="url(#rss-i-crimson)"
          stroke="#FFFFFF"
          strokeWidth="5"
          paintOrder="stroke fill"
        >
          RSS
        </text>
        <path
          d="M28 206 C86 228 172 222 232 194 C172 214 90 216 38 196 Z"
          fill="url(#rss-i-gold)"
        />
        <path
          d="M36 216 C92 236 172 230 228 204 C176 222 98 226 44 210 Z"
          fill="#7A0A0F"
        />
      </svg>
    );
  }

  if (variant === 'navbar') {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="36 22 1535 412"
          className={`block w-auto shrink-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] ${
            heightClass || 'h-[50px] sm:h-[60px] lg:h-[68px]'
          }`}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={siteConfig.brandName}
        >
          <defs>
            <linearGradient id="rss-nb-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE89E" />
              <stop offset="48%" stopColor="#E3C35A" />
              <stop offset="100%" stopColor="#C9A227" />
            </linearGradient>
            <linearGradient id="rss-nb-gold-h" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C9A227" />
              <stop offset="35%" stopColor="#FFE89E" />
              <stop offset="70%" stopColor="#E3C35A" />
              <stop offset="100%" stopColor="#FFF2C2" />
            </linearGradient>
            <linearGradient id="rss-nb-crimson" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FF3B30" />
              <stop offset="50%" stopColor="#D61F26" />
              <stop offset="100%" stopColor="#9B0F16" />
            </linearGradient>
            <linearGradient id="rss-nb-fort" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F6D365" stopOpacity="0.6" />
              <stop offset="65%" stopColor="#C9A227" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#C9A227" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="rss-nb-hawa" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F6D365" stopOpacity="0.88" />
              <stop offset="72%" stopColor="#E3C35A" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#E3C35A" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="rss-nb-swoosh" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E8751A" />
              <stop offset="52%" stopColor="#F6D365" />
              <stop offset="100%" stopColor="#FFF2C2" />
            </linearGradient>
          </defs>

          {/* Subtle golden fort silhouette behind RSS */}
          <g transform="translate(225,84)" fill="url(#rss-nb-fort)">
            <path d="M0 235 V125 H22 V108 H38 V125 H56 V108 H72 V125 H94 V86 C108 64 134 64 148 86 V125 H172 V100 H188 V125 H208 V72 C222 48 250 48 264 72 V125 H286 V108 H306 V125 H332 V102 C344 82 368 82 380 102 V235 Z" />
            <circle cx="121" cy="59" r="5" />
            <circle cx="236" cy="44" r="6" />
            <circle cx="356" cy="76" r="4.5" />
          </g>

          {/* Bright saffron-red curved arc */}
          <path
            d="M58 295 C44 195 110 106 235 92 C142 128 92 204 102 292 Z"
            fill="url(#rss-nb-crimson)"
          />

          {/* Radiant 5-point gold crown */}
          <g transform="translate(88,62) rotate(-13)">
            <path
              d="M16 112 L6 38 L52 72 L86 18 L120 72 L166 38 L156 112 Q86 128 16 112 Z"
              fill="url(#rss-nb-gold)"
              stroke="#6E4E0A"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M22 103 Q86 117 150 103 L148 112 Q86 126 24 112 Z"
              fill="#FFF2C2"
              opacity="0.7"
            />
            <circle cx="6" cy="34" r="9.5" fill="url(#rss-nb-gold)" stroke="#6E4E0A" strokeWidth="2" />
            <circle cx="48" cy="64" r="6" fill="#FFE89E" stroke="#6E4E0A" strokeWidth="1.5" />
            <circle cx="86" cy="14" r="11" fill="url(#rss-nb-gold)" stroke="#6E4E0A" strokeWidth="2" />
            <circle cx="124" cy="64" r="6" fill="#FFE89E" stroke="#6E4E0A" strokeWidth="1.5" />
            <circle cx="166" cy="34" r="9.5" fill="url(#rss-nb-gold)" stroke="#6E4E0A" strokeWidth="2" />
            <circle cx="86" cy="88" r="7" fill="#D61F26" stroke="#FFE89E" strokeWidth="2" />
            <circle cx="52" cy="92" r="4.5" fill="#9B0F16" stroke="#FFE89E" strokeWidth="1.5" />
            <circle cx="120" cy="92" r="4.5" fill="#9B0F16" stroke="#FFE89E" strokeWidth="1.5" />
          </g>

          {/* Bold Italic RSS with crisp cream outline */}
          <g transform="translate(88,330)">
            <text
              x="0"
              y="0"
              fontFamily="Montserrat, Poppins, Arial Black, sans-serif"
              fontSize="196"
              fontWeight="900"
              fontStyle="italic"
              letterSpacing="-6"
              transform="skewX(-8)"
              fill="url(#rss-nb-crimson)"
              stroke="#FFF8EB"
              strokeWidth="12"
              paintOrder="stroke fill"
            >
              RSS
            </text>
            <text
              x="0"
              y="0"
              fontFamily="Montserrat, Poppins, Arial Black, sans-serif"
              fontSize="196"
              fontWeight="900"
              fontStyle="italic"
              letterSpacing="-6"
              transform="skewX(-8)"
              fill="url(#rss-nb-crimson)"
            >
              RSS
            </text>
          </g>

          {/* Gold & saffron curved swoosh underneath */}
          <path
            d="M52 362 C175 414 358 398 585 338 C400 374 204 378 72 336 Z"
            fill="url(#rss-nb-swoosh)"
          />
          <path
            d="M78 378 C210 426 396 408 602 350 C414 392 226 400 94 364 Z"
            fill="#E8751A"
            opacity="0.88"
          />

          {/* Cream & gold camel rider silhouette (readable on dark bg) */}
          <g transform="translate(478,204) scale(0.9)" fill="#FFF5DF">
            <path d="M46 112 L42 155 L36 164 H45 L50 155 L55 112 Z" />
            <path d="M68 112 L74 155 L82 162 H71 L64 152 L60 112 Z" />
            <path d="M106 108 L104 152 L98 160 H107 L113 150 L115 106 Z" />
            <path d="M122 104 L132 146 L140 152 H130 L121 142 L114 104 Z" />
            <path d="M22 102 C20 92 26 84 36 82 L44 82 C48 64 60 52 74 52 C88 52 96 64 102 74 C118 74 134 72 142 60 C148 48 152 38 160 35 L174 36 C178 38 179 44 174 47 L161 50 C158 64 150 82 134 98 C122 110 100 116 74 116 C50 116 30 112 22 102 Z" />
            <path d="M24 94 C15 98 12 110 14 122 C16 114 20 106 26 102 Z" />
            <path d="M62 56 L66 36 C68 30 78 30 80 36 L82 54 Z" />
            <circle cx="74" cy="24" r="8" />
            <path d="M65 21 C65 12 83 10 86 20 C82 22 69 23 65 21 Z" fill="#FF4B3A" />
            <path d="M80 38 Q120 48 160 44" stroke="#FFF5DF" strokeWidth="2.2" fill="none" />
            <path d="M56 64 Q76 58 96 66 L94 84 Q74 80 54 84 Z" fill="#E8751A" />
          </g>

          {/* Vertical gold separator */}
          <rect x="650.2" y="72" width="4" height="338" rx="2" fill="url(#rss-nb-gold)" />
          <circle cx="652" cy="68" r="5.5" fill="url(#rss-nb-gold)" />
          <circle cx="652" cy="414" r="5.5" fill="url(#rss-nb-gold)" />

          {/* Hawa Mahal luminous gold silhouette */}
          <g transform="translate(820,38)" fill="url(#rss-nb-hawa)">
            <path d="M0 158 V112 H36 V92 H68 V74 H104 V56 H138 V40 H172 V24 H206 V14 C222 0 250 0 266 14 V24 H300 V40 H334 V56 H368 V74 H404 V92 H436 V112 H472 V158 Z" />
            <path d="M18 112 V88 C24 76 38 76 44 88 V112 Z" />
            <path d="M428 112 V88 C434 76 448 76 454 88 V112 Z" />
            <circle cx="236" cy="4" r="4.5" />
            <g fill="#4D1111" opacity="0.62">
              <rect x="190" y="28" width="12" height="18" rx="6" />
              <rect x="218" y="24" width="14" height="22" rx="7" />
              <rect x="242" y="24" width="14" height="22" rx="7" />
              <rect x="272" y="28" width="12" height="18" rx="6" />
              <rect x="130" y="60" width="12" height="18" rx="6" />
              <rect x="158" y="56" width="13" height="20" rx="6.5" />
              <rect x="188" y="54" width="14" height="22" rx="7" />
              <rect x="218" y="52" width="14" height="24" rx="7" />
              <rect x="244" y="52" width="14" height="24" rx="7" />
              <rect x="274" y="54" width="14" height="22" rx="7" />
              <rect x="304" y="56" width="13" height="20" rx="6.5" />
              <rect x="332" y="60" width="12" height="18" rx="6" />
              <rect x="66" y="96" width="12" height="18" rx="6" />
              <rect x="94" y="92" width="13" height="20" rx="6.5" />
              <rect x="126" y="90" width="14" height="22" rx="7" />
              <rect x="158" y="88" width="14" height="22" rx="7" />
              <rect x="188" y="86" width="14" height="24" rx="7" />
              <rect x="218" y="86" width="14" height="24" rx="7" />
              <rect x="244" y="86" width="14" height="24" rx="7" />
              <rect x="274" y="86" width="14" height="24" rx="7" />
              <rect x="304" y="88" width="14" height="22" rx="7" />
              <rect x="334" y="90" width="14" height="22" rx="7" />
              <rect x="366" y="92" width="13" height="20" rx="6.5" />
              <rect x="394" y="96" width="12" height="18" rx="6" />
              <rect x="22" y="124" width="12" height="18" rx="6" />
              <rect x="52" y="122" width="13" height="19" rx="6.5" />
              <rect x="82" y="120" width="13" height="20" rx="6.5" />
              <rect x="114" y="120" width="14" height="22" rx="7" />
              <rect x="148" y="118" width="14" height="22" rx="7" />
              <rect x="184" y="118" width="14" height="22" rx="7" />
              <rect x="218" y="118" width="14" height="22" rx="7" />
              <rect x="246" y="118" width="14" height="22" rx="7" />
              <rect x="278" y="118" width="14" height="22" rx="7" />
              <rect x="312" y="118" width="14" height="22" rx="7" />
              <rect x="346" y="120" width="14" height="22" rx="7" />
              <rect x="378" y="120" width="13" height="20" rx="6.5" />
              <rect x="408" y="122" width="13" height="19" rx="6.5" />
              <rect x="438" y="124" width="12" height="18" rx="6" />
            </g>
          </g>

          {/* Big luminous cream "Rajasthan" wordmark */}
          <text
            x="686"
            y="292"
            fontFamily="'Playfair Display', 'Cinzel', Georgia, serif"
            fontSize="162"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="-2"
            fill="#FFF8EB"
          >
            Rajasthan
          </text>
          <path
            d="M1470 288 C1508 286 1538 268 1558 242 C1540 284 1506 306 1460 308 Z"
            fill="#F6D365"
          />
          <path
            d="M694 316 Q1090 338 1510 302 Q1092 320 694 306 Z"
            fill="url(#rss-nb-gold-h)"
          />

          {/* Transparent double-gold-bordered pill for "Safar Services" */}
          <g transform="translate(768,340)">
            <rect
              x="0"
              y="0"
              width="642"
              height="78"
              rx="39"
              fill="rgba(77,17,17,0.52)"
              stroke="url(#rss-nb-gold-h)"
              strokeWidth="4.5"
            />
            <rect
              x="8"
              y="8"
              width="626"
              height="62"
              rx="31"
              fill="none"
              stroke="url(#rss-nb-gold)"
              strokeWidth="1.6"
            />
            <rect x="36" y="29" width="54" height="2.8" rx="1.4" fill="url(#rss-nb-gold)" />
            <rect x="48" y="38" width="48" height="2.8" rx="1.4" fill="url(#rss-nb-gold)" />
            <rect x="36" y="47" width="54" height="2.8" rx="1.4" fill="url(#rss-nb-gold)" />
            <rect x="552" y="29" width="54" height="2.8" rx="1.4" fill="url(#rss-nb-gold)" />
            <rect x="546" y="38" width="48" height="2.8" rx="1.4" fill="url(#rss-nb-gold)" />
            <rect x="552" y="47" width="54" height="2.8" rx="1.4" fill="url(#rss-nb-gold)" />
            <text
              x="321"
              y="53"
              textAnchor="middle"
              fontFamily="'Playfair Display', Georgia, serif"
              fontSize="45"
              fontWeight="700"
              letterSpacing="1.8"
              fill="#FFE89E"
            >
              Safar Services
            </text>
          </g>
        </svg>
      </span>
    );
  }

  const fullSvg = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1600 520"
      className={`block w-auto shrink-0 ${heightClass || 'h-[36px] sm:h-[50px]'}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={siteConfig.brandName}
    >
      <defs>
        <linearGradient id={`rss-gold-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F6D365" />
          <stop offset="50%" stopColor="#C9A227" />
          <stop offset="100%" stopColor="#8A6A12" />
        </linearGradient>
        <linearGradient id={`rss-gold-h-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8A6A12" />
          <stop offset="30%" stopColor="#F6D365" />
          <stop offset="60%" stopColor="#C9A227" />
          <stop offset="100%" stopColor="#F6D365" />
        </linearGradient>
        <linearGradient id={`rss-crimson-${variant}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D11922" />
          <stop offset="52%" stopColor="#B3121B" />
          <stop offset="100%" stopColor="#7A0A0F" />
        </linearGradient>
        <linearGradient id={`rss-maroon-fade-${variant}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7A0A0F" stopOpacity="0.92" />
          <stop offset="72%" stopColor="#7A0A0F" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#7A0A0F" stopOpacity="0.14" />
        </linearGradient>
        <linearGradient id={`rss-swoosh-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7A0A0F" />
          <stop offset="48%" stopColor="#C9A227" />
          <stop offset="100%" stopColor="#F6D365" />
        </linearGradient>
        <linearGradient id={`rss-fort-fade-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C99A3B" stopOpacity="0.7" />
          <stop offset="55%" stopColor="#B5832A" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`rss-wave-edge-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#F6D365" />
          <stop offset="75%" stopColor="#C9A227" />
          <stop offset="100%" stopColor="#F6D365" />
        </linearGradient>
        <clipPath id={`rss-clip-${variant}`}>
          <rect x="0" y="0" width="1600" height="520" rx="28" />
        </clipPath>
      </defs>

      <g clipPath={`url(#rss-clip-${variant})`}>
        <rect width="1600" height="520" fill="#FFFFFF" />

        {/* Ghost palace silhouette behind pill */}
        <g opacity="0.11" fill="#7A0A0F" transform="translate(1285,180)">
          <path d="M0 240 V140 H28 V110 H52 V140 H78 V95 L98 65 L118 95 V140 H148 V112 H172 V140 H198 V85 C208 62 232 62 242 85 V140 H272 V110 H298 V240 Z" />
          <circle cx="98" cy="54" r="6" />
          <circle cx="220" cy="52" r="7" />
          <rect x="26" y="160" width="16" height="28" rx="8" fill="#FFFFFF" />
          <rect x="86" y="156" width="24" height="36" rx="12" fill="#FFFFFF" />
          <rect x="150" y="160" width="16" height="28" rx="8" fill="#FFFFFF" />
          <rect x="208" y="156" width="24" height="36" rx="12" fill="#FFFFFF" />
        </g>

        {/* Golden-sandstone fort silhouette */}
        <g transform="translate(225,84)" fill={`url(#rss-fort-fade-${variant})`}>
          <path d="M0 235 V125 H22 V108 H38 V125 H56 V108 H72 V125 H94 V86 C108 64 134 64 148 86 V125 H172 V100 H188 V125 H208 V72 C222 48 250 48 264 72 V125 H286 V108 H306 V125 H332 V102 C344 82 368 82 380 102 V235 Z" />
          <circle cx="121" cy="59" r="5" />
          <circle cx="236" cy="44" r="6" />
          <circle cx="356" cy="76" r="4.5" />
          <rect x="114" y="106" width="14" height="22" rx="7" fill="#FFFFFF" opacity="0.7" />
          <rect x="228" y="96" width="16" height="26" rx="8" fill="#FFFFFF" opacity="0.7" />
          <rect x="15" y="150" width="12" height="18" rx="6" fill="#FFFFFF" opacity="0.55" />
          <rect x="52" y="150" width="12" height="18" rx="6" fill="#FFFFFF" opacity="0.55" />
          <rect x="166" y="150" width="12" height="18" rx="6" fill="#FFFFFF" opacity="0.55" />
        </g>

        {/* Red left curved arc */}
        <path
          d="M58 295 C44 195 110 106 235 92 C142 128 92 204 102 292 Z"
          fill={`url(#rss-crimson-${variant})`}
          opacity="0.95"
        />

        {/* Golden 5-point crown */}
        <g transform="translate(88,68) rotate(-13)">
          <path
            d="M16 112 L6 38 L52 72 L86 18 L120 72 L166 38 L156 112 Q86 128 16 112 Z"
            fill={`url(#rss-gold-${variant})`}
            stroke="#8A6A12"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M22 103 Q86 117 150 103 L148 112 Q86 126 24 112 Z"
            fill="#F6D365"
            opacity="0.85"
          />
          <circle cx="6" cy="34" r="9.5" fill={`url(#rss-gold-${variant})`} stroke="#8A6A12" strokeWidth="2" />
          <circle cx="48" cy="64" r="6" fill="#F6D365" stroke="#8A6A12" strokeWidth="1.5" />
          <circle cx="86" cy="14" r="11" fill={`url(#rss-gold-${variant})`} stroke="#8A6A12" strokeWidth="2" />
          <circle cx="124" cy="64" r="6" fill="#F6D365" stroke="#8A6A12" strokeWidth="1.5" />
          <circle cx="166" cy="34" r="9.5" fill={`url(#rss-gold-${variant})`} stroke="#8A6A12" strokeWidth="2" />
          <circle cx="86" cy="88" r="7" fill="#B3121B" stroke="#F6D365" strokeWidth="2" />
          <circle cx="52" cy="92" r="4.5" fill="#7A0A0F" stroke="#F6D365" strokeWidth="1.5" />
          <circle cx="120" cy="92" r="4.5" fill="#7A0A0F" stroke="#F6D365" strokeWidth="1.5" />
        </g>

        {/* Bold Italic RSS */}
        <g transform="translate(88,330)">
          <text
            x="0"
            y="0"
            fontFamily="Montserrat, Poppins, Arial Black, sans-serif"
            fontSize="192"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="-6"
            transform="skewX(-8)"
            fill={`url(#rss-crimson-${variant})`}
            stroke="#FFFFFF"
            strokeWidth="11"
            paintOrder="stroke fill"
          >
            RSS
          </text>
          <text
            x="0"
            y="0"
            fontFamily="Montserrat, Poppins, Arial Black, sans-serif"
            fontSize="192"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="-6"
            transform="skewX(-8)"
            fill={`url(#rss-crimson-${variant})`}
          >
            RSS
          </text>
        </g>

        {/* Swoosh underneath RSS */}
        <path
          d="M52 362 C175 414 358 398 585 338 C400 374 204 378 72 336 Z"
          fill={`url(#rss-swoosh-${variant})`}
        />
        <path
          d="M78 378 C210 426 396 408 602 350 C414 392 226 400 94 364 Z"
          fill="#7A0A0F"
          opacity="0.88"
        />

        {/* Camel & Rider silhouette walking right */}
        <g transform="translate(478,204) scale(0.9)" fill="#3A070A">
          <path d="M46 112 L42 155 L36 164 H45 L50 155 L55 112 Z" />
          <path d="M68 112 L74 155 L82 162 H71 L64 152 L60 112 Z" />
          <path d="M106 108 L104 152 L98 160 H107 L113 150 L115 106 Z" />
          <path d="M122 104 L132 146 L140 152 H130 L121 142 L114 104 Z" />
          <path d="M22 102 C20 92 26 84 36 82 L44 82 C48 64 60 52 74 52 C88 52 96 64 102 74 C118 74 134 72 142 60 C148 48 152 38 160 35 L174 36 C178 38 179 44 174 47 L161 50 C158 64 150 82 134 98 C122 110 100 116 74 116 C50 116 30 112 22 102 Z" />
          <path d="M24 94 C15 98 12 110 14 122 C16 114 20 106 26 102 Z" />
          <path d="M62 56 L66 36 C68 30 78 30 80 36 L82 54 Z" />
          <circle cx="74" cy="24" r="8" />
          <path d="M65 21 C65 12 83 10 86 20 C82 22 69 23 65 21 Z" fill="#B3121B" />
          <path d="M80 38 Q120 48 160 44" stroke="#3A070A" strokeWidth="2" fill="none" />
          <path d="M56 64 Q76 58 96 66 L94 84 Q74 80 54 84 Z" fill="#C9A227" />
        </g>

        {/* Vertical gold separator */}
        <rect x="650.2" y="78" width="3.6" height="334" rx="1.8" fill={`url(#rss-gold-${variant})`} />
        <circle cx="652" cy="74" r="5" fill={`url(#rss-gold-${variant})`} />
        <circle cx="652" cy="416" r="5" fill={`url(#rss-gold-${variant})`} />

        {/* Hawa Mahal Maroon Line-Art Silhouette */}
        <g transform="translate(820,42)" fill={`url(#rss-maroon-fade-${variant})`}>
          <path d="M0 158 V112 H36 V92 H68 V74 H104 V56 H138 V40 H172 V24 H206 V14 C222 0 250 0 266 14 V24 H300 V40 H334 V56 H368 V74 H404 V92 H436 V112 H472 V158 Z" />
          <path d="M18 112 V88 C24 76 38 76 44 88 V112 Z" />
          <path d="M428 112 V88 C434 76 448 76 454 88 V112 Z" />
          <circle cx="236" cy="4" r="4.5" />
          <g fill="#FFFFFF" opacity="0.88">
            <rect x="190" y="28" width="12" height="18" rx="6" />
            <rect x="218" y="24" width="14" height="22" rx="7" />
            <rect x="242" y="24" width="14" height="22" rx="7" />
            <rect x="272" y="28" width="12" height="18" rx="6" />
            <rect x="130" y="60" width="12" height="18" rx="6" />
            <rect x="158" y="56" width="13" height="20" rx="6.5" />
            <rect x="188" y="54" width="14" height="22" rx="7" />
            <rect x="218" y="52" width="14" height="24" rx="7" />
            <rect x="244" y="52" width="14" height="24" rx="7" />
            <rect x="274" y="54" width="14" height="22" rx="7" />
            <rect x="304" y="56" width="13" height="20" rx="6.5" />
            <rect x="332" y="60" width="12" height="18" rx="6" />
            <rect x="66" y="96" width="12" height="18" rx="6" />
            <rect x="94" y="92" width="13" height="20" rx="6.5" />
            <rect x="126" y="90" width="14" height="22" rx="7" />
            <rect x="158" y="88" width="14" height="22" rx="7" />
            <rect x="188" y="86" width="14" height="24" rx="7" />
            <rect x="218" y="86" width="14" height="24" rx="7" />
            <rect x="244" y="86" width="14" height="24" rx="7" />
            <rect x="274" y="86" width="14" height="24" rx="7" />
            <rect x="304" y="88" width="14" height="22" rx="7" />
            <rect x="334" y="90" width="14" height="22" rx="7" />
            <rect x="366" y="92" width="13" height="20" rx="6.5" />
            <rect x="394" y="96" width="12" height="18" rx="6" />
            <rect x="22" y="124" width="12" height="18" rx="6" />
            <rect x="52" y="122" width="13" height="19" rx="6.5" />
            <rect x="82" y="120" width="13" height="20" rx="6.5" />
            <rect x="114" y="120" width="14" height="22" rx="7" />
            <rect x="148" y="118" width="14" height="22" rx="7" />
            <rect x="184" y="118" width="14" height="22" rx="7" />
            <rect x="218" y="118" width="14" height="22" rx="7" />
            <rect x="246" y="118" width="14" height="22" rx="7" />
            <rect x="278" y="118" width="14" height="22" rx="7" />
            <rect x="312" y="118" width="14" height="22" rx="7" />
            <rect x="346" y="120" width="14" height="22" rx="7" />
            <rect x="378" y="120" width="13" height="20" rx="6.5" />
            <rect x="408" y="122" width="13" height="19" rx="6.5" />
            <rect x="438" y="124" width="12" height="18" rx="6" />
          </g>
        </g>

        {/* Big "Rajasthan" wordmark */}
        <text
          x="686"
          y="292"
          fontFamily="'Playfair Display', 'Cinzel', Georgia, serif"
          fontSize="160"
          fontWeight="900"
          fontStyle="italic"
          letterSpacing="-2"
          fill="#7A0A0F"
        >
          Rajasthan
        </text>
        <path
          d="M1470 288 C1508 286 1538 268 1558 242 C1540 284 1506 306 1460 308 Z"
          fill="#7A0A0F"
        />
        <path
          d="M694 316 Q1090 338 1510 302 Q1092 320 694 306 Z"
          fill="#7A0A0F"
          opacity="0.92"
        />

        {/* Double-gold-bordered pill "Safar Services" */}
        <g transform="translate(768,340)">
          <rect
            x="0"
            y="0"
            width="642"
            height="78"
            rx="39"
            fill="#FFFFFF"
            stroke={`url(#rss-gold-h-${variant})`}
            strokeWidth="4.5"
          />
          <rect
            x="8"
            y="8"
            width="626"
            height="62"
            rx="31"
            fill="none"
            stroke={`url(#rss-gold-${variant})`}
            strokeWidth="1.6"
          />
          <rect x="36" y="29" width="54" height="2.6" rx="1.3" fill={`url(#rss-gold-${variant})`} />
          <rect x="48" y="38" width="48" height="2.6" rx="1.3" fill={`url(#rss-gold-${variant})`} />
          <rect x="36" y="47" width="54" height="2.6" rx="1.3" fill={`url(#rss-gold-${variant})`} />
          <rect x="552" y="29" width="54" height="2.6" rx="1.3" fill={`url(#rss-gold-${variant})`} />
          <rect x="546" y="38" width="48" height="2.6" rx="1.3" fill={`url(#rss-gold-${variant})`} />
          <rect x="552" y="47" width="54" height="2.6" rx="1.3" fill={`url(#rss-gold-${variant})`} />
          <text
            x="321"
            y="52"
            textAnchor="middle"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="44"
            fontWeight="700"
            letterSpacing="1.5"
            fill="#0B1F4B"
          >
            Safar Services
          </text>
        </g>

        {/* Bottom gold-edged maroon wave ribbon */}
        <path
          d="M0 462 C310 426 620 492 980 456 C1220 432 1410 444 1600 472 V520 H0 Z"
          fill={`url(#rss-wave-edge-${variant})`}
        />
        <path
          d="M0 470 C310 435 620 500 980 464 C1220 440 1410 452 1600 480 V520 H0 Z"
          fill="#7A0A0F"
        />
      </g>
    </svg>
  );

  if (variant === 'light') {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-white px-2.5 py-1.5 shadow-md ${className}`}
      >
        {fullSvg}
      </span>
    );
  }

  return <span className={`inline-flex items-center ${className}`}>{fullSvg}</span>;
}
