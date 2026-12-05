import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Sparkles, 
  Star, 
  Clock, 
  Users, 
  ShoppingBag, 
  Flame, 
  ArrowRight,
  Filter,
  X,
  ShieldCheck,
  PackageCheck,
  PhoneCall,
  Leaf,
  Award,
  Box
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, RESTAURANT_POLICIES } from '../data/menuData';
import { useCart, WHATSAPP_PHONE } from '../context/CartContext';
import VegBadge from '../components/VegBadge';
import { SreyaPalaceLogo } from '../components/SreyaPalaceShowcase';

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'bestseller' | 'chef'
  const { addToCart, setQuickViewItem, openCart } = useCart();

  // Support deep links like /menu?dish=item-124&view=3d (inspired by PlateSight)
  useEffect(() => {
    const dishParam = searchParams.get('dish');
    if (dishParam) {
      const matched = MENU_ITEMS.find(
        (d) => d.id === dishParam || d.code === dishParam
      );
      if (matched) {
        const mode = searchParams.get('view') === 'photo' ? 'photo' : '3d';
        setQuickViewItem(matched, mode);
        searchParams.delete('dish');
        searchParams.delete('view');
        setSearchParams(searchParams, { replace: true });
      }
    }
  }, [searchParams, setSearchParams, setQuickViewItem]);

  // Category counts map
  const categoryCounts = useMemo(() => {
    const counts = { all: MENU_ITEMS.length };
    MENU_CATEGORIES.forEach(cat => {
      if (cat.id !== 'all') {
        counts[cat.id] = MENU_ITEMS.filter(item => item.category === cat.id).length;
      }
    });
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const cleanQuery = searchQuery.trim().toLowerCase().replace(/^#/, '');

    return MENU_ITEMS.filter((item) => {
      // Category
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Filter tag
      if (activeFilter === 'bestseller' && !item.isBestseller) return false;
      if (activeFilter === 'chef' && !item.isChefSpecial) return false;

      // Search (Name, Tamil name, Code, Description)
      if (cleanQuery !== '') {
        const matchesName = item.name.toLowerCase().includes(cleanQuery);
        const matchesTamil = item.tamilName ? item.tamilName.includes(cleanQuery) : false;
        const matchesDesc = item.description ? item.description.toLowerCase().includes(cleanQuery) : false;
        const matchesCode = item.code ? String(item.code).toLowerCase() === cleanQuery || String(item.code).toLowerCase().includes(cleanQuery) : false;
        if (!matchesName && !matchesTamil && !matchesDesc && !matchesCode) return false;
      }
      return true;
    });
  }, [selectedCategory, activeFilter, searchQuery]);

  const activeCategoryObj = MENU_CATEGORIES.find(c => c.id === selectedCategory);

  return (
    <div className="space-y-8 sm:space-y-12 pb-20 pt-4 sm:pt-6">
      
      {/* Menu Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 pt-6">
        <div className="eyebrow">
          <Sparkles className="w-3.5 h-3.5" />
          <span>PURE VEGETARIAN COLLECTION · {MENU_ITEMS.length} DISHES</span>
        </div>

        <h1 className="spr-heading">
          A little something <em>for every mood.</em>
        </h1>

        <p className="text-xs sm:text-sm text-[#686a63] max-w-2xl mx-auto leading-relaxed">
          Crafted with pure country cow ghee, cold-pressed sesame oil, freshly ground spices, and age-old traditional recipes of Tamil Nadu.
        </p>

        {/* Dedicated Order CTA button */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/order"
            className="green-btn"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Switch to Ordering Mode</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          
          <a
            href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('🙏 Vanakkam Sri Padmavati Restaurant! I would like to enquire about Party / Catering orders.')}`}
            target="_blank"
            rel="noreferrer"
            className="outline-btn"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Catering &amp; Bulk Orders</span>
          </a>
        </div>
      </section>

      {/* Restaurant Policies & Quality Guarantee Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-spr-maroon-dark via-spr-maroon to-spr-maroon-darker text-white rounded-3xl p-4 sm:p-5 shadow-royal border border-spr-sandal/40">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-spr-sandal shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-spr-beige text-xs sm:text-sm">100% Pure Veg Guarantee</p>
                <p className="text-[11px] text-spr-beige/80">Zero Ajinomoto (MSG) • No Artificial Food Colours • Pure Cooking Oil</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-spr-sandal shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-spr-beige text-xs sm:text-sm">Freshly Cooked to Order</p>
                <p className="text-[11px] text-spr-beige/80">15 minutes preparation time to serve piping hot &amp; authentic</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <PackageCheck className="w-5 h-5 text-spr-sandal shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-spr-beige text-xs sm:text-sm">Transparent Pricing</p>
                <p className="text-[11px] text-spr-beige/80">All prices are exclusive of applicable taxes · Terms apply</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <SreyaPalaceLogo className="h-9 w-auto" onDark />
              <div>
                <p className="font-bold text-spr-beige text-xs sm:text-sm">Party Hall &amp; Rooms</p>
                <p className="text-[11px] text-spr-beige/80">Booking: +91 72000 88007</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
          
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:max-w-lg">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Search by dish name, item code (e.g. 101), or தமிழ் பெயர்..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 bg-stone-50 rounded-2xl border border-stone-200 text-xs sm:text-sm focus:outline-none focus:border-spr-green-forest"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full md:w-auto">
              <button
                onClick={() => setActiveFilter(activeFilter === 'bestseller' ? 'all' : 'bestseller')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 ${
                  activeFilter === 'bestseller'
                    ? 'bg-[#f3ebd8] text-[#7a5620] border border-[#c69b52] font-bold'
                    : 'bg-[#ffffff] text-[#6d4b4d] hover:bg-[#f3ebd8]/60'
                }`}
              >
                <Star className="w-3.5 h-3.5 fill-[#c69b52] text-[#c69b52]" />
                <span>Bestsellers</span>
              </button>
              <button
                onClick={() => setActiveFilter(activeFilter === 'chef' ? 'all' : 'chef')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 ${
                  activeFilter === 'chef'
                    ? 'bg-[#f3ebd8] text-[#7a5620] border border-[#c69b52] font-bold'
                    : 'bg-[#ffffff] text-[#6d4b4d] hover:bg-[#f3ebd8]/60'
                }`}
              >
                <Award className="w-3.5 h-3.5 text-[#a57c38]" />
                <span>Chef Specials</span>
              </button>
            </div>
          </div>

          {/* Horizontal Category Pill Tabs */}
          <div className="pt-3 border-t border-[#650709]/10 overflow-x-auto no-scrollbar flex items-center gap-2">
            {MENU_CATEGORIES.filter((cat) => cat.id !== 'all').map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count = categoryCounts[cat.id] || 0;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(isSelected ? 'all' : cat.id)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-all shrink-0 active-press flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#650709] text-white shadow-xs'
                      : 'bg-[#ffffff] text-[#6d4b4d] hover:bg-[#f7eaea]/60 border border-[#650709]/10'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
                      isSelected ? 'bg-white/20 text-[#f7eaea]' : 'bg-[#650709]/10 text-[#650709]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Result Count and Active Filters Notice */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-stone-500">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-stone-800">
                Showing {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
              </span>
              {activeCategoryObj && selectedCategory !== 'all' && (
                <span className="text-stone-400">
                  in <strong className="text-spr-green-forest">{activeCategoryObj.name}</strong> ({activeCategoryObj.tamilName})
                </span>
              )}
              {searchQuery && (
                <span className="text-stone-400">
                  matching "<strong className="text-stone-700">{searchQuery}</strong>"
                </span>
              )}
            </div>

            {(selectedCategory !== 'all' || activeFilter !== 'all' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setActiveFilter('all');
                  setSearchQuery('');
                }}
                className="text-[#650709] hover:text-[#3d0406] font-bold underline cursor-pointer"
              >
                Reset All Filters
              </button>
            )}
          </div>

        </div>
      </section>

      {/* Menu Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-xs max-w-lg mx-auto">
            <Search className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <h3 className="font-royal text-xl font-bold text-stone-800">No dishes match your search</h3>
            <p className="text-xs text-stone-500 mt-1 max-w-xs mx-auto">
              We couldn't find any dishes matching "{searchQuery}". Try searching for another item or code like "101", "Dosa", "Paneer", or reset your filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setActiveFilter('all');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 bg-spr-green-forest text-white rounded-xl text-xs font-bold shadow-xs hover:bg-spr-green-dark"
            >
              View All 270 Dishes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-7">
            {filteredItems.map((dish) => (
              <div
                key={dish.id}
                onClick={() => setQuickViewItem(dish, 'photo')}
                className="bg-[#ffffff] rounded-2xl sm:rounded-3xl border border-[#650709]/10 overflow-hidden shadow-app-card hover:shadow-royal transition-all duration-300 flex flex-row sm:flex-col justify-between group cursor-pointer"
              >
                {/* Image & Badges */}
                <div className="relative w-32 sm:w-full min-h-[150px] sm:h-56 shrink-0 overflow-hidden bg-[#ffffff]">
                  <img decoding="async"
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />

                  {/* Left Top Badges */}
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-wrap items-center gap-1">
                    <VegBadge />

                    {dish.code && (
                      <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#3d0406]/90 text-[#ffffff]">
                        #{dish.code}
                      </span>
                    )}

                    {dish.isBestseller && (
                      <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#c69b52] text-white">
                        Bestseller
                      </span>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="hidden sm:flex absolute top-3 right-3 bg-[#ffffff]/95 backdrop-blur-xs px-2 py-0.5 rounded-full text-xs font-bold text-[#151815] shadow-xs items-center gap-1">
                    <Star className="w-3 h-3 fill-[#c69b52] text-[#c69b52]" />
                    <span>{dish.rating}</span>
                  </div>

                  {/* 3D View Pill */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setQuickViewItem(dish, '3d');
                    }}
                    className="hidden sm:inline-flex absolute bottom-3 right-3 items-center gap-1 px-2.5 py-1 rounded-full bg-[#3d0406]/85 hover:bg-[#650709] text-[#ffffff] text-[10px] font-bold backdrop-blur-xs border border-[#c69b52]/40 transition-colors"
                  >
                    <Box className="w-3 h-3 text-[#c69b52]" />
                    <span>3D View</span>
                  </button>
                </div>

                {/* Details */}
                <div className="p-4 sm:p-6 flex-1 min-w-0 flex flex-col justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <h3
                      className="font-royal text-lg sm:text-xl font-bold text-[#650709] leading-snug line-clamp-2 group-hover:underline"
                    >
                      {dish.name}
                    </h3>

                    <p className="text-sm text-[#686a63] line-clamp-2 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  {/* Badges metadata (desktop/tablet) */}
                  <div className="hidden sm:flex items-center gap-2.5 text-xs text-[#686a63]">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {dish.prepTime}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {dish.serves}
                    </span>
                    <span>·</span>
                    <span className="capitalize text-[#c69b52] font-semibold">
                      {dish.spiceLevel}
                    </span>
                  </div>

                  {/* Price & Add Action */}
                  <div className="pt-2 border-t border-[#650709]/10 flex items-center justify-between gap-2">
                    <span className="font-royal text-xl sm:text-2xl font-bold text-[#151815] shrink-0">
                      ₹{dish.price}
                    </span>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setQuickViewItem(dish, '3d');
                        }}
                        className="inline-flex items-center gap-1 text-xs sm:text-sm text-[#650709] hover:text-[#3d0406] font-semibold px-3 py-1.5 rounded-full bg-[#ffffff] border border-[#650709]/15"
                      >
                        <Box className="w-3 h-3 text-[#8c6323]" />
                        <span>3D View</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(dish, 1);
                          openCart();
                        }}
                        className="px-4 sm:px-5 py-2 sm:py-2.5 bg-[#650709] hover:bg-[#3d0406] text-white rounded-full text-sm font-semibold transition-all active-press flex items-center gap-1.5"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-[#f7eaea]" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Catering & Tour Group Notice Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="bg-spr-sand/60 border-2 border-spr-gold rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="inline-block px-3 py-1 rounded-full bg-spr-green-forest text-spr-sand text-[10px] font-bold uppercase tracking-wider">
              Special Hospitality
            </span>
            <h3 className="font-royal text-xl sm:text-2xl font-bold text-stone-900">
              Planning a Devotee Group, Wedding, or Family Celebration?
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed">
              Sri Padmavati Restaurant provides customised catering menus, authentic leaf-service meals, Girivalam Yatri packs, and doorstep delivery for tour buses and ashrams in Thiruvannamalai.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent('🙏 Vanakkam! I would like to enquire about party orders / tour group catering at Sri Padmavati Restaurant.')}`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-spr-green-forest text-white hover:bg-spr-green-dark text-xs sm:text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 active-press"
            >
              <PhoneCall className="w-4 h-4 text-spr-sand" />
              <span>Contact via WhatsApp</span>
            </a>
            <Link
              to="/order"
              className="px-6 py-3 rounded-xl bg-[#ffffff] border border-[#650709]/20 text-[#151815] hover:bg-[#ffffff] text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center justify-center gap-2 active-press"
            >
              <ShoppingBag className="w-4 h-4 text-[#650709]" />
              <span>Order Online Now</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}