import React, { useState } from 'react';
import { Sparkles, Eye, X, ZoomIn } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/galleryData';

export default function Gallery() {
  const [selectedCat, setSelectedCat] = useState('all');
  const [activePhoto, setActivePhoto] = useState(null);

  const filteredPhotos = selectedCat === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCat);

  return (
    <div className="space-y-12 sm:space-y-16 pb-20 pt-6">
      
      {/* Header */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-4">
        <div className="eyebrow">
          <Sparkles className="w-3.5 h-3.5" />
          <span>FROM OUR KITCHEN</span>
        </div>

        <h1 className="spr-heading">
          Gather around <em>the good stuff.</em>
        </h1>

        <p className="text-xs sm:text-sm text-[#686a63] max-w-xl mx-auto">
          A glimpse of our sunlit dining halls, glistening pure cow ghee dosas, sacred temple views, and spotless kitchens.
        </p>

        {/* Category Filter Pills */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-semibold transition-all ${
                selectedCat === cat.id
                  ? 'bg-spr-green-forest text-white shadow-xs'
                  : 'bg-white text-stone-700 border border-stone-200 hover:bg-spr-sand/50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Photo Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setActivePhoto(photo)}
              className="group relative bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-app-card hover:shadow-royal cursor-pointer transition-all duration-300"
            >
              <div
                className={`relative h-64 overflow-hidden ${
                  photo.isCutout
                    ? 'bg-gradient-to-b from-[#fbf8f1] via-[#f4ecda] to-[#eadcc0] px-4 pt-3'
                    : 'bg-stone-100'
                }`}
              >
                <img decoding="async"
                  src={photo.image}
                  alt={photo.title}
                  className={`w-full h-full group-hover:scale-105 transition-transform duration-500 ${
                    photo.isCutout ? 'object-contain object-bottom' : 'object-cover'
                  }`}
                  loading="lazy"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-spr-green-forest text-[10px] font-bold px-2.5 py-1 rounded-full border border-spr-gold shadow-xs">
                  {photo.tag}
                </div>

                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <h3 className="font-royal text-base font-bold leading-tight">
                    {photo.title}
                  </h3>
                  <p className="text-[11px] text-white/80 line-clamp-1">
                    {photo.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-stone-950/85 backdrop-blur-sm transition-opacity" 
            onClick={() => setActivePhoto(null)} 
          />
          <div className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-spr-gold animate-fade-in">
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[75vh] bg-stone-900 flex items-center justify-center overflow-hidden">
              <img loading="lazy" decoding="async"
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full h-full max-h-[75vh] object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 bg-white space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-spr-green-forest bg-spr-sand px-2 py-0.5 rounded">
                  {activePhoto.tag}
                </span>
              </div>
              <h3 className="font-royal text-xl font-bold text-stone-900">
                {activePhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600">
                {activePhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
