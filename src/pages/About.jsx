import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ShieldCheck, 
  Heart, 
  Award, 
  CheckCircle2, 
  ArrowRight,
  Flame,
  Leaf,
  Users,
  Compass
} from 'lucide-react';
import VegBadge from '../components/VegBadge';
import SreyaPalaceShowcase, { SreyaPalaceLogo } from '../components/SreyaPalaceShowcase';
import { GOOGLE_MAPS_URL } from '../data/location';

export default function About() {
  return (
    <div className="space-y-16 sm:space-y-20 pb-16">
      
      {/* Hero Banner */}
      <section className="relative py-14 sm:py-20 border-b border-[#650709]/10">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <div className="eyebrow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OUR SACRED HERITAGE</span>
          </div>

          <h1 className="spr-heading">
            The Story of <em>Sri Padmavati Restaurant.</em>
          </h1>

          <p className="text-sm sm:text-base text-[#686a63] max-w-2xl mx-auto leading-relaxed">
            Born at the footsteps of Mount Arunachala in Thiruvannamalai, we unite the sanctity of temple prasadam with the serene warmth of a pure vegetarian dining table.
          </p>
        </div>
      </section>

      {/* Origin Story with Temple Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-5">
            <span className="text-xs font-black uppercase tracking-widest text-spr-maroon bg-spr-beige/35 px-3 py-1 rounded-full border border-spr-sandal/40">
              Rooted in Arunachala
            </span>
              <h2 className="font-royal text-3xl sm:text-4xl font-bold text-[#151815] leading-snug">
                Welcome to Sri Padmavati Restaurant, <em>Thiruvannamalai</em>
              </h2>
              <p className="text-sm text-[#686a63] leading-relaxed font-medium">
                Thiruvannamalai has for centuries welcomed seekers, saints, and devotees from every corner of India and the world. When circumambulating Mount Arunachala (Girivalam) or taking darshan at the ancient Arunachaleswara Temple, pure, nourishing food is essential.
              </p>
              <p className="text-sm text-[#686a63] leading-relaxed font-medium">
                Sri Padmavati Restaurant (SPR) was created to bridge a vital need: a serene, sunlit, air-conditioned pure vegetarian sanctuary where hospitality is treated as divine service (Atithi Devo Bhava).
              </p>
            <div className="p-4 rounded-2xl bg-spr-beige/25 border border-spr-sandal/40 text-xs text-stone-700 italic space-y-1">
              <p className="font-bold text-spr-maroon">"Food prepared with pure intention nurtures both body and spirit."</p>
              <p className="text-[11px] text-spr-sandal-darker font-semibold">— Founder's Culinary Philosophy</p>
            </div>
          </div>

          <div className="relative">
            <img loading="lazy" decoding="async"
              src="/images/Temple/temple-gopuram.webp"
              alt="Sri Arunachaleswara Temple Thiruvannamalai"
              className="rounded-3xl shadow-royal-lg object-cover w-full h-80 sm:h-96 border-2 border-spr-sandal/50"
            />
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3 left-3 sm:-bottom-6 sm:-left-6 bg-[#ffffff] p-3.5 sm:p-4 rounded-2xl shadow-xl border border-[#650709]/15 max-w-[calc(100%-1.5rem)] sm:max-w-[270px] hover:shadow-royal transition-shadow block space-y-2"
            >
              <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#650709]/10">
                <SreyaPalaceLogo className="h-12 w-auto" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#650709] bg-[#f7eaea] px-2.5 py-1 rounded-full shrink-0">
                  Ground Floor
                </span>
              </div>
              <p className="text-[11px] text-[#686a63] leading-snug">21/16, 4th Street, Gandhinagar, Tiruvannamalai - 606601.</p>
            </a>
          </div>

        </div>
      </section>

      {/* Venue Showcase: Ground Floor at Sreya Palace */}
      <SreyaPalaceShowcase containerClassName="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" />

      {/* Brand Identity & Sacred Symbolism Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-spr-sandal/40 shadow-royal space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-black uppercase tracking-widest text-spr-maroon bg-spr-beige/35 px-3 py-1 rounded-full border border-spr-sandal/40">
              Identity & Symbolism
            </span>
            <h2 className="font-royal text-3xl font-bold text-stone-900">
              The Sacred Emblem of Sri Padmavati Restaurant
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Every curve of our logo and stroke of our palette honors the spiritual legacy of Arunachala.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            
            {/* Logo Card */}
            <div className="p-6 rounded-2xl bg-[#ffffff] border border-[#650709]/15 text-center space-y-4">
              <div className="h-16 flex items-center justify-center">
                <img loading="lazy" decoding="async"
                  src="/images/Logo/logo-transparent.png"
                  alt="Sri Padmavati Restaurant Logo"
                  className="h-14 w-auto object-contain"
                />
              </div>
              <div className="space-y-1">
                <h4 className="font-royal text-base font-bold text-[#151815]">Official Brand Emblem</h4>
                <p className="text-xs text-[#686a63]">
                  Crisp typography paired with our signature four-point star emblem reflects timeless warmth and natural elegance.
                </p>
              </div>
            </div>

            {/* Sacred Leaf Emblem Card */}
            <div className="p-6 rounded-2xl bg-[#3d0406] text-[#f7eaea] text-center space-y-4 shadow-md">
              <div className="h-16 flex items-center justify-center">
                <img loading="lazy" decoding="async"
                  src="/images/Logo/logo-transparent.png"
                  alt="Sri Padmavati Restaurant White Emblem"
                  className="h-14 w-auto object-contain brightness-0 invert"
                />
              </div>
              <div className="space-y-1">
                <h4 className="font-royal text-base font-bold text-white">100% Pure Vegetarian</h4>
                <p className="text-xs text-[#f0d9d9]">
                  No artificial colours, no Ajinomoto (MSG), and quality refined cooking oil across every dish we serve.
                </p>
              </div>
            </div>

            {/* Colour Palette Card */}
            <div className="p-6 rounded-2xl bg-[#ffffff] border border-[#650709]/15 text-center space-y-4">
              <div className="flex items-center justify-center gap-3">
                <div className="text-center">
                  <div className="w-9 h-9 rounded-full bg-[#650709] shadow-xs mx-auto border border-white"></div>
                  <span className="text-[10px] font-bold text-[#151815] mt-1 block">Forest</span>
                  <span className="text-[9px] text-[#686a63] font-mono">#16452E</span>
                </div>
                <div className="text-center">
                  <div className="w-9 h-9 rounded-full bg-[#ffffff] shadow-xs mx-auto border border-[#650709]/20"></div>
                  <span className="text-[10px] font-bold text-[#151815] mt-1 block">Cream</span>
                  <span className="text-[9px] text-[#686a63] font-mono">#F5F3EA</span>
                </div>
                <div className="text-center">
                  <div className="w-9 h-9 rounded-full bg-[#c69b52] shadow-xs mx-auto border border-white"></div>
                  <span className="text-[10px] font-bold text-[#151815] mt-1 block">Gold</span>
                  <span className="text-[9px] text-[#686a63] font-mono">#C69B52</span>
                </div>
              </div>
              <div className="space-y-1">
                <h4 className="font-royal text-base font-bold text-[#151815]">Botanical Triad Palette</h4>
                <p className="text-xs text-[#686a63]">
                  Forest Green for purity, warm Cream for serene hospitality, and antique Gold for sacred heritage.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4 Pillars of SPR Quality */}
      <section className="bg-white py-14 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-black uppercase tracking-widest text-spr-maroon bg-spr-beige/35 px-3 py-1 rounded-full border border-spr-sandal/40">
              Uncompromising Standards
            </span>
            <h2 className="font-royal text-3xl font-bold text-stone-900">
              Our 4 Pillars of Pure Vegetarian Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-[#ffffff] border border-[#650709]/12 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#f3ebd8] text-[#8c6323] flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-royal text-lg font-bold text-[#151815]">100% Pure Cow Ghee</h3>
              <p className="text-xs text-[#5c5f58] leading-relaxed">
                Zero palm oil or adulteration. Our dosas, sweets, and podi idlis are cooked exclusively with certified pure country cow ghee.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#ffffff] border border-[#650709]/12 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#f7eaea] text-[#650709] flex items-center justify-center">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="font-royal text-lg font-bold text-[#151815]">Sattvic &amp; Farm Fresh</h3>
              <p className="text-xs text-[#5c5f58] leading-relaxed">
                Fresh organic produce sourced directly from farmers around Thiruvannamalai. Dedicated no-onion, no-garlic Jain menus prepared with reverence.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#ffffff] border border-[#650709]/12 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#f7eaea] text-[#650709] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-royal text-lg font-bold text-[#151815]">Hospital-Grade Hygiene</h3>
              <p className="text-xs text-[#5c5f58] leading-relaxed">
                Stainless-steel kitchen infrastructure, RO-purified cooking water, automated dish sterilizers, and transparent food safety standards.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#ffffff] border border-[#650709]/12 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#f3ebd8] text-[#8c6323] flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-royal text-lg font-bold text-[#151815]">Royal Warmth</h3>
              <p className="text-xs text-[#5c5f58] leading-relaxed">
                Courteous, attentive service in a serene environment. Whether you are in pilgrim robes or dining with family, you are treated like royalty.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Kitchen & Hospitality Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-spr-maroon-darker text-spr-beige rounded-3xl p-8 sm:p-12 border-2 border-spr-sandal/40 shadow-royal-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-spr-sandal">
                Inside Sri Padmavati Restaurant Kitchens
              </span>
              <h2 className="font-royal text-3xl font-bold text-white">
                Freshly Ground Daily, Never Pre-Packaged
              </h2>
              <p className="text-xs sm:text-sm text-spr-beige/90 leading-relaxed">
                We believe the true soul of South Indian cuisine lies in the grinding stone. Every morning at 4:30 AM, our chefs grind fresh coconut chutneys, roasted coriander sambar pastes, and slow-fermented dosa batters to deliver crispness without artificial soda.
              </p>
              
              <div className="space-y-2 pt-2 text-xs text-spr-beige/90">
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-spr-sandal" />
                  <span>Cold-pressed gingelly oil for authentic temple tamarind rice (Puliyodarai)</span>
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-spr-sandal" />
                  <span>Fresh daily farm milk for frothy, authentic degree filter coffee</span>
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-spr-sandal" />
                  <span>Banana-leaf dine-in service available for traditional feasts</span>
                </p>
              </div>

              <div className="pt-4 flex items-center gap-3">
                <Link
                  to="/order"
                  className="px-6 py-3 bg-spr-sandal hover:bg-spr-sandal-hover text-stone-950 rounded-xl font-extrabold text-xs shadow-md transition-all"
                >
                  Taste the Difference - Order Now
                </Link>
                <Link
                  to="/gallery"
                  className="px-5 py-3 border border-white/20 text-white hover:bg-white/10 rounded-xl text-xs font-semibold transition-all"
                >
                  View Restaurant Gallery
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <img loading="lazy" decoding="async"
                src="/images/Ambience/WhatsApp%20Image%202026-11-30%20at%2011.30.37%20AM.webp"
                alt="Sri Padmavati Restaurant Dining Hall"
                className="rounded-2xl h-44 sm:h-52 w-full object-cover border border-white/10"
              />
              <img loading="lazy" decoding="async"
                src="/images/Ambience/WhatsApp%20Image%202026-11-30%20at%2011.30.36%20AM.webp"
                alt="Sri Padmavati Restaurant Dining Table Setting"
                className="rounded-2xl h-44 sm:h-52 w-full object-cover border border-white/10"
              />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
