import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Sparkles, 
  Filter, 
  Plus, 
  Minus, 
  ArrowRight, 
  Store, 
  Bike, 
  Utensils, 
  Tag, 
  Clock, 
  Check, 
  AlertCircle,
  Flame,
  Info,
  Leaf,
  Box,
  Star
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { useCart } from '../context/CartContext';
import VegBadge from '../components/VegBadge';

export default function Order() {
  const {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    orderType,
    setOrderType,
    customerDetails,
    setCustomerDetails,
    appliedCoupon,
    couponCode,
    setCouponCode,
    couponError,
    applyCoupon,
    removeCoupon,
    totalItemsCount,
    subtotal,
    packagingFee,
    deliveryFee,
    gst,
    discountAmount,
    grandTotal,
    proceedToWhatsAppOrder,
    setQuickViewItem,
    openCart
  } = useCart();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterChefSpecialOnly, setFilterChefSpecialOnly] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  // Filter items
  const filteredItems = useMemo(() => {
    const cleanQuery = searchQuery.trim().toLowerCase().replace(/^#/, '');

    return MENU_ITEMS.filter((item) => {
      // Category check
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Chef Special filter
      if (filterChefSpecialOnly && !item.isChefSpecial) {
        return false;
      }
      // Search query
      if (cleanQuery !== '') {
        const matchesName = item.name.toLowerCase().includes(cleanQuery);
        const matchesTamil = item.tamilName ? item.tamilName.includes(cleanQuery) : false;
        const matchesDesc = item.description ? item.description.toLowerCase().includes(cleanQuery) : false;
        const matchesCode = item.code ? String(item.code).toLowerCase() === cleanQuery || String(item.code).toLowerCase().includes(cleanQuery) : false;
        if (!matchesName && !matchesTamil && !matchesDesc && !matchesCode) {
          return false;
        }
      }
      return true;
    });
  }, [selectedCategory, searchQuery, filterChefSpecialOnly]);

  const getItemQuantity = (id) => {
    const item = cartItems.find((i) => i.id === id);
    return item ? item.quantity : 0;
  };

  const handleCheckout = () => {
    const errors = {};
    if (!customerDetails.name.trim()) {
      errors.name = 'Please enter your name';
    }
    if (!customerDetails.phone.trim() || customerDetails.phone.trim().length < 10) {
      errors.phone = 'Valid 10-digit mobile number required';
    }
    if (orderType === 'delivery' && !customerDetails.address.trim()) {
      errors.address = 'Please specify delivery address in Thiruvannamalai';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    proceedToWhatsAppOrder();
  };

  return (
    <div className="min-h-screen bg-[#ffffff] pb-24 lg:pb-16 pt-4 sm:pt-6">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Top Header with Calm Pure Veg Identity */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#ffffff] p-4 sm:p-6 rounded-3xl border border-[#650709]/15 shadow-app-card">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#f7eaea] text-[#650709] text-[10px] font-bold uppercase tracking-wider border border-[#650709]/15">
                <Leaf className="w-3 h-3 text-[#650709]" />
                <span>100% Pure Vegetarian Kitchen</span>
              </div>
            </div>
            <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#151815]">
              Sri Padmavati Restaurant Online Dining
            </h1>
            <p className="text-xs text-[#5c5f58] mt-0.5">
              Select pure veg dishes below, configure takeaway / delivery, and confirm via WhatsApp in seconds.
            </p>
          </div>

          {/* Quick Notice Pill */}
          <div className="hidden sm:flex items-center gap-3 bg-[#ffffff] px-4 py-2.5 rounded-2xl border border-[#650709]/12 text-xs">
            <Clock className="w-4 h-4 text-[#650709]" />
            <div>
              <p className="font-bold text-[#650709]">Pure Ghee Fresh Cooking</p>
              <p className="text-[10px] text-[#5c5f58]">12 - 20 mins preparation</p>
            </div>
          </div>
        </div>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* LEFT COLUMN: Food Catalog, Categories, Search (lg:col-span-7 xl:col-span-8) */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-5">
            
            {/* Search Bar & Dietary Filter Pills */}
            <div className="bg-white p-3.5 sm:p-4 rounded-3xl border border-stone-200 shadow-xs space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  placeholder="Search pure veg dosa, ghee podi idli, thali, filter kaapi, elaneer payasam..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-stone-50 rounded-2xl border border-stone-200 text-xs sm:text-sm focus:outline-none focus:border-spr-maroon"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-700"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Quick Filter Checkboxes */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  onClick={() => setFilterChefSpecialOnly(!filterChefSpecialOnly)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                    filterChefSpecialOnly
                      ? 'bg-[#650709] text-white shadow-xs'
                      : 'bg-[#ffffff] text-[#6d4b4d] border border-[#650709]/12 hover:bg-[#f7eaea]/40'
                  }`}
                >
                  <Sparkles className={`w-3.5 h-3.5 ${filterChefSpecialOnly ? 'text-[#f7eaea]' : 'text-[#8c6323]'}`} />
                  <span>Chef Specials</span>
                </button>

                {(selectedCategory !== 'all' || filterChefSpecialOnly || searchQuery) && (
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setFilterChefSpecialOnly(false);
                      setSearchQuery('');
                    }}
                    className="text-xs text-[#650709] hover:text-[#3d0406] underline ml-auto font-semibold"
                  >
                    Reset filters
                  </button>
                )}
              </div>
            </div>

            {/* Sticky horizontal category rail — stays put while the dish list scrolls. */}
            <div className="sticky top-14 lg:top-16 z-20 -mx-3 sm:-mx-6 lg:-mx-8 px-3 sm:px-6 lg:px-8 py-2 bg-white/95 backdrop-blur-md border-b border-[#650709]/10">
              <div className="overflow-x-auto no-scrollbar flex items-center gap-2">
                {MENU_CATEGORIES.filter((cat) => cat.id !== 'all').map((category) => (
                  <button
                    key={category.id}
                    onClick={(event) => {
                      setSelectedCategory(selectedCategory === category.id ? 'all' : category.id);
                      event.currentTarget.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest',
                        inline: 'center',
                      });
                    }}
                    className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-all shrink-0 active-press ${
                      selectedCategory === category.id
                        ? 'bg-[#650709] text-white shadow-xs'
                        : 'bg-[#ffffff] text-[#6d4b4d] border border-[#650709]/15 hover:bg-[#f7eaea]/50'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Dishes Grid */}
            {filteredItems.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center border border-stone-200">
                <Info className="w-10 h-10 text-stone-400 mx-auto mb-2" />
                <h4 className="font-royal text-lg font-bold text-stone-800">No pure veg dishes match your search</h4>
                <p className="text-xs text-stone-500 mt-1">Try searching for other pure vegetarian dishes or reset filters.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                    setFilterChefSpecialOnly(false);
                  }}
                  className="mt-4 px-4 py-2 bg-spr-maroon hover:bg-spr-maroon-light text-white rounded-xl text-xs font-bold"
                >
                  Show All Dishes
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {filteredItems.map((dish) => {
                  const qty = getItemQuantity(dish.id);

                  return (
                    <div
                      key={dish.id}
                      onClick={() => setQuickViewItem(dish, 'photo')}
                      className="bg-[#ffffff] rounded-3xl border border-[#650709]/12 p-3.5 sm:p-4 shadow-app-card hover:shadow-royal transition-all duration-200 flex flex-col justify-between cursor-pointer group"
                    >
                      <div className="flex gap-3">
                        {/* Food Thumbnail */}
                        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-stone-100 shrink-0 border border-spr-sandal/30">
                          <img decoding="async"
                            src={dish.image}
                            alt={dish.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                          {dish.code && (
                            <span className="absolute top-1 left-1 px-1 py-0.5 rounded text-[9px] font-mono font-extrabold bg-stone-900/90 text-spr-beige shadow-xs border border-spr-sandal/40">
                              #{dish.code}
                            </span>
                          )}
                          {dish.rating > 0 && (
                            <span className="absolute top-1 right-1 inline-flex items-center gap-0.5 px-1 py-0.5 rounded-md bg-white/95 text-[9px] font-extrabold text-stone-900 shadow-xs">
                              <Star className="w-2.5 h-2.5 fill-[#c69b52] text-[#c69b52]" />
                              {dish.rating}
                            </span>
                          )}
                          {dish.isBestseller && qty === 0 && (
                            <span className="absolute bottom-1 left-1 px-1 py-0.5 rounded text-[8px] font-bold bg-[#c69b52] text-white shadow-xs">
                              Bestseller
                            </span>
                          )}

                          {/* Zomato-style quick add / quantity stepper directly on the image. */}
                          <div className="absolute bottom-1 right-1" onClick={(e) => e.stopPropagation()}>
                            {qty > 0 ? (
                              <div className="flex items-center gap-0.5 rounded-full bg-white/95 p-0.5 shadow-md border border-[#650709]/20">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(dish.id, qty - 1)}
                                  aria-label={`Remove one ${dish.name}`}
                                  className="w-6 h-6 rounded-full bg-[#f7eaea] text-[#650709] flex items-center justify-center hover:bg-[#f0d9d9] transition-colors"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="min-w-4 text-center text-[11px] font-extrabold text-[#650709]">{qty}</span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(dish.id, qty + 1)}
                                  aria-label={`Add one ${dish.name}`}
                                  className="w-6 h-6 rounded-full bg-[#650709] text-white flex items-center justify-center hover:bg-[#3d0406] transition-colors"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => addToCart(dish, 1)}
                                aria-label={`Add ${dish.name} to order`}
                                className="w-7 h-7 rounded-full bg-white/95 text-[#650709] border border-[#650709]/20 shadow-md flex items-center justify-center hover:bg-[#f7eaea] active:scale-95 transition-transform"
                              >
                                <Plus className="w-4 h-4" strokeWidth={2.5} />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Food Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 mb-1">
                            <VegBadge />
                            {dish.isChefSpecial && (
                              <span className="text-[9px] font-bold text-spr-maroon bg-spr-sandal/25 px-1.5 py-0.2 rounded border border-spr-sandal/35">
                                Royal Special
                              </span>
                            )}
                          </div>

                          <h3 
                            className="font-royal text-sm sm:text-base font-bold text-[#151815] line-clamp-2 group-hover:text-[#650709]"
                          >
                            {dish.name}
                          </h3>

                          {dish.tamilName && (
                            <p className="text-[11px] text-spr-maroon font-semibold truncate">
                              {dish.tamilName}
                            </p>
                          )}

                          <p className="text-[11px] text-stone-500 line-clamp-2 mt-1 leading-tight">
                            {dish.description}
                          </p>

                          <div className="mt-2 flex items-center justify-between">
                            <span className="font-royal text-base sm:text-lg font-bold text-stone-900">
                              ₹{dish.price}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Secondary actions — adding is handled by the quick button on the image. */}
                      <div className="pt-3 mt-3 border-t border-[#650709]/10 flex flex-wrap items-center gap-3 text-xs">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setQuickViewItem(dish, 'photo');
                          }}
                          className="text-[11px] text-[#5c5f58] hover:text-[#650709] underline font-medium"
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setQuickViewItem(dish, '3d');
                          }}
                          className="inline-flex items-center gap-1 text-[11px] text-[#650709] hover:text-[#3d0406] font-semibold px-2.5 py-1 rounded-full bg-[#ffffff] border border-[#650709]/15"
                        >
                          <Box className="w-3 h-3 text-[#8c6323]" />
                          <span>3D View</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

          </div>

          {/* RIGHT COLUMN: Sticky Order Cart & WhatsApp Checkout */}
          <div className="lg:col-span-5 xl:col-span-4 sticky top-28 space-y-4">
            
            {/* Main Cart Card */}
            <div className="bg-white rounded-3xl border-2 border-spr-sandal/40 shadow-royal overflow-hidden">
              {/* Header */}
              <div className="p-4 sm:p-5 bg-spr-beige/25 border-b border-spr-sandal/30 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-spr-maroon text-white flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5 text-spr-sandal" />
                  </div>
                  <div>
                    <h2 className="font-royal text-base sm:text-lg font-bold text-stone-900">
                      Your Royal Cart
                    </h2>
                    <p className="text-[11px] text-spr-maroon font-semibold">
                      {totalItemsCount} {totalItemsCount === 1 ? 'dish' : 'dishes'} in order
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-royal text-lg font-bold text-spr-maroon block">
                    ₹{grandTotal}
                  </span>
                </div>
              </div>

              {/* Order Type Toggle */}
              <div className="p-3 bg-stone-50 border-b border-stone-200 grid grid-cols-3 gap-1">
                <button
                  onClick={() => setOrderType('takeaway')}
                  className={`py-2 px-1 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                    orderType === 'takeaway'
                      ? 'bg-spr-green-forest text-white shadow-xs'
                      : 'text-stone-600 hover:bg-white'
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>Takeaway</span>
                </button>

                <button
                  onClick={() => setOrderType('delivery')}
                  className={`py-2 px-1 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                    orderType === 'delivery'
                      ? 'bg-spr-green-forest text-white shadow-xs'
                      : 'text-stone-600 hover:bg-white'
                  }`}
                >
                  <Bike className="w-3.5 h-3.5" />
                  <span>Delivery</span>
                </button>

                <button
                  onClick={() => setOrderType('dine-in')}
                  className={`py-2 px-1 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                    orderType === 'dine-in'
                      ? 'bg-spr-green-forest text-white shadow-xs'
                      : 'text-stone-600 hover:bg-white'
                  }`}
                >
                  <Utensils className="w-3.5 h-3.5" />
                  <span>Dine-in</span>
                </button>
              </div>

              {/* Cart Items List */}
              <div className="p-4 sm:p-5 max-h-72 overflow-y-auto space-y-3">
                {cartItems.length === 0 ? (
                  <div className="py-8 text-center text-stone-400 space-y-2">
                    <ShoppingBag className="w-10 h-10 mx-auto text-stone-300 stroke-[1.5]" />
                    <p className="text-xs font-semibold text-stone-600">No pure veg dishes added yet</p>
                    <p className="text-[11px] text-stone-400">Click "+ Add to Plate" from the left menu to start your order.</p>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div 
                      key={item.id}
                      className="flex items-center justify-between text-xs py-2 border-b border-stone-100 last:border-0"
                    >
                      <div className="flex-1 pr-2 min-w-0">
                        <p className="font-bold text-stone-800 truncate">{item.name}</p>
                        <p className="text-[11px] text-stone-500">₹{item.price} x {item.quantity}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 bg-stone-100 rounded-lg p-0.5">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-5 h-5 rounded bg-white flex items-center justify-center text-stone-600"
                          >
                            <Minus className="w-2.5 h-2.5" />
                          </button>
                          <span className="w-4 text-center text-xs font-extrabold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-5 h-5 rounded bg-spr-maroon text-white flex items-center justify-center hover:bg-spr-maroon-light"
                          >
                            <Plus className="w-2.5 h-2.5" />
                          </button>
                        </div>
                        <span className="font-bold text-stone-800 w-12 text-right">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Customer Inputs */}
              {cartItems.length > 0 && (
                <div className="p-4 sm:p-5 bg-stone-50/80 border-t border-stone-200 space-y-3 text-xs">
                  <h4 className="font-bold text-stone-700">Customer & Location Details</h4>

                  <div>
                    <input
                      type="text"
                      placeholder="Your Name *"
                      value={customerDetails.name}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, name: e.target.value })}
                      className={`w-full px-3 py-2 bg-white rounded-xl border ${formErrors.name ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:border-spr-maroon`}
                    />
                    {formErrors.name && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.name}</p>}
                  </div>

                  <div>
                    <input
                      type="tel"
                      placeholder="WhatsApp Mobile Number *"
                      value={customerDetails.phone}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, phone: e.target.value })}
                      className={`w-full px-3 py-2 bg-white rounded-xl border ${formErrors.phone ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:border-spr-maroon`}
                    />
                    {formErrors.phone && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.phone}</p>}
                  </div>

                  {orderType === 'dine-in' && (
                    <input
                      type="text"
                      placeholder="Table Number (e.g. Table #8 or Seated inside)"
                      value={customerDetails.tableNumber}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, tableNumber: e.target.value })}
                      className="w-full px-3 py-2 bg-white rounded-xl border border-stone-200 focus:outline-none focus:border-spr-maroon"
                    />
                  )}

                  {orderType === 'delivery' && (
                    <div className="space-y-2">
                      <textarea
                        rows={2}
                        placeholder="Street Address in Thiruvannamalai *"
                        value={customerDetails.address}
                        onChange={(e) => setCustomerDetails({ ...customerDetails, address: e.target.value })}
                        className={`w-full px-3 py-2 bg-white rounded-xl border ${formErrors.address ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:border-spr-maroon`}
                      />
                      {formErrors.address && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.address}</p>}
                    </div>
                  )}

                  {orderType === 'takeaway' && (
                    <select
                      value={customerDetails.pickupTime}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, pickupTime: e.target.value })}
                      className="w-full px-3 py-2 bg-white rounded-xl border border-stone-200 focus:outline-none focus:border-spr-maroon"
                    >
                      <option value="ASAP (15-20 mins)">Pickup ASAP (15-20 mins)</option>
                      <option value="In 30 mins">Pickup in 30 mins</option>
                      <option value="In 45 mins">Pickup in 45 mins</option>
                      <option value="In 1 hour">Pickup in 1 hour</option>
                    </select>
                  )}

                  {/* Coupon Code */}
                  <div className="pt-1">
                    {appliedCoupon ? (
                      <div className="bg-spr-beige/30 text-spr-maroon border border-spr-sandal/40 px-3 py-1.5 rounded-xl flex items-center justify-between text-xs">
                        <span>Applied: <strong>{appliedCoupon.code}</strong></span>
                        <button onClick={removeCoupon} className="text-red-500 hover:text-red-700 text-[11px] font-bold">Remove</button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Coupon (GIRIVALAM10)"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="flex-1 px-3 py-1.5 bg-white rounded-xl border border-stone-200 uppercase text-xs"
                        />
                        <button
                          onClick={() => applyCoupon(couponCode)}
                          className="px-3 py-1.5 bg-spr-maroon hover:bg-spr-maroon-light text-white rounded-xl text-xs font-bold transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                    )}
                    {couponError && <p className="text-[10px] text-red-500 mt-1">{couponError}</p>}
                  </div>

                  {/* Bill Breakdown */}
                  <div className="pt-2 border-t border-stone-200 space-y-1.5 text-xs text-stone-600">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    {packagingFee > 0 && (
                      <div className="flex justify-between">
                        <span>Eco Packaging</span>
                        <span>₹{packagingFee}</span>
                      </div>
                    )}
                    {orderType === 'delivery' && (
                      <div className="flex justify-between">
                        <span>Delivery</span>
                        <span>{deliveryFee === 0 ? <strong className="text-spr-maroon">FREE</strong> : `₹${deliveryFee}`}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>GST (5%)</span>
                      <span>₹{gst}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-[#650709] font-extrabold">
                        <span>Discount</span>
                        <span>-₹{discountAmount}</span>
                      </div>
                    )}
                    <div className="pt-1.5 border-t border-stone-200 flex justify-between font-bold text-sm text-stone-900">
                      <span>Total Amount</span>
                      <span className="text-spr-maroon font-extrabold text-base">₹{grandTotal}</span>
                    </div>
                  </div>

                  {/* WhatsApp Checkout Button */}
                  <button
                    onClick={handleCheckout}
                    className="w-full py-3.5 px-4 rounded-full bg-[#650709] hover:bg-[#3d0406] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]"
                  >
                    <span>Proceed &amp; Send via WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[10px] text-center text-stone-400">
                    Direct confirmation with Sri Padmavati Restaurant manager
                  </p>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>

      {/* Mobile Floating Cart Summary Bar */}
      {cartItems.length > 0 && (
        <div className="lg:hidden fixed bottom-16 left-3 right-3 z-30 animate-fade-in">
          <div 
            onClick={openCart}
            className="bg-spr-maroon text-white p-3.5 rounded-2xl shadow-royal-lg flex items-center justify-between cursor-pointer border border-spr-sandal/40 active:scale-98 transition-transform"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-spr-sandal text-stone-950 flex items-center justify-center font-extrabold text-xs">
                {totalItemsCount}
              </div>
              <div>
                <p className="text-xs font-extrabold leading-tight">View Order Summary</p>
                <p className="text-[10px] text-spr-beige">₹{grandTotal} • {orderType}</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-extrabold text-white">
              <span>Checkout</span>
              <ArrowRight className="w-4 h-4 text-spr-sandal" />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
