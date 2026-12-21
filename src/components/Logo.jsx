import React from 'react';
import { siteConfig } from '../data/siteConfig';

/**
 * Devanagari "र"-inspired stylized capital "R" vector path —
 * sharp sweeping left top bar, smooth rounded bowl, sharp inner point,
 * and bold sweeping diagonal tail (pure SVG path, crisp at any resolution).
 */
const DEVANAGARI_R_PATH =
  'M2 14 C28 6 78 6 114 12 C152 18 172 44 168 78 C164 110 138 128 96 132 L144 182 C158 194 170 200 180 202 C164 212 136 210 112 194 L46 128 C34 116 28 110 28 106 C30 100 42 98 76 98 C114 98 134 86 134 66 C134 46 114 34 78 34 C46 34 26 36 16 26 C8 20 4 16 2 14 Z';

/**
 * Rajasthan Safar Services Brand Logo
 * Variants:
 * - "dark": For dark maroon / transparent hero headers & dark footer (NO white card)
 * - "light": For white / light backgrounds & OG/print exports
 * - "icon": Compact square modern R + original royal pagdi crest for favicons
 *
 * Legacy aliases ("navbar" -> "dark", "full" -> "light") kept for compatibility.
 * Set `siteConfig.useCustomLogo = true` and drop `public/images/logo-custom.png`
 * to override the SVG logo with a raster image.
 */
