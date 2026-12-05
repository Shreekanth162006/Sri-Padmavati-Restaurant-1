// Production domain used for canonical URLs and social sharing previews.
// Override with VITE_SITE_URL in .env if the site is deployed elsewhere.
const rawSiteUrl = import.meta.env.VITE_SITE_URL || 'https://sripadmavatirestaurant.com';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');
export const SITE_NAME = 'Sri Padmavati Restaurant';
export const SITE_DESCRIPTION =
  'Sri Padmavati Restaurant in Tiruvannamalai — 100% pure vegetarian South & North Indian dining, Girivalam specials, and easy online ordering.';
export const SITE_IMAGE = `${SITE_URL}/images/Logo/logo-transparent.png`;
