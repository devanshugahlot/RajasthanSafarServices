import React from 'react';

/**
 * Ornamental Rajasthani mandala & diamond divider
 */
export function MandalaDivider({ dark = false, className = '' }) {
  const lineColor = dark ? 'rgba(227,195,90,0.45)' : 'rgba(122,30,30,0.32)';
  const accentColor = dark ? '#E3C35A' : '#E8751A';
  const innerColor = dark ? '#F59342' : '#7A1E1E';

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 sm:w-20" style={{ background: `linear-gradient(90deg, transparent, ${lineColor})` }} />
      <svg width="36" height="22" viewBox="0 0 36 22" fill="none">
        <path d="M18 1L23 11L18 21L13 11L18 1Z" stroke={accentColor} strokeWidth="1.4" fill="none" />
        <path d="M18 5.5L20.5 11L18 16.5L15.5 11L18 5.5Z" fill={innerColor} />
        <circle cx="6" cy="11" r="2.2" fill={accentColor} />
        <circle cx="30" cy="11" r="2.2" fill={accentColor} />
        <path d="M9.5 11H12.5M23.5 11H26.5" stroke={accentColor} strokeWidth="1.2" />
      </svg>
      <span className="h-px w-12 sm:w-20" style={{ background: `linear-gradient(90deg, ${lineColor}, transparent)` }} />
    </div>
  );
}

/**
 * Scalloped Mughal/Rajput border divider between sections
 */
export function JharokhaBottomBorder({ fill = '#FBF5EA', className = '' }) {
  return (
    <div className={`w-full overflow-hidden leading-none pointer-events-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 58"
        preserveAspectRatio="none"
        className="block h-8 w-full sm:h-11 lg:h-14"
      >
        <path
          d="M0 58V28C24 28 36 6 60 6C84 6 96 28 120 28C144 28 156 6 180 6C204 6 216 28 240 28C264 28 276 6 300 6C324 6 336 28 360 28C384 28 396 6 420 6C444 6 456 28 480 28C504 28 516 6 540 6C564 6 576 28 600 28C624 28 636 6 660 6C684 6 696 28 720 28C744 28 756 6 780 6C804 6 816 28 840 28C864 28 876 6 900 6C924 6 936 28 960 28C984 28 996 6 1020 6C1044 6 1056 28 1080 28C1104 28 1116 6 1140 6C1164 6 1176 28 1200 28C1224 28 1236 6 1260 6C1284 6 1296 28 1320 28C1344 28 1356 6 1380 6C1404 6 1416 28 1440 28V58H0Z"
          fill={fill}
        />
        <path
          d="M0 28C24 28 36 6 60 6C84 6 96 28 120 28C144 28 156 6 180 6C204 6 216 28 240 28C264 28 276 6 300 6C324 6 336 28 360 28C384 28 396 6 420 6C444 6 456 28 480 28C504 28 516 6 540 6C564 6 576 28 600 28C624 28 636 6 660 6C684 6 696 28 720 28C744 28 756 6 780 6C804 6 816 28 840 28C864 28 876 6 900 6C924 6 936 28 960 28C984 28 996 6 1020 6C1044 6 1056 28 1080 28C1104 28 1116 6 1140 6C1164 6 1176 28 1200 28C1224 28 1236 6 1260 6C1284 6 1296 28 1320 28C1344 28 1356 6 1380 6C1404 6 1416 28 1440 28"
          stroke="#C9A227"
          strokeWidth="2"
          fill="none"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}

/**
 * Floating decorative brass lantern SVG
 */
export function BrassLantern({ className = '' }) {
  return (
    <svg
      viewBox="0 0 36 72"
      fill="none"
      className={`animate-lantern pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <line x1="18" y1="0" x2="18" y2="16" stroke="#E3C35A" strokeWidth="1.5" />
      <circle cx="18" cy="18" r="2.5" stroke="#E3C35A" strokeWidth="1.4" />
      <path d="M11 26C11 22 14.5 20 18 19.5C21.5 20 25 22 25 26H11Z" fill="#C9A227" />
      <path
        d="M12 26L10 46H26L24 26H12Z"
        fill="rgba(245,147,66,0.28)"
        stroke="#E3C35A"
        strokeWidth="1.4"
      />
      <ellipse cx="18" cy="37" rx="3.5" ry="6" fill="#FFD166" opacity="0.85" />
      <path d="M8 46H28L22 54H14L8 46Z" fill="#C9A227" />
      <circle cx="18" cy="58" r="2.5" fill="#E8751A" />
      <path d="M18 60.5V67" stroke="#E3C35A" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Subtle corner paisley motif
 */
export function PaisleyCorner({ className = '' }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M12 12C48 12 72 30 78 60C82 78 66 88 52 78C38 68 42 46 28 38C18 32 12 22 12 12Z"
        stroke="#C9A227"
        strokeWidth="1.5"
        opacity="0.35"
      />
      <path
        d="M24 24C48 24 62 36 66 56C68 66 58 72 50 66C42 60 44 46 34 40C28 36 24 30 24 24Z"
        stroke="#E8751A"
        strokeWidth="1.2"
        opacity="0.28"
      />
      <circle cx="52" cy="56" r="4" fill="#C9A227" opacity="0.35" />
      <circle cx="12" cy="12" r="3" fill="#E8751A" opacity="0.4" />
    </svg>
  );
}

/**
 * Reusable section heading with Rajasthani eyebrow & mandala divider
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = 'center',
  className = '',
}) {
  const alignClass =
    align === 'left'
      ? 'text-left items-start'
      : align === 'right'
        ? 'text-right items-end'
        : 'text-center items-center';

  return (
    <div className={`flex flex-col ${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className={`mb-2.5 inline-flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.28em] sm:text-xs ${
            dark ? 'text-gold-light' : 'text-saffron-dark'
          }`}
        >
          <span className="h-1.5 w-1.5 rotate-45 bg-current" aria-hidden="true" />
          {eyebrow}
          <span className="h-1.5 w-1.5 rotate-45 bg-current" aria-hidden="true" />
        </span>
      )}
      <h2
        className={`font-serif text-3xl font-bold leading-tight tracking-wide sm:text-4xl lg:text-[2.75rem] ${
          dark ? 'text-sandstone' : 'text-maroon-deep'
        }`}
      >
        {title}
      </h2>
      {align === 'center' && <MandalaDivider dark={dark} className="my-4" />}
      {subtitle && (
        <p
          className={`max-w-2xl text-sm leading-relaxed sm:text-base ${
            align !== 'center' ? 'mt-3' : ''
          } ${dark ? 'text-sandstone-warm/85' : 'text-sandstone-dark/80'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
