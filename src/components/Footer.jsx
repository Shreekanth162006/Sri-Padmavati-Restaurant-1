import React from 'react';
import { Phone, Clock } from 'lucide-react';
import { BrandLogo } from './Navbar';
import { SreyaPalaceLogo } from './SreyaPalaceShowcase';
import { SREYA_PALACE } from '../data/sreyaPalace';
import { GOOGLE_MAPS_URL } from '../data/location';

// Brand icons are not part of lucide-react, so keep small inline SVGs here.
function InstagramIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29.3 29.3 0 0 0 1 12a29.3 29.3 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29.3 29.3 0 0 0 23 12a29.3 29.3 0 0 0-.46-5.58Z" />
      <path d="M9.75 15.02 15.5 12l-5.75-3.02v6.04Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/_sri_padmavati_restaurant_/', Icon: InstagramIcon },
  { label: 'YouTube', href: 'https://www.youtube.com/@SriPadmavatiRestaurant', Icon: YoutubeIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sri-padmavati-restaurant/', Icon: LinkedinIcon },
];

export default function Footer() {
  return (
    <div id="contact">
      <section className="contact-section">
        <div>
          <BrandLogo light />
          <p className="contact-tagline">Serving Taste, Tradition &amp; Trust</p>
        </div>

        <div className="contact-detail contact-visit">
          <span>
            <small>VISIT US</small>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#c69b52] transition-colors inline-block"
              aria-label="Open Sri Padmavati Restaurant location in Google Maps"
            >
              Ground Floor, 21/16, 4th Street, Gandhinagar, Tiruvannamalai - 606601
            </a>
            <a
              href={SREYA_PALACE.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Sreya Palace website"
              className="inline-block mt-3"
            >
              <SreyaPalaceLogo className="h-10 w-auto" onDark />
            </a>
          </span>
          <div className="spr-social-links">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
              >
                <Icon size={15} />
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="contact-detail">
          <Phone size={18} className="shrink-0 mt-0.5 text-[#c69b52]" />
          <span>
            <small>BOOK ORDERS</small>
            <a href="tel:+917550255256" className="hover:text-[#c69b52] transition-colors block">
              +91 7550 255 256
            </a>
            <a href="tel:+917200088007" className="text-[11px] text-[#f0d9d9] hover:text-[#c69b52] transition-colors block mt-1.5">
              Rooms &amp; Hall: 72 000 88 007
            </a>
          </span>
        </div>

        <div className="contact-detail">
          <Clock size={18} className="shrink-0 mt-0.5 text-[#c69b52]" />
          <span>
            <small>TIMINGS</small>
            7:30 AM – 10:30 AM · 12 PM – 3 PM · 6 PM – 10 PM
          </span>
        </div>
      </section>

      <footer className="spr-footer">
        <span>
          © Copyrights Sri Padmavati Restaurant Developed by{' '}
          <a
            href="https://poriyalan.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#f7eaea] hover:text-white underline decoration-[#c69b52]/60 underline-offset-2 transition-colors"
          >
            Poriyalan infinite solutions
          </a>
          .
        </span>
      </footer>
    </div>
  );
}
