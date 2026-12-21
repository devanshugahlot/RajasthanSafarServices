import React from 'react';

/**
 * Custom Rajasthan Safar Services Brand Logo
 * Variants:
 * - "horizontal" (default): Full chhatri/jharokha icon + wordmark for header
 * - "light": Light gold & cream wordmark for dark maroon header/footer
 * - "icon": Compact square chhatri mark for favicon / small spaces
 */
export default function Logo({ variant = 'horizontal', className = '' }) {
  const isLight = variant === 'light';
  const primaryText = isLight ? '#FBF5EA' : '#4D1111';
  const subText = isLight ? '#E3C35A' : '#7A1E1E';
  const strokeColor = isLight ? '#E3C35A' : '#C9A227';
  const gradId = `rss-saffron-${variant}`;
  const domeId = `rss-dome-${variant}`;

  const iconSvg = (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={variant === 'icon' ? 'h-full w-full' : 'h-10 w-10 shrink-0 sm:h-11 sm:w-11'}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59342" />
          <stop offset="48%" stopColor="#E8751A" />
          <stop offset="100%" stopColor="#7A1E1E" />
        </linearGradient>
        <linearGradient id={domeId} x1="16" y1="14" x2="48" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E3C35A" />
          <stop offset="50%" stopColor="#E8751A" />
          <stop offset="100%" stopColor="#9B2C2C" />
        </linearGradient>
      </defs>
      {/* Royal Emblem Frame */}
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill={isLight ? 'rgba(251,245,234,0.08)' : '#4D1111'}
        stroke={strokeColor}
        strokeWidth="1.6"
      />
      {/* Chhatri Finial */}
      <circle cx="32" cy="11.5" r="2.2" fill="#E3C35A" />
      <path d="M32 13.5V16" stroke="#E3C35A" strokeWidth="1.6" strokeLinecap="round" />
      {/* Domed Pavilion Roof */}
      <path
        d="M16 29C16 21 23.5 18.2 32 15C40.5 18.2 48 21 48 29H16Z"
        fill={`url(#${domeId})`}
        stroke="#E3C35A"
        strokeWidth="1.2"
      />
      {/* Cornice */}
      <path d="M13 29.5H51" stroke="#E3C35A" strokeWidth="2" strokeLinecap="round" />
      {/* Side Pillars */}
      <path d="M18.5 30V50H45.5V30" stroke="#E3C35A" strokeWidth="1.6" />
      {/* Outer Jharokha Arch */}
      <path
        d="M22.5 50V39C22.5 35.2 26.8 33.4 32 30.8C37.2 33.4 41.5 35.2 41.5 39V50"
        fill={`url(#${gradId})`}
      />
      {/* Inner Cutout Arch */}
      <path
        d="M26.5 50V41C26.5 38.4 29.1 37 32 35C34.9 37 37.5 38.4 37.5 41V50"
        fill="#4D1111"
      />
      {/* Glowing Sun Dot */}
      <circle cx="32" cy="43.5" r="2.1" fill="#E3C35A" />
      {/* Plinth */}
      <path d="M13 50.5H51" stroke="#E3C35A" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );

  if (variant === 'icon') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {iconSvg}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {iconSvg}
      <div className="flex flex-col leading-none">
        <span
          className="font-serif text-[1.15rem] font-bold tracking-[0.06em] sm:text-[1.35rem]"
          style={{ color: primaryText }}
        >
          Rajasthan
        </span>
        <span
          className="mt-1 font-sans text-[0.58rem] font-semibold uppercase tracking-[0.28em] sm:text-[0.64rem]"
          style={{ color: subText }}
        >
          Safar Services
        </span>
      </div>
    </div>
  );
}
