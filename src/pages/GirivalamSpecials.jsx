import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Moon, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  ShoppingBag, 
  Users, 
  Phone, 
  Clock,
  ArrowRight,
  ShieldCheck,
  Box
} from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { useCart, WHATSAPP_PHONE } from '../context/CartContext';
import VegBadge from '../components/VegBadge';

export default function GirivalamSpecials() {
  const { addToCart, openCart, setQuickViewItem } = useCart();
  const girivalamItems = MENU_ITEMS.filter(
    (i) => i.isJain && ['breakfast', 'meals', 'beverages'].includes(i.category)
  ).slice(0, 6);

  const upcomingPournamiDates = [
    { month: 'November 2026', festival: 'Karthigai Deepam Maha Pournami', timing: 'Starts 4:15 PM to Next Day 6:30 PM', specialBadge: 'Grand Deepam' },
    { month: 'December 2026', festival: 'Margazhi Pournami Girivalam', timing: 'Starts 7:20 PM to Next Day 8:40 PM', specialBadge: 'Auspicious' },
    { month: 'January 2027', festival: 'Thai Poosam & Pournami', timing: 'Starts 5:30 AM to Next Day 7:15 AM', specialBadge: 'Upcoming' },
  ];

  return (
    <div className="space-y-16 sm:space-y-20 pb-20 pt-6">
      
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-[#3d0406] text-[#fbf3f3] py-16 sm:py-24 rounded-3xl max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 border border-[#c69b52]/30 shadow-royal-lg">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-10 lg:gap-12 items-center">
          <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#650709] text-[#e6d4ad] border border-[#c69b52]/35 text-[11px] font-bold uppercase tracking-widest">
            <Moon className="w-3.5 h-3.5 fill-current" />
            <span>Thiruvannamalai Sacred Tradition</span>
          </div>

          <h1 className="spr-heading text-white">
            Girivalam &amp; Pournami <em className="text-[#f7eaea]">Special Dining.</em>
          </h1>

          <p className="text-sm sm:text-base text-[#d5e1d2] leading-relaxed">
            Circumambulating the sacred 14 km perimeter of Arunachala Hill on Pournami (Full Moon) night is a transformative journey. Sri Padmavati Restaurant supports devotees with pure sattvic vrat food, lightweight travel meal boxes, and all-night dining hospitality.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/order"
              className="px-6 py-3 rounded-full bg-[#c69b52] hover:bg-[#b4873e] text-[#3d0406] font-bold text-xs shadow-md transition-all active-press flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Pre-order Yatri Pack on WhatsApp</span>
            </Link>

            <a
              href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('🙏 Vanakkam! We have a devotee group visiting Thiruvannamalai for Girivalam and would like to arrange group dining/meal boxes.')}`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-xs transition-all active-press flex items-center gap-2"
            >
              <Users className="w-4 h-4 text-[#f7eaea]" />
              <span>Group / Bus Devotee Catering Inquiry</span>
            </a>
          </div>
          </div>

        {/* Golden Arunachala temple line art on the right of the Girivalam & Pournami hero */}
        <div className="space-y-3">
          <div className="relative w-full h-48 sm:h-64 lg:h-72 flex items-center justify-center rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,155,82,0.24),transparent_68%)]" />
            <img decoding="async"
              src="/images/Temple/Golden%20Arunachala%20Temple%20Line%20Art.webp"
              alt="Golden Arunachala temple line art, Thiruvannamalai"
              className="relative z-10 w-full h-full object-contain drop-shadow-[0_0_16px_rgba(198,155,82,0.35)]"
            />
          </div>
          <p className="text-center text-[10px] uppercase tracking-[0.25em] text-[#e6d4ad]/70">
            Arunachala · Thiruvannamalai
          </p>
        </div>
        </div>
      </section>

      {/* Special Girivalam Dishes Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8c6323]">
            Prasadam &amp; Energy Packs
          </span>
          <h2 className="font-royal text-3xl font-bold text-[#151815]">
            Specially Prepared for Arunachala Yatris
          </h2>
          <p className="text-xs sm:text-sm text-[#5c5f58]">
            Packed in eco-friendly banana leaves and leak-proof boxes, designed to stay hot and fresh during your 14 km walk.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {girivalamItems.map((dish) => (
            <div
              key={dish.id}
              onClick={() => setQuickViewItem(dish, 'photo')}
              className="bg-[#ffffff] rounded-3xl border border-[#650709]/12 overflow-hidden shadow-app-card hover:shadow-royal transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div className="relative h-52 overflow-hidden bg-[#ffffff]">
                <img loading="lazy" decoding="async"
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <VegBadge />
                </div>
                {dish.tamilName && (
                  <div className="absolute bottom-3 left-3 bg-[#3d0406]/85 backdrop-blur-xs text-[#ffffff] px-2.5 py-1 rounded-xl text-xs font-semibold">
                    {dish.tamilName}
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h3 className="font-royal text-lg font-bold text-[#650709]">
                    {dish.name}
                  </h3>
                  <p className="text-xs text-[#5c5f58] leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#650709]/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-royal text-xl font-bold text-[#151815]">
                    ₹{dish.price}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setQuickViewItem(dish, '3d');
                      }}
                      className="px-3 py-2 rounded-full bg-[#ffffff] hover:bg-[#f7eaea]/60 text-[#650709] border border-[#650709]/15 text-xs font-semibold transition-colors inline-flex items-center gap-1"
                    >
                      <Box className="w-3.5 h-3.5 text-[#8c6323]" />
                      <span>3D View</span>
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(dish, 1);
                        openCart();
                      }}
                      className="px-4 py-2 rounded-full bg-[#650709] hover:bg-[#3d0406] text-white text-xs font-bold shadow-xs transition-all active-press flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#f7eaea]" />
                      <span>Add to Plate</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Girivalam Schedule & Fasting Guidelines */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Upcoming Dates */}
          <div className="bg-[#ffffff] rounded-3xl p-6 sm:p-8 border border-[#650709]/12 shadow-app-card space-y-4">
            <div className="flex items-center gap-2 text-[#650709] font-bold text-sm">
              <Calendar className="w-4 h-4" />
              <span>Upcoming Thiruvannamalai Girivalam Dates</span>
            </div>

            <div className="space-y-3">
              {upcomingPournamiDates.map((item, index) => (
                <div key={index} className="p-4 rounded-2xl bg-[#ffffff] border border-[#650709]/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-[#7a5620] bg-[#f3ebd8] border border-[#c69b52]/30 px-2 py-0.5 rounded-full uppercase">
                      {item.specialBadge}
                    </span>
                    <h4 className="font-royal text-base font-bold text-[#151815] mt-1.5">
                      {item.festival}
                    </h4>
                    <p className="text-xs text-[#5c5f58] mt-0.5">{item.timing}</p>
                  </div>
                  <Clock className="w-5 h-5 text-[#8c6323] shrink-0" />
                </div>
              ))}
            </div>

            <p className="text-[11px] text-[#5c5f58] italic">
              * Note: Sri Padmavati Restaurant remains open with 24-hour service during the peak Girivalam window.
            </p>
          </div>

          {/* Sattvic Fasting & Vrat Assurance */}
          <div className="bg-[#ffffff] rounded-3xl p-6 sm:p-8 border border-[#650709]/12 shadow-app-card space-y-4">
            <div className="flex items-center gap-2 text-[#650709] font-bold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>Devotee Fasting (Vrat) Guidelines</span>
            </div>

            <div className="space-y-3 text-xs text-[#151815]">
              <div className="p-3.5 bg-[#ffffff] rounded-xl border border-[#650709]/10">
                <p className="font-bold text-[#650709]">1. Zero Onion &amp; Zero Garlic</p>
                <p className="text-[#5c5f58] mt-0.5">Special vrat sections prepared in separate cookware with rock salt (Sendha Namak).</p>
              </div>

              <div className="p-3.5 bg-[#ffffff] rounded-xl border border-[#650709]/10">
                <p className="font-bold text-[#650709]">2. Digestion-Friendly Herbs</p>
                <p className="text-[#5c5f58] mt-0.5">Dishes tempered with crushed black pepper, ginger, and curry leaves to sustain energy during the night walk.</p>
              </div>

              <div className="p-3.5 bg-[#ffffff] rounded-xl border border-[#650709]/10">
                <p className="font-bold text-[#650709]">3. Yatri Pack Hotel Delivery</p>
                <p className="text-[#5c5f58] mt-0.5">We deliver bulk meal boxes directly to ashram guest houses, hotels, and tourist buses.</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/order"
                className="w-full py-3 bg-[#650709] hover:bg-[#3d0406] text-white rounded-full font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <span>Order Fasting Meals Online</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