export default function Logo({ variant = 'dark', className = '', heightClass = '' }) {
  const normalized =
    variant === 'navbar'
      ? 'dark'
      : variant === 'full'
        ? 'light'
        : variant;

  if (siteConfig.useCustomLogo) {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <img
          src="/images/logo-custom.png"
          alt={siteConfig.brandName}
          className={heightClass || 'h-[52px] w-auto object-contain sm:h-[68px]'}
        />
      </span>
    );
  }

  if (normalized === 'icon') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        className={className || 'h-10 w-10'}
        role="img"
        aria-label={`${siteConfig.brandName} Icon`}
      >
        <defs>
          <linearGradient id="rss-ic-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FBF3E0" />
          </linearGradient>
          <linearGradient id="rss-ic-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F6D365" />
            <stop offset="50%" stopColor="#C9A227" />
            <stop offset="100%" stopColor="#8A6A12" />
          </linearGradient>
          <linearGradient id="rss-ic-gold-h" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F6B400" />
            <stop offset="55%" stopColor="#FFD36B" />
            <stop offset="100%" stopColor="#E8A000" />
          </linearGradient>
          <linearGradient id="rss-ic-maroon" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B3121B" />
            <stop offset="100%" stopColor="#7A0A0F" />
          </linearGradient>
        </defs>
        <rect width="256" height="256" rx="48" fill="url(#rss-ic-bg)" />
        <rect x="7" y="7" width="242" height="242" rx="42" fill="none" stroke="url(#rss-ic-gold)" strokeWidth="4.5" />
        <rect x="14" y="14" width="228" height="228" rx="36" fill="none" stroke="url(#rss-ic-gold)" strokeWidth="1.5" opacity="0.7" />
        <path
          d={DEVANAGARI_R_PATH}
          transform="translate(52, 82) scale(0.84)"
          fill="url(#rss-ic-maroon)"
          stroke="url(#rss-ic-gold)"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <g transform="translate(68, 12) rotate(-6 64 42) scale(0.86)">
          <path d="M16 90 L6 30 L42 56 L68 12 L94 56 L130 30 L120 90 Q68 102 16 90 Z" fill="url(#rss-ic-gold)" stroke="#8A6A12" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M21 82 Q68 92 115 82 L113 90 Q68 100 23 90 Z" fill="#FFF2C2" opacity="0.72" />
          <circle cx="6" cy="26" r="8" fill="url(#rss-ic-gold)" stroke="#8A6A12" strokeWidth="1.8" />
          <circle cx="42" cy="50" r="5" fill="#F6D365" stroke="#8A6A12" strokeWidth="1.4" />
          <circle cx="68" cy="8" r="9" fill="url(#rss-ic-gold)" stroke="#8A6A12" strokeWidth="1.8" />
          <circle cx="94" cy="50" r="5" fill="#F6D365" stroke="#8A6A12" strokeWidth="1.4" />
          <circle cx="130" cy="26" r="8" fill="url(#rss-ic-gold)" stroke="#8A6A12" strokeWidth="1.8" />
          <circle cx="68" cy="70" r="6" fill="#B3121B" stroke="#F6D365" strokeWidth="1.6" />
        </g>
      </svg>
    );
  }

  const isDark = normalized === 'dark';
  const id = `rss-${normalized}`;
  const dropShadowClass = isDark ? 'drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]' : '';

  return (
    <span className={`inline-flex items-center ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="-64 0 1804 492"
        className={`block w-auto shrink-0 ${dropShadowClass} ${
          heightClass || 'h-[52px] sm:h-[62px] lg:h-[68px]'
        }`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={siteConfig.brandName}
      >
        <defs>
          <linearGradient id={`${id}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F6D365" />
            <stop offset="50%" stopColor="#C9A227" />
            <stop offset="100%" stopColor="#8A6A12" />
          </linearGradient>
          <linearGradient id={`${id}-gold-h`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8A6A12" />
            <stop offset="28%" stopColor="#F6D365" />
            <stop offset="62%" stopColor="#C9A227" />
            <stop offset="100%" stopColor="#F6D365" />
          </linearGradient>
          <linearGradient id={`${id}-pagdi-gold`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F6B400" />
            <stop offset="55%" stopColor="#FFE16A" />
            <stop offset="100%" stopColor="#E8A000" />
          </linearGradient>
          <linearGradient id={`${id}-pill-bg`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FBF3E0" />
          </linearGradient>
          <linearGradient id={`${id}-crimson`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isDark ? '#E6222B' : '#C9141E'} />
            <stop offset="55%" stopColor="#B3121B" />
            <stop offset="100%" stopColor="#7A0A0F" />
          </linearGradient>
          <linearGradient id={`${id}-word`} x1="0%" y1="0%" x2="0%" y2="100%">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="68%" stopColor="#FFF7E2" />
                <stop offset="100%" stopColor="#F6D365" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#B3121B" />
                <stop offset="100%" stopColor="#7A0A0F" />
              </>
            )}
          </linearGradient>
          <linearGradient id={`${id}-fort`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isDark ? '#F6D365' : '#C99A3B'} stopOpacity="0.85" />
            <stop offset="70%" stopColor="#C9A227" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#C9A227" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id={`${id}-hawa`} x1="0%" y1="0%" x2="0%" y2="100%">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="#FFF3D4" stopOpacity="0.82" />
                <stop offset="68%" stopColor="#E3C35A" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#E3C35A" stopOpacity="0.06" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#7A0A0F" stopOpacity="0.9" />
                <stop offset="68%" stopColor="#7A0A0F" stopOpacity="0.54" />
                <stop offset="100%" stopColor="#7A0A0F" stopOpacity="0.1" />
              </>
            )}
          </linearGradient>
          <filter id={`${id}-crown-glow`} x="-25%" y="-25%" width="150%" height="160%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#F6D365" floodOpacity={isDark ? '0.55' : '0.45'} />
          </filter>
          <filter id={`${id}-soft-shadow`} x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor={isDark ? '#000000' : '#4D1111'} floodOpacity={isDark ? '0.45' : '0.18'} />
          </filter>
        </defs>

        {/* ========== LEFT BADGE: RSS (0.86 SCALE, NO CROWN) ========== */}
        <g transform="translate(-52, 100) scale(0.86)">
          <g transform="translate(185, 22)" fill={`url(#${id}-fort)`}>
            <path d="M0 220 V120 H22 V102 H38 V120 H56 V102 H72 V120 H94 V80 C108 58 134 58 148 80 V120 H172 V94 H188 V120 H208 V66 C222 44 250 44 264 66 V120 H286 V102 H306 V120 H332 V96 C344 76 368 76 380 96 V220 Z" />
            <circle cx="121" cy="54" r="5" />
            <circle cx="236" cy="39" r="6" />
          </g>
          <path d="M36 250 C20 156 80 74 196 64 C112 96 66 164 76 248 Z" fill={`url(#${id}-crimson)`} />
          <g transform="translate(64, 266)">
            <text
              x="0"
              y="0"
              fontFamily="Montserrat, Poppins, Arial Black, sans-serif"
              fontSize="188"
              fontWeight="900"
              fontStyle="italic"
              letterSpacing="-6"
              transform="skewX(-8)"
              fill={`url(#${id}-crimson)`}
              stroke="#FFFFFF"
              strokeWidth={isDark ? '13' : '10'}
              paintOrder="stroke fill"
            >
              RSS
            </text>
          </g>
          <path d="M30 296 C150 348 330 332 542 276 C366 312 178 314 50 272 Z" fill={`url(#${id}-gold-h)`} />
          <path d="M54 314 C180 360 356 344 556 290 C380 328 202 336 70 298 Z" fill={isDark ? '#E8751A' : '#7A0A0F'} opacity="0.92" />
          <g transform="translate(432, 148) scale(0.9)" fill={isDark ? '#FFF8EB' : '#2C0507'} fillOpacity="1">
            <path d="M46 112 L42 155 L36 164 H45 L50 155 L55 112 Z" />
            <path d="M68 112 L74 155 L82 162 H71 L64 152 L60 112 Z" />
            <path d="M106 108 L104 152 L98 160 H107 L113 150 L115 106 Z" />
            <path d="M122 104 L132 146 L140 152 H130 L121 142 L114 104 Z" />
            <path d="M22 102 C20 92 26 84 36 82 L44 82 C48 64 60 52 74 52 C88 52 96 64 102 74 C118 74 134 72 142 60 C148 48 152 38 160 35 L174 36 C178 38 179 44 174 47 L161 50 C158 64 150 82 134 98 C122 110 100 116 74 116 C50 116 30 112 22 102 Z" />
            <path d="M24 94 C15 98 12 110 14 122 C16 114 20 106 26 102 Z" />
            <path d="M62 56 L66 36 C68 30 78 30 80 36 L82 54 Z" />
            <circle cx="74" cy="24" r="8" />
            <path d="M65 21 C65 12 83 10 86 20 C82 22 69 23 65 21 Z" fill="#E6222B" />
            <path d="M80 38 Q120 48 160 44" stroke={isDark ? '#FFF8EB' : '#2C0507'} strokeWidth="2.2" fill="none" />
            <path d="M56 64 Q76 58 96 66 L94 84 Q74 80 54 84 Z" fill={isDark ? '#E8751A' : '#C9A227'} />
          </g>
        </g>

        {/* Vertical gold separator */}
        <g className="hidden xs:inline">
          <rect x="466" y="84" width="3.8" height="338" rx="1.9" fill={`url(#${id}-gold)`} />
          <circle cx="467.9" cy="79" r="5" fill={`url(#${id}-gold)`} />
          <circle cx="467.9" cy="427" r="5" fill={`url(#${id}-gold)`} />
        </g>

        {/* Hawa Mahal Silhouette centered above wordmark */}
        <g className="hidden xs:inline" transform="translate(894, 10)" fill={`url(#${id}-hawa)`}>
          <path d="M0 156 V112 H36 V92 H68 V74 H104 V56 H138 V40 H172 V24 H206 V14 C222 0 250 0 266 14 V24 H300 V40 H334 V56 H368 V74 H404 V92 H436 V112 H472 V156 Z" />
          <path d="M18 112 V88 C24 76 38 76 44 88 V112 Z" />
          <path d="M428 112 V88 C434 76 448 76 454 88 V112 Z" />
          <circle cx="236" cy="4" r="4.5" />
          <g fill={isDark ? '#4D1111' : '#FFFFFF'} opacity={isDark ? '0.62' : '0.88'}>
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

        {/* Wordmark "Rajasthan" — Devanagari र-style sweeping R + Golden Crown on R */}
        <g filter={`url(#${id}-soft-shadow)`}>
          <g transform="translate(534, 24) rotate(-6 68 50) scale(0.95)" filter={`url(#${id}-crown-glow)`}>
            <path d="M16 90 L6 30 L42 56 L68 12 L94 56 L130 30 L120 90 Q68 102 16 90 Z" fill={`url(#${id}-gold)`} stroke="#8A6A12" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M21 82 Q68 92 115 82 L113 90 Q68 100 23 90 Z" fill="#FFF2C2" opacity="0.72" />
            <circle cx="6" cy="26" r="8" fill={`url(#${id}-gold)`} stroke="#8A6A12" strokeWidth="1.8" />
            <circle cx="42" cy="50" r="5" fill="#F6D365" stroke="#8A6A12" strokeWidth="1.4" />
            <circle cx="68" cy="8" r="9" fill={`url(#${id}-gold)`} stroke="#8A6A12" strokeWidth="1.8" />
            <circle cx="94" cy="50" r="5" fill="#F6D365" stroke="#8A6A12" strokeWidth="1.4" />
            <circle cx="130" cy="26" r="8" fill={`url(#${id}-gold)`} stroke="#8A6A12" strokeWidth="1.8" />
            <circle cx="68" cy="70" r="6" fill="#B3121B" stroke="#F6D365" strokeWidth="1.6" />
            <circle cx="42" cy="74" r="3.8" fill="#7A0A0F" stroke="#F6D365" strokeWidth="1.2" />
            <circle cx="94" cy="74" r="3.8" fill="#7A0A0F" stroke="#F6D365" strokeWidth="1.2" />
          </g>
          <path
            d={DEVANAGARI_R_PATH}
            transform="translate(498, 108) scale(1.02)"
            fill={`url(#${id}-word)`}
            stroke={`url(#${id}-gold)`}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />

          {/* Bold clean modern geometric sans "ajasthan" */}
          <text
            x="690"
            y="300"
            fontFamily="Montserrat, Poppins, 'Segoe UI', Arial, sans-serif"
            fontSize="178"
            fontWeight="800"
            letterSpacing="-2"
            fill={`url(#${id}-word)`}
          >
            ajasthan
          </text>
        </g>

        {/* Underline swoosh with centered gold diamond */}
        <path d="M506 330 Q795 342 1058 330 Q795 326 506 324 Z" fill={`url(#${id}-gold-h)`} />
        <path d="M1124 330 Q1394 342 1668 326 Q1394 324 1124 326 Z" fill={`url(#${id}-gold-h)`} />
        <path d="M1091 314 L1106 329 L1091 344 L1076 329 Z" fill={`url(#${id}-gold)`} stroke={isDark ? '#4D1111' : '#FFFFFF'} strokeWidth="2" />
        <circle cx="1091" cy="329" r="3" fill={isDark ? '#4D1111' : '#7A0A0F'} />

        {/* Full-width double-gold-bordered white-to-cream pill "Safar Services" */}
        <g transform="translate(506, 362)">
          <rect x="0" y="0" width="1166" height="104" rx="52" fill={`url(#${id}-pill-bg)`} stroke={`url(#${id}-gold-h)`} strokeWidth="5.5" />
          <rect x="10" y="10" width="1146" height="84" rx="42" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2" />
          <rect x="46" y="40" width="66" height="3.2" rx="1.6" fill={`url(#${id}-gold)`} />
          <rect x="58" y="51" width="54" height="3.2" rx="1.6" fill={`url(#${id}-gold)`} />
          <rect x="46" y="62" width="66" height="3.2" rx="1.6" fill={`url(#${id}-gold)`} />
          <rect x="1054" y="40" width="66" height="3.2" rx="1.6" fill={`url(#${id}-gold)`} />
          <rect x="1054" y="51" width="54" height="3.2" rx="1.6" fill={`url(#${id}-gold)`} />
          <rect x="1054" y="62" width="66" height="3.2" rx="1.6" fill={`url(#${id}-gold)`} />
          <text
            x="583"
            y="77"
            textAnchor="middle"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="78"
            fontWeight="700"
            letterSpacing="1.5"
            fill="#0B1F4B"
          >
            Safar Services
          </text>
        </g>
      </svg>
    </span>
  );
}
