import React from 'react';
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Clock,
  BedDouble,
  Sparkles,
  ExternalLink,
  Compass,
} from 'lucide-react';
import { SREYA_PALACE } from '../data/sreyaPalace';
import { MAP_DIRECTIONS_URL } from '../data/location';

/**
 * Official Sreya Palace logo lockup. Wraps in a crisp light pill when rendered
 * on dark surfaces so the navy and gold details stay legible.
 */
export function SreyaPalaceLogo({ className = 'h-12 w-auto', onDark = false }) {
  const img = (
    <img
      src={SREYA_PALACE.logo}
      alt={SREYA_PALACE.logoAlt}
      loading="lazy"
      decoding="async"
      className={`${className} object-contain shrink-0 block`}
    />
  );

  if (!onDark) return img;

  return (
    <span className="inline-flex items-center justify-center rounded-xl bg-white/95 px-3 py-1.5 shadow-xs shrink-0">
      {img}
    </span>
  );
}

/**
 * Architectural showcase for Sreya Palace — highlighting that Sri Padmavati Restaurant
 * is located on the Ground Floor along with verified hotel stay details from sreyapalace.com.
 */
export default function SreyaPalaceShowcase({
  variant = 'section',
  containerClassName = 'spr-section',
}) {
  if (variant === 'compact') {
    return (
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#650709]/15 shadow-app-card">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          <div className="sm:col-span-5 relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#fbf8f1] via-[#f4ecda] to-[#eadcc0] border border-[#c69b52]/30 pt-4 px-3 pb-0 flex items-end justify-center min-h-[240px]">
            <img
              src={SREYA_PALACE.image}
              alt={SREYA_PALACE.imageAlt}
              loading="lazy"
              decoding="async"
              className="w-full max-h-60 object-contain object-bottom drop-shadow-md"
            />
            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#650709] text-white text-[10px] font-bold tracking-wide shadow-sm">
              <Building2 className="w-3 h-3 text-[#c69b52]" />
              Ground Floor Venue
            </span>
          </div>

          <div className="sm:col-span-7 space-y-3 text-xs">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#650709]/10">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a57c38] block">
                    Landmark &amp; Hotel Stay
                  </span>
                  <h4 className="font-royal text-lg font-bold text-[#151815] mt-0.5">
                    Ground Floor Venue
                    <span className="sr-only"> at Sreya Palace</span>
                  </h4>
                </div>
                <div className="rounded-xl bg-[#fbf8f1] border border-[#c69b52]/35 px-3 py-1.5 shrink-0">
                  <SreyaPalaceLogo className="h-12 w-auto" />
                </div>
              </div>
              <p className="text-[#686a63] leading-relaxed">
                Look for the neoclassical Sreya Palace facade on 4th Street, Gandhinagar — our pure vegetarian dining hall welcomes you right on the Ground Floor.
              </p>
            </div>

            <div className="space-y-1.5 text-[#5c5f58]">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#650709] shrink-0 mt-0.5" />
                <span>{SREYA_PALACE.landmarks.join(' · ')}</span>
              </p>
              <p className="flex items-start gap-2">
                <BedDouble className="w-3.5 h-3.5 text-[#650709] shrink-0 mt-0.5" />
                <span>Rooms, Hill-View &amp; Family Suites, 6-Bed Group Rooms &amp; Party Hall upstairs</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-[#650709] shrink-0 mt-0.5" />
                <span>{SREYA_PALACE.checkInOut}</span>
              </p>
              <p className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-[#650709] shrink-0 mt-0.5" />
                <a href={`mailto:${SREYA_PALACE.email}`} className="hover:text-[#650709] font-medium">
                  {SREYA_PALACE.email}
                </a>
              </p>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <a
                href={SREYA_PALACE.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#650709] hover:bg-[#3d0406] text-white font-semibold text-xs transition-colors"
              >
                <span>Visit {SREYA_PALACE.websiteLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={`tel:${SREYA_PALACE.phoneTel}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#650709]/25 text-[#650709] hover:bg-[#fbf3f3] font-semibold text-xs transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Rooms &amp; Hall: {SREYA_PALACE.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      className={containerClassName}
      aria-labelledby="sreya-palace-heading"
      data-testid="sreya-palace-section"
    >
      <div className="rounded-3xl bg-white border border-[#650709]/12 shadow-royal overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Building Facade Visual */}
          <div className="lg:col-span-5 relative bg-gradient-to-b from-[#fbf8f1] via-[#f4ecda] to-[#eadcc0] px-6 pt-8 pb-4 flex flex-col items-center justify-end border-b lg:border-b-0 lg:border-r border-[#c69b52]/25">
            <div className="w-full flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#c69b52]/40 text-[#650709] text-[10px] font-bold uppercase tracking-wider shadow-xs">
                <Building2 className="w-3.5 h-3.5 text-[#c69b52]" />
                Boutique Hotel Venue
              </span>
              <span className="px-3 py-1 rounded-full bg-[#650709] text-white text-[10px] font-bold uppercase tracking-wider shadow-xs shrink-0">
                Ground Floor Dining
              </span>
            </div>

            <img
              src={SREYA_PALACE.image}
              alt={SREYA_PALACE.imageAlt}
              loading="lazy"
              decoding="async"
              className="w-full max-w-[340px] max-h-[400px] object-contain object-bottom drop-shadow-xl"
            />

            <div className="mt-4 w-full rounded-2xl bg-white/95 backdrop-blur-xs border border-[#c69b52]/40 px-4 py-3 text-center shadow-xs">
              <p className="font-royal text-sm font-bold text-[#650709]">
                Sri Padmavati Restaurant · Ground Floor Entrance
              </p>
              <p className="text-[11px] text-[#686a63] mt-0.5">
                {SREYA_PALACE.address}
              </p>
            </div>
          </div>

          {/* Hotel & Venue Details */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <span className="kicker">OUR VENUE · GROUND FLOOR DINING</span>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                <div className="self-start sm:self-center shrink-0 rounded-2xl bg-[#fbf8f1] border border-[#c69b52]/35 px-4 py-2.5 shadow-xs">
                  <SreyaPalaceLogo className="h-16 sm:h-20 w-auto" />
                </div>
                <h2
                  id="sreya-palace-heading"
                  className="font-royal text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#151815] leading-tight"
                >
                  Pure Vegetarian Dining on the Ground Floor
                  <span className="sr-only"> of Sreya Palace</span>
                </h2>
              </div>
              <p className="text-sm text-[#686a63] leading-relaxed">
                {SREYA_PALACE.summary} Located just {SREYA_PALACE.landmarks[0].toLowerCase()} and{' '}
                {SREYA_PALACE.landmarks[1].toLowerCase()}, it offers a calm retreat for both temple darshan and comfortable overnight stays.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-[#fbf8f1] border border-[#c69b52]/30 space-y-2">
                <div className="flex items-center gap-2 font-royal text-sm font-bold text-[#650709]">
                  <BedDouble className="w-4 h-4 text-[#c69b52]" />
                  <span>Rooms &amp; Suites Upstairs</span>
                </div>
                <ul className="space-y-1 text-[#5c5f58]">
                  {SREYA_PALACE.roomCategories.map((room) => (
                    <li key={room}>• {room}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-[#fbf3f3] border border-[#650709]/12 space-y-2">
                <div className="flex items-center gap-2 font-royal text-sm font-bold text-[#650709]">
                  <Sparkles className="w-4 h-4 text-[#c69b52]" />
                  <span>Hotel &amp; Event Amenities</span>
                </div>
                <ul className="space-y-1 text-[#5c5f58]">
                  {SREYA_PALACE.amenities.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 border-t border-[#650709]/10 text-xs text-[#5c5f58]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#c69b52]" />
                {SREYA_PALACE.checkInOut}
              </span>
              <a
                href={`tel:${SREYA_PALACE.phoneTel}`}
                className="inline-flex items-center gap-1.5 font-semibold text-[#650709] hover:underline"
              >
                <Phone className="w-3.5 h-3.5 text-[#c69b52]" />
                Room &amp; Party Hall: {SREYA_PALACE.phoneDisplay}
              </a>
              <a
                href={`mailto:${SREYA_PALACE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#650709]"
              >
                <Mail className="w-3.5 h-3.5 text-[#c69b52]" />
                {SREYA_PALACE.email}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={SREYA_PALACE.website}
                target="_blank"
                rel="noopener noreferrer"
                className="green-btn text-xs sm:text-sm"
                data-testid="sreya-palace-website-link"
              >
                <span>Explore Sreya Palace Rooms</span>
                <ExternalLink size={15} />
              </a>

              <a
                href={MAP_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-btn text-xs sm:text-sm"
              >
                <Compass size={15} />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
