/**
 * Converts a local /images/*.jpg path to its optimized WebP counterpart.
 * Non-matching paths are returned untouched.
 */
export function toWebp(src) {
  if (typeof src !== 'string') return src;
  if (/^\/images\/[^/]+\.jpg$/i.test(src)) {
    return src.replace(/\.jpg$/i, '.webp');
  }
  return src;
}
