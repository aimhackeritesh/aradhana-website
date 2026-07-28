/**
 * Central site configuration.
 *
 * The production domain is read from NEXT_PUBLIC_SITE_URL so it can be set once
 * at deploy time (Vercel env var) without touching code. The fallback is used
 * for local dev and as a safe default until the final domain is confirmed.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://aradhanaastro.com'
).replace(/\/$/, '');
