import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Check, 
  Bike, 
  Store, 
  Utensils, 
  MessageSquare,
  AlertCircle
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import VegBadge from './VegBadge';

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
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
  } = useCart();

  const [formErrors, setFormErrors] = useState({});

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    const errors = {};
    if (!customerDetails.name.trim()) {
      errors.name = 'Please provide your name';
    }
    if (!customerDetails.phone.trim() || customerDetails.phone.trim().length < 10) {
      errors.phone = 'Valid 10-digit mobile number required';
    }
    if (orderType === 'delivery' && !customerDetails.address.trim()) {
      errors.address = 'Delivery address in Thiruvannamalai is required';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    proceedToWhatsAppOrder();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={closeCart}
      />

      {/* Drawer Container */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FCFAF6] shadow-2xl flex flex-col border-l border-spr-gold/40">
          
          {/* Header */}
          <div className="p-4 sm:p-5 bg-white border-b border-stone-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-spr-sand flex items-center justify-center text-spr-green-forest">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-royal text-lg font-bold text-stone-900">Your Royal Order</h3>
                <p className="text-xs text-stone-500">
                  {totalItemsCount} {totalItemsCount === 1 ? 'dish' : 'dishes'} selected
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {cartItems.length > 0 && (
                <button
                  onClick={clearCart}
                  className="text-xs text-stone-400 hover:text-red-600 transition-colors px-2 py-1"
                >
                  Clear all
                </button>
              )}
              <button
                onClick={closeCart}
                className="p-1.5 rounded-xl hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Cart Content */}
          {cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-spr-sand/70 flex items-center justify-center text-spr-gold-royal mb-4">
                <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
              </div>
              <h4 className="font-royal text-xl font-bold text-stone-800 mb-2">
                Your Plate is Empty
              </h4>
              <p className="text-xs text-stone-500 max-w-xs mb-6 leading-relaxed">
                Experience the authentic pure ghee dishes, crispy dosas, and royal thalis of Sri Padmavati Restaurant.
              </p>
              <button
                onClick={closeCart}
                className="px-6 py-2.5 bg-spr-green-forest text-spr-sand text-xs font-bold rounded-xl shadow-md hover:bg-spr-green-dark transition-all"
              >
                Explore SPR Menu
              </button>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
              
              {/* Order Type Toggle */}
              <div className="bg-white p-1 rounded-2xl border border-stone-200 grid grid-cols-3 gap-1 shadow-xs">
                <button
                  onClick={() => setOrderType('takeaway')}
                  className={`flex flex-col items-center py-2 px-1 rounded-xl text-xs font-semibold transition-all ${
                    orderType === 'takeaway'
                      ? 'bg-spr-green-forest text-white shadow-xs'
                      : 'text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <Store className="w-4 h-4 mb-1" />
                  <span>Takeaway</span>
                </button>

                <button
                  onClick={() => setOrderType('delivery')}
                  className={`flex flex-col items-center py-2 px-1 rounded-xl text-xs font-semibold transition-all ${
                    orderType === 'delivery'
                      ? 'bg-spr-green-forest text-white shadow-xs'
                      : 'text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <Bike className="w-4 h-4 mb-1" />
                  <span>Delivery</span>
                </button>

                <button
                  onClick={() => setOrderType('dine-in')}
                  className={`flex flex-col items-center py-2 px-1 rounded-xl text-xs font-semibold transition-all ${
                    orderType === 'dine-in'
                      ? 'bg-spr-green-forest text-white shadow-xs'
                      : 'text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  <Utensils className="w-4 h-4 mb-1" />
                  <span>Dine-in</span>
                </button>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider">
                  Selected Items
                </h4>
                {cartItems.map((item) => (
                  <div 
                    key={item.id}
                    className="bg-white p-3 rounded-2xl border border-stone-100 shadow-app-card flex items-center gap-3"
                  >
                    <img loading="lazy" decoding="async" 
                      src={item.image} 
                      alt={item.name} 
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-stone-100" 
                    />
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <VegBadge />
                        {item.code && (
                          <span className="text-[9px] font-mono font-bold bg-stone-100 text-stone-700 px-1 py-0.2 rounded border border-stone-200 shrink-0">
                            #{item.code}
                          </span>
                        )}
                        <h5 className="text-xs font-bold text-stone-800 truncate">
                          {item.name}
                        </h5>
                      </div>
                      {item.tamilName && (
                        <p className="text-[10px] text-spr-green-forest font-semibold truncate mb-0.5">
                          {item.tamilName}
                        </p>
                      )}
                      <p className="text-[11px] text-stone-500 font-medium">
                        ₹{item.price} each
                      </p>
                      <p className="text-xs font-bold text-spr-green-forest">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-1.5 bg-stone-50 rounded-xl p-1 border border-stone-200">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-lg bg-white flex items-center justify-center text-stone-600 hover:text-stone-900 border border-stone-200 transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold text-stone-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-lg bg-spr-green-forest flex items-center justify-center text-white hover:bg-spr-green-dark transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon Code Section */}
              <div className="bg-white p-3.5 rounded-2xl border border-stone-200 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-stone-700">
                  <span className="flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-spr-gold-royal" />
                    <span>Offers & Coupons</span>
                  </span>
                  {appliedCoupon && (
                    <button 
                      onClick={removeCoupon} 
                      className="text-red-500 hover:text-red-700 text-[11px]"
                    >
                      Remove
                    </button>
                  )}
                </div>

                {appliedCoupon ? (
                  <div className="bg-[#f7eaea]/50 text-[#650709] border border-[#650709]/20 px-3 py-2 rounded-xl text-xs flex items-center justify-between">
                    <div>
                      <span className="font-bold">{appliedCoupon.code}</span>
                      <p className="text-[11px] text-[#6d4b4d]">{appliedCoupon.description}</p>
                    </div>
                    <Check className="w-4 h-4 text-[#650709]" />
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Use GIRIVALAM10 or ROYAL50"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 text-xs px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl uppercase tracking-wider focus:outline-none focus:border-spr-green-forest"
                    />
                    <button
                      onClick={() => applyCoupon(couponCode)}
                      className="px-3.5 py-2 bg-stone-800 text-white text-xs font-semibold rounded-xl hover:bg-stone-900 transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                )}
                {couponError && (
                  <p className="text-[11px] text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {couponError}
                  </p>
                )}
              </div>

              {/* Customer Details Form */}
              <div className="bg-white p-3.5 rounded-2xl border border-stone-200 space-y-3">
                <h4 className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-spr-green-forest" />
                  <span>Order Information</span>
                </h4>

                <div className="space-y-2 text-xs">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Full Name *"
                      value={customerDetails.name}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, name: e.target.value })}
                      className={`w-full px-3 py-2 bg-stone-50 rounded-xl border ${formErrors.name ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:border-spr-green-forest`}
                    />
                    {formErrors.name && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.name}</p>}
                  </div>

                  <div>
                    <input
                      type="tel"
                      placeholder="WhatsApp Mobile Number *"
                      value={customerDetails.phone}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, phone: e.target.value })}
                      className={`w-full px-3 py-2 bg-stone-50 rounded-xl border ${formErrors.phone ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:border-spr-green-forest`}
                    />
                    {formErrors.phone && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.phone}</p>}
                  </div>

                  {orderType === 'dine-in' && (
                    <input
                      type="text"
                      placeholder="Table Number (e.g. Table #5 or 'Waiting for Table')"
                      value={customerDetails.tableNumber}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, tableNumber: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-50 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest"
                    />
                  )}

                  {orderType === 'delivery' && (
                    <div className="space-y-2">
                      <textarea
                        rows={2}
                        placeholder="Delivery Address in Thiruvannamalai *"
                        value={customerDetails.address}
                        onChange={(e) => setCustomerDetails({ ...customerDetails, address: e.target.value })}
                        className={`w-full px-3 py-2 bg-stone-50 rounded-xl border ${formErrors.address ? 'border-red-400' : 'border-stone-200'} focus:outline-none focus:border-spr-green-forest`}
                      />
                      {formErrors.address && <p className="text-[10px] text-red-500 mt-0.5">{formErrors.address}</p>}
                      <input
                        type="text"
                        placeholder="Landmark (e.g., Near Ramana Ashram, East Gopuram)"
                        value={customerDetails.landmark}
                        onChange={(e) => setCustomerDetails({ ...customerDetails, landmark: e.target.value })}
                        className="w-full px-3 py-2 bg-stone-50 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest"
                      />
                    </div>
                  )}

                  {orderType === 'takeaway' && (
                    <select
                      value={customerDetails.pickupTime}
                      onChange={(e) => setCustomerDetails({ ...customerDetails, pickupTime: e.target.value })}
                      className="w-full px-3 py-2 bg-stone-50 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest"
                    >
                      <option value="ASAP (15-20 mins)">ASAP (15-20 mins)</option>
                      <option value="In 30 mins">In 30 mins</option>
                      <option value="In 45 mins">In 45 mins</option>
                      <option value="In 1 hour">In 1 hour</option>
                      <option value="Evening (6:30 PM - 8:00 PM)">Evening (6:30 PM - 8:00 PM)</option>
                      <option value="Night (8:00 PM - 10:00 PM)">Night (8:00 PM - 10:00 PM)</option>
                    </select>
                  )}

                  <input
                    type="text"
                    placeholder="Dietary preferences (e.g. no onion/garlic, less spicy)"
                    value={customerDetails.instructions}
                    onChange={(e) => setCustomerDetails({ ...customerDetails, instructions: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest"
                  />
                </div>
              </div>

              {/* Bill Details */}
              <div className="bg-white p-3.5 rounded-2xl border border-stone-200 space-y-2 text-xs">
                <h4 className="font-bold text-stone-700 mb-1">Bill Breakdown</h4>
                
                <div className="flex justify-between text-stone-600">
                  <span>Item Total</span>
                  <span>₹{subtotal}</span>
                </div>

                {packagingFee > 0 && (
                  <div className="flex justify-between text-stone-600">
                    <span>Eco-friendly Packaging</span>
                    <span>₹{packagingFee}</span>
                  </div>
                )}

                {orderType === 'delivery' && (
                  <div className="flex justify-between text-stone-600">
                    <span>Delivery Charge</span>
                    <span>{deliveryFee === 0 ? <span className="text-[#650709] font-bold">FREE</span> : `₹${deliveryFee}`}</span>
                  </div>
                )}

                <div className="flex justify-between text-stone-600">
                  <span>Govt GST (5%)</span>
                  <span>₹{gst}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#650709] font-bold">
                    <span>Discount</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-stone-100 flex justify-between text-sm font-bold text-stone-900">
                  <span>To Pay</span>
                  <span className="text-spr-green-forest">₹{grandTotal}</span>
                </div>
              </div>
            </div>
          )}

          {/* Checkout Footer */}
          {cartItems.length > 0 && (
            <div className="p-4 bg-white border-t border-stone-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-stone-500">Order Total:</span>
                <span className="font-royal text-lg font-bold text-spr-green-dark">₹{grandTotal}</span>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-3.5 px-4 rounded-full bg-[#650709] hover:bg-[#3d0406] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]"
              >
                <span>Send Order via WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[10px] text-center text-stone-400">
                ⚡ Instant confirmation directly with Sri Padmavati Restaurant manager
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
