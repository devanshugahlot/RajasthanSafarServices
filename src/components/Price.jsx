import React from 'react';
import { siteConfig } from '../data/siteConfig';

/**
 * Reusable Price display component.
 * Returns null whenever siteConfig.showPrices is false so prices
 * stay preserved in data files and can be restored with one flag.
 */
export default function Price({
  value,
  suffix = '',
  className = '',
  suffixClassName = '',
}) {
  if (!siteConfig.showPrices || value === undefined || value === null || value === '') {
    return null;
  }

  return (
    <>
      <span className={className}>{value}</span>
      {suffix ? <span className={suffixClassName}>{suffix}</span> : null}
    </>
  );
}
