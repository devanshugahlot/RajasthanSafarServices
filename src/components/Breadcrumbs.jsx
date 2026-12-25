import React from 'react';
import { Link } from 'react-router-dom';
import { FaChevronRight } from 'react-icons/fa';

export default function Breadcrumbs({ items = [], dark = false, className = '' }) {
  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-[11px] font-medium tracking-wide sm:text-xs ${
          dark ? 'text-sandstone-warm/80' : 'text-sandstone-dark/70'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path || item.name} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <FaChevronRight
                  className={`h-2.5 w-2.5 shrink-0 ${dark ? 'text-gold-light/70' : 'text-gold-dark/70'}`}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={dark ? 'font-semibold text-gold-light' : 'font-semibold text-maroon'}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className={`transition ${
                    dark ? 'hover:text-gold-light' : 'hover:text-saffron-dark'
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
