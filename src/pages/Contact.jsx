import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Compass,
  ExternalLink
} from 'lucide-react';
import { WHATSAPP_PHONE } from '../context/CartContext';
import { MAP_DIRECTIONS_URL, MAP_EMBED_URL } from '../data/location';
import SreyaPalaceShowcase, { SreyaPalaceLogo } from '../components/SreyaPalaceShowcase';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Dining Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const msg = `*🙏 SRI PADMAVATI RESTAURANT - CONTACT INQUIRY*\n` +
      `==============================\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📞 *Phone:* ${formData.phone}\n` +
      `✉️ *Email:* ${formData.email || 'N/A'}\n` +
      `📌 *Subject:* ${formData.subject}\n` +
      `💬 *Message:* ${formData.message}\n` +
      `==============================`;

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-12 sm:space-y-16 pb-20 pt-6">
      
      {/* Header */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <div className="eyebrow">
          <Sparkles className="w-3.5 h-3.5" />
          <span>WARM HOSPITALITY</span>
        </div>

        <h1 className="spr-heading">
          Visit us in <em>Thiruvannamalai.</em>
        </h1>

        <p className="text-xs sm:text-sm text-[#686a63] max-w-xl mx-auto">
          We are located on the Ground Floor at @SREYA PALACE in Gandhinagar, Tiruvannamalai — ~1.5 km from Sri Arunachaleswara Temple. Reach us by phone, WhatsApp, or visit us in person.
        </p>
      </section>

      {/* 4 Info Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <a
            href="tel:+917550255256"
            className="bg-[#ffffff] p-5 rounded-3xl border border-[#650709]/10 shadow-app-card hover:shadow-royal transition-all space-y-2 block"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#f7eaea] text-[#650709] flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <h4 className="font-royal text-base font-bold text-[#151815]">Restaurant Orders</h4>
            <p className="text-xs text-[#650709] font-bold">+91 7550 255 256</p>
            <p className="text-[11px] text-[#686a63] font-medium">Sreya Palace Rooms/Hall: 72 000 88 007</p>
          </a>

          <a
            href={`https://wa.me/${WHATSAPP_PHONE}`}
            target="_blank"
            rel="noreferrer"
            className="bg-[#ffffff] p-5 rounded-3xl border border-[#650709]/10 shadow-app-card hover:shadow-royal transition-all space-y-2 block"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#f7eaea] text-[#650709] flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </div>
            <h4 className="font-royal text-base font-bold text-[#151815]">WhatsApp Orders</h4>
            <p className="text-xs text-[#650709] font-bold">+91 7550 255 256</p>
            <p className="text-[11px] text-[#686a63] font-medium">Book takeaway &amp; table requests</p>
          </a>

          <div className="bg-[#ffffff] p-5 rounded-3xl border border-[#650709]/10 shadow-app-card space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-[#f3ebd8] text-[#a57c38] flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="font-royal text-base font-bold text-[#151815]">Dining Timings</h4>
            <p className="text-[11px] text-[#151815] font-semibold">Breakfast: 7:30 AM – 10:30 AM</p>
            <p className="text-[11px] text-[#686a63]">Lunch: 12 PM – 3 PM · Dinner: 6 PM – 10 PM</p>
          </div>

          <a
            href={MAP_DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="bg-[#ffffff] p-5 rounded-3xl border border-[#650709]/10 shadow-app-card hover:shadow-royal transition-all space-y-2 block"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#f7eaea] text-[#650709] flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <SreyaPalaceLogo className="h-10 w-auto" />
            </div>
            <h4 className="font-royal text-base font-bold text-[#151815]">Ground Floor Venue</h4>
            <p className="text-xs text-[#650709] font-semibold">21/16, 4th Street, Gandhinagar, Tiruvannamalai - 606601</p>
            <p className="text-[11px] text-[#686a63]">Get directions on Google Maps</p>
          </a>

        </div>
      </section>

      {/* Form & Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Inquiry Form (lg:col-span-6) */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-spr-gold/40 shadow-royal">
            <h3 className="font-royal text-2xl font-bold text-stone-900 mb-1">
              Send an Inquiry or Message
            </h3>
            <p className="text-xs text-stone-500 mb-6">
              Our restaurant management team is happy to answer questions regarding banquet bookings, Girivalam bus packs, or special sattvic requests.
            </p>

            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                <h4 className="font-royal text-xl font-bold text-stone-900">Message Forwarded to WhatsApp!</h4>
                <p className="text-xs text-stone-600 max-w-sm mx-auto">
                  Thank you! Our front desk team will attend to your request promptly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 bg-spr-sand text-spr-green-forest rounded-xl text-xs font-bold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Balasubramanian"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest bg-stone-50"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Mobile / WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 98401 23456"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest bg-stone-50"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Email Address (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest bg-stone-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest bg-stone-50"
                  >
                    <option value="General Dining Inquiry">General Dining Inquiry</option>
                    <option value="Girivalam Yatri Pack Bulk Order">Girivalam Yatri Pack Bulk Order</option>
                    <option value="Family / Tour Group Table Reservation">Family / Tour Group Table Reservation</option>
                    <option value="Catering / Event Inquiry">Catering / Event Inquiry</option>
                    <option value="Guest Feedback / Compliments">Guest Feedback / Compliments</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Your Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us how we can assist you..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:border-spr-green-forest bg-stone-50"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-spr-green-forest hover:bg-spr-green-dark text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message via WhatsApp Concierge</span>
                </button>
              </form>
            )}
          </div>

          {/* Location Details & Live Map (lg:col-span-6) */}
          <div className="lg:col-span-6 space-y-6">
            <SreyaPalaceShowcase variant="compact" />

            <div className="bg-spr-sand/50 rounded-3xl p-6 border border-spr-gold/40 shadow-xs space-y-3 text-xs text-stone-700">
              <h4 className="font-royal text-lg font-bold text-stone-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-spr-green-forest" />
                <span>Directions & Guide</span>
              </h4>

              <p className="leading-relaxed">
                <strong>Address:</strong> Sri Padmavati Restaurant, Ground Floor, @SREYA PALACE, 21/16, 4th Street, Gandhinagar, Tiruvannamalai - 606601.
              </p>

              <div className="pt-1 space-y-1.5 text-stone-600">
                <p>• <strong>Breakfast:</strong> 7:30 AM – 10:30 AM (Hot/Cold Drinks from 7:00 AM)</p>
                <p>• <strong>Lunch:</strong> 12:00 PM – 3:00 PM (Fresh Juice 8:00 AM – 10:00 PM)</p>
                <p>• <strong>Dinner &amp; Tandoori:</strong> 6:00 PM – 10:00 PM (Starters up to 10:30 PM)</p>
                <p>• <strong>Room &amp; Party Hall (@ Sreya Palace):</strong> +91 72000 88007</p>
              </div>

              <div className="pt-2">
                <a
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-spr-green-forest hover:underline"
                >
                  <span>Get directions in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="rounded-3xl overflow-hidden border border-spr-gold/40 shadow-md h-80 bg-stone-200">
              <iframe
                title="Sri Padmavati Restaurant Location Map"
                src={MAP_EMBED_URL}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
