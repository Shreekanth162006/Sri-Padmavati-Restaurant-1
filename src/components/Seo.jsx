import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { SITE_DESCRIPTION, SITE_IMAGE, SITE_NAME, SITE_URL } from '../data/site';

const ROUTE_SEO = {
  '/': {
    title: `${SITE_NAME} | Tradition on Every Plate`,
    description: SITE_DESCRIPTION,
    image: '/images/Menu/ghee-roast-dosa.webp',
  },
  '/menu': {
    title: `Pure Vegetarian Menu | ${SITE_NAME}`,
    description:
      'Explore the pure vegetarian menu at Sri Padmavati Restaurant in Tiruvannamalai — breakfast, dosas, thali meals, biryanis, snacks and drinks.',
    image: '/images/Menu/meal-thali.webp',
  },
  '/about': {
    title: `Our Story | ${SITE_NAME}`,
    description:
      'Learn about Sri Padmavati Restaurant in Tiruvannamalai — our sattvic cooking, family dining tradition and commitment to pure vegetarian food.',
    image: '/images/Temple/temple-gopuram.webp',
  },
  '/girivalam': {
    title: `Girivalam & Pournami Specials | ${SITE_NAME}`,
    description:
      'Pure sattvic dining and travel meal boxes for Girivalam and Pournami pilgrims in Tiruvannamalai, near Arunachaleswara Temple.',
    image: '/images/Temple/Golden%20Arunachala%20Temple%20Line%20Art.webp',
  },
  '/reviews': {
    title: `Guest Reviews | ${SITE_NAME}`,
    description:
      'Read what guests say about the pure vegetarian food, thali meals and warm hospitality at Sri Padmavati Restaurant in Tiruvannamalai.',
    image: '/images/Ambience/WhatsApp%20Image%202026-11-30%20at%2011.30.37%20AM.webp',
  },
  '/gallery': {
    title: `Photo Gallery | ${SITE_NAME}`,
    description:
      'View photos of the pure vegetarian dishes, dining ambience and temple surroundings at Sri Padmavati Restaurant in Tiruvannamalai.',
    image: '/images/Menu/Paneer_Tikka_5.webp',
  },
  '/contact': {
    title: `Contact & Directions | ${SITE_NAME}`,
    description:
      'Find Sri Padmavati Restaurant at Ground Floor, @SREYA PALACE, 21/16, 4th Street, Gandhinagar, Tiruvannamalai - 606601. Call or open directions.',
    image: '/images/Logo/logo-transparent.png',
  },
  '/order': {
    title: `Order Online | ${SITE_NAME}`,
    description:
      'Order fresh pure vegetarian food online from Sri Padmavati Restaurant in Tiruvannamalai for pickup or a devotee meal box.',
    image: '/images/Menu/veg-dum-biryani.webp',
  },
};

export default function Seo() {
  const { pathname } = useLocation();
  const cleanPath = pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}`;
  const page = ROUTE_SEO[cleanPath] || ROUTE_SEO['/'];
  const canonical = `${SITE_URL}${cleanPath}`;
  const imageUrl = page.image.startsWith('http') ? page.image : `${SITE_URL}${page.image}`;
  const isHome = cleanPath === '/';

  // Static fallbacks are for crawlers that cannot execute JavaScript. Once React
  // mounts, Helmet owns these tags, so remove the fallbacks to avoid duplicates.
  useEffect(() => {
    document.querySelectorAll('[data-static-seo]').forEach((tag) => tag.remove());
  }, []);

  return (
    <Helmet>
      <html lang="en" />
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content={isHome ? 'restaurant' : 'website'} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={imageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
}
