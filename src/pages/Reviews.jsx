import React, { useEffect, useMemo, useState } from 'react';
import {
  Star,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Quote,
  Trash2,
  X,
} from 'lucide-react';
import { siteReviews } from '../data/siteReviews';

const STORAGE_KEY = 'spr_site_reviews';

function loadLocalReviews() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    return saved
      .filter(
        (review) =>
          review &&
          typeof review.id === 'string' &&
          typeof review.author === 'string' &&
          typeof review.text === 'string' &&
          Number.isFinite(review.rating) &&
          review.rating >= 1 &&
          review.rating <= 5
      )
      .slice(0, 50)
      .map((review) => ({
        id: review.id,
        author: review.author.slice(0, 60),
        location: typeof review.location === 'string' ? review.location.slice(0, 60) : 'Guest',
        rating: review.rating,
        date: typeof review.date === 'string' ? review.date.slice(0, 40) : '',
        text: review.text.slice(0, 1000),
        local: true,
      }));
  } catch {
    return [];
  }
}

function Stars({ rating }) {
  const filled = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
  return (
    <div className="flex items-center text-[#c69b52] gap-1" aria-label={`${rating || 0} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`w-4 h-4 ${i < filled ? 'fill-current' : 'opacity-30'}`} />
      ))}
    </div>
  );
}

const emptyForm = { author: '', location: '', rating: 5, text: '' };

export default function Reviews() {
  const [localReviews, setLocalReviews] = useState(loadLocalReviews);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(localReviews.map(({ local, ...review }) => review)));
    } catch {
      // Storage can be unavailable (private mode / full quota) — reviews still show for this session.
    }
  }, [localReviews]);

  const reviews = useMemo(() => [...localReviews, ...siteReviews], [localReviews]);
  const totalReviews = reviews.length;
  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / (totalReviews || 1);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.author.trim()) nextErrors.author = 'Please enter your name';
    if (!form.text.trim() || form.text.trim().length < 10) {
      nextErrors.text = 'Please write at least 10 characters about your visit';
    }
    if (!Number.isInteger(form.rating) || form.rating < 1 || form.rating > 5) {
      nextErrors.rating = 'Please choose a rating';
    }
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const review = {
      id: `local-${Date.now()}`,
      author: form.author.trim().slice(0, 60),
      location: form.location.trim().slice(0, 60) || 'Guest',
      rating: form.rating,
      date: new Intl.DateTimeFormat('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        timeZone: 'Asia/Kolkata',
      }).format(new Date()),
      text: form.text.trim().slice(0, 1000),
      local: true,
    };

    setLocalReviews((current) => [review, ...current]);
    setForm(emptyForm);
    setErrors({});
    setFormOpen(false);
    setSubmitted(true);
  };

  const openForm = () => {
    setSubmitted(false);
    setFormOpen(true);
  };

  return (
    <div className="space-y-12 sm:space-y-16 pb-20 pt-6">
      {/* Header */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <div className="eyebrow">
          <Sparkles className="w-3.5 h-3.5" />
          <span>WORDS FROM OUR GUESTS</span>
        </div>

        <h1 className="spr-heading">
          Warm words from <em>our guests.</em>
        </h1>

        <p className="text-xs sm:text-sm text-[#686a63] max-w-xl mx-auto">
          Every visit is a story we are grateful for. Here is what diners have shared about our
          food, service and temple-town hospitality.
        </p>
      </section>

      {/* Ratings Summary Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-spr-gold/40 shadow-royal grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 text-center md:border-r md:border-stone-200 md:pr-6 space-y-2">
            <span className="font-royal text-5xl sm:text-6xl font-extrabold text-stone-900">
              {averageRating.toFixed(1)}
            </span>
            <div className="flex items-center justify-center">
              <Stars rating={averageRating} />
            </div>
            <p className="text-xs text-stone-500 font-medium">Based on {totalReviews} guest reviews</p>
          </div>

          <div className="md:col-span-5 space-y-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
            <p className="font-royal text-lg font-bold text-[#650709]">
              Served with care, remembered with warmth.
            </p>
            <p>
              From quick Girivalam breakfasts to leisurely family thalis, our guests are at the
              heart of everything we do. Their words tell our story better than we can.
            </p>
            <p className="flex items-start gap-2 text-[#686a63]">
              <CheckCircle2 className="w-4 h-4 mt-0.5 text-[#650709] shrink-0" />
              <span>Pure vegetarian kitchen, fresh dishes and warm hospitality.</span>
            </p>
          </div>

          <div className="md:col-span-3 text-center md:text-right space-y-2">
            <button
              type="button"
              onClick={openForm}
              aria-expanded={formOpen}
              aria-controls="share-experience-form"
              className="w-full px-4 sm:px-6 py-3 bg-[#650709] hover:bg-[#3d0406] text-white rounded-2xl text-xs font-bold shadow-md transition-all inline-flex items-center justify-center gap-2 active-press"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Share Your Experience</span>
            </button>
            <p className="text-[10px] text-stone-400" aria-live="polite">
              {submitted
                ? 'Thank you — your review has been added.'
                : 'Tell us about your visit — we would love to hear it'}
            </p>
          </div>
        </div>
      </section>

      {/* Inline review form */}
      {formOpen && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6" id="share-experience-form">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-spr-gold/40 shadow-app-card space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-royal text-xl font-bold text-[#650709]">Share your experience</h2>
                <p className="text-xs text-stone-500 mt-1">
                  Reviews you add here are saved in this browser only.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close review form"
                className="p-1.5 rounded-xl hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="review-author" className="block text-xs font-bold text-stone-700">
                  Your name *
                </label>
                <input
                  id="review-author"
                  value={form.author}
                  onChange={(e) => updateField('author', e.target.value)}
                  maxLength={60}
                  placeholder="e.g. Anandhi R."
                  aria-invalid={!!errors.author}
                  aria-describedby={errors.author ? 'review-author-error' : undefined}
                  className={`w-full px-3 py-2 bg-stone-50 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#650709]/30 ${
                    errors.author ? 'border-red-400' : 'border-stone-200'
                  }`}
                />
                {errors.author && (
                  <p id="review-author-error" className="text-[11px] text-red-600">{errors.author}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="review-location" className="block text-xs font-bold text-stone-700">
                  City <span className="font-normal text-stone-400">(optional)</span>
                </label>
                <input
                  id="review-location"
                  value={form.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  maxLength={60}
                  placeholder="e.g. Tiruvannamalai"
                  className="w-full px-3 py-2 bg-stone-50 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#650709]/30"
                />
              </div>
            </div>

            <fieldset className="space-y-2">
              <legend className="text-xs font-bold text-stone-700">Your rating *</legend>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => updateField('rating', value)}
                    aria-label={`${value} out of 5 stars`}
                    aria-pressed={form.rating === value}
                    className="p-1 rounded-lg hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-[#650709]/30"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        value <= form.rating ? 'fill-[#c69b52] text-[#c69b52]' : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              {errors.rating && <p className="text-[11px] text-red-600">{errors.rating}</p>}
            </fieldset>

            <div className="space-y-1.5">
              <label htmlFor="review-text" className="block text-xs font-bold text-stone-700">
                Your review *
              </label>
              <textarea
                id="review-text"
                value={form.text}
                onChange={(e) => updateField('text', e.target.value)}
                rows={4}
                maxLength={1000}
                placeholder="What did you enjoy about your visit?"
                aria-invalid={!!errors.text}
                aria-describedby={errors.text ? 'review-text-error' : undefined}
                className={`w-full px-3 py-2 bg-stone-50 rounded-xl border text-sm resize-y focus:outline-none focus:ring-2 focus:ring-[#650709]/30 ${
                  errors.text ? 'border-red-400' : 'border-stone-200'
                }`}
              />
              <div className="flex justify-between gap-3">
                {errors.text ? (
                  <p id="review-text-error" className="text-[11px] text-red-600">{errors.text}</p>
                ) : (
                  <span />
                )}
                <span className="text-[10px] text-stone-400">{form.text.length}/1000</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="px-6 py-3 bg-[#650709] hover:bg-[#3d0406] text-white rounded-2xl text-xs font-bold shadow-md transition-all active-press"
              >
                Post Review
              </button>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="px-5 py-3 text-xs font-bold text-stone-600 hover:text-stone-900 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Guest Reviews Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Guest reviews">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-3xl p-6 border border-stone-200 shadow-app-card flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <Stars rating={review.rating} />
                  <span className="text-[11px] text-stone-400 whitespace-nowrap">{review.date}</span>
                </div>

                <Quote className="w-5 h-5 text-spr-gold/60" aria-hidden="true" />
                <p className="text-sm text-stone-700 leading-relaxed">{review.text}</p>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-[#f7eaea] text-[#650709] flex items-center justify-center text-sm font-bold shrink-0">
                  {review.author.charAt(0)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-stone-800 truncate">
                    {review.author}
                  </span>
                  <span className="block text-[10px] text-stone-400">
                    {review.local ? `${review.location} · Added by you` : review.location}
                  </span>
                </span>
                {review.local && (
                  <button
                    type="button"
                    onClick={() =>
                      setLocalReviews((current) => current.filter((item) => item.id !== review.id))
                    }
                    aria-label={`Remove your review from ${review.author}`}
                    className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
