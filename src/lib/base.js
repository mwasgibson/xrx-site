/** Vite base path without trailing slash ('' when site is at domain root). */
export const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

/** Prefix root-absolute paths for GitHub project Pages. */
export function withBase(path) {
  if (!path || typeof path !== 'string') return path;
  if (/^(https?:|data:|mailto:|tel:)/i.test(path)) return path;
  if (!path.startsWith('/')) return path;
  return `${BASE}${path}`;
}
