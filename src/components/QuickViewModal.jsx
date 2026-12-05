import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import {
  X,
  Star,
  Clock,
  Users,
  Plus,
  Minus,
  Check,
  Flame,
  Box,
  Image as ImageIcon,
  Share2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import VegBadge from './VegBadge';
import Dish3DViewer from './Dish3DViewer';
import { getGeneratedModelKey } from '../utils/generatedDishModels';
import { getDish3DMeta } from '../utils/dish3dMeta';

const Img2ThreeDishViewer = lazy(() => import('./Img2ThreeDishViewer'));

export default function QuickViewModal() {
  const {
    quickViewItem,
    setQuickViewItem,
    quickViewMode,
    setQuickViewMode,
    addToCart,
    openCart,
  } = useCart();
  const [qty, setQty] = useState(1);
  const [specialNote, setSpecialNote] = useState('');
  const [added, setAdded] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setQty(1);
    setSpecialNote('');
    setAdded(false);
    setCopiedLink(false);
  }, [quickViewItem?.id]);

  const dish3dMeta = useMemo(() => getDish3DMeta(quickViewItem), [quickViewItem]);

  if (!quickViewItem) return null;

  const handleAdd = () => {
    addToCart(quickViewItem, qty, specialNote);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setQuickViewItem(null);
      openCart();
    }, 600);
  };

  const handleCopy3DLink = async () => {
    const shareUrl = `${window.location.origin}/menu?dish=${encodeURIComponent(quickViewItem.id)}&view=3d`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Clipboard may be restricted in some contexts
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4">
      <div
        className="fixed inset-0 bg-[#3d0406]/65 backdrop-blur-xs transition-opacity"
        onClick={() => setQuickViewItem(null)}
      />

      <div className="relative bg-[#ffffff] rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#650709]/20 z-10 animate-fade-in">
        {/* Top Bar Controls: View Mode Switcher + Close */}
        <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center p-1 rounded-full bg-[#ffffff]/95 backdrop-blur-sm border border-[#650709]/15 shadow-sm">
            <button
              type="button"
              onClick={() => setQuickViewMode('photo')}
              data-testid="quickview-mode-photo"
              className={`px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 transition-colors ${
                quickViewMode === 'photo'
                  ? 'bg-[#650709] text-white'
                  : 'text-[#6d4b4d] hover:text-[#650709]'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Photo &amp; Details</span>
            </button>
            <button
              type="button"
              onClick={() => setQuickViewMode('3d')}
              data-testid="quickview-mode-3d"
              className={`px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 transition-colors ${
                quickViewMode === '3d'
                  ? 'bg-[#650709] text-white'
                  : 'text-[#6d4b4d] hover:text-[#650709]'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>3D View</span>
            </button>
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopy3DLink}
              title="Copy 3D dish link"
              aria-label="Copy 3D dish link"
              className="p-2 rounded-full bg-[#ffffff]/90 hover:bg-white text-[#650709] border border-[#650709]/15 shadow-sm transition-colors"
            >
              {copiedLink ? <Check className="w-4 h-4 text-[#650709]" /> : <Share2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setQuickViewItem(null)}
              aria-label="Close dish preview"
              className="p-2 rounded-full bg-[#ffffff]/90 hover:bg-white text-[#151815] border border-[#650709]/15 shadow-sm transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Visual Stage: 3D Interactive View OR High-Res Photo */}
        {quickViewMode === '3d' ? (
          <div className="pt-12 bg-[#ffffff] border-b border-[#650709]/10">
            {getGeneratedModelKey(quickViewItem) ? (
              <Suspense fallback={<div className="h-72 sm:h-80 flex items-center justify-center text-xs text-[#686a63]">Loading 3D dish…</div>}>
                <Img2ThreeDishViewer dish={quickViewItem} />
              </Suspense>
            ) : (
              <Dish3DViewer dish={quickViewItem} />
            )}
          </div>
        ) : (
          <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#ffffff]">
            <img loading="lazy" decoding="async"
              src={quickViewItem.image}
              alt={quickViewItem.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <p className="text-[11px] text-[#f7eaea] font-semibold">
                {dish3dMeta.vessel} · {dish3dMeta.dimensions}
              </p>
            </div>
          </div>
        )}

        {/* Body Details */}
        <div className="p-5 sm:p-6 space-y-4 text-[#151815]">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <VegBadge />
                {quickViewItem.code && (
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#ffffff] text-[#650709] border border-[#650709]/15">
                    #{quickViewItem.code}
                  </span>
                )}
                {quickViewItem.isChefSpecial && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#f3ebd8] text-[#7a5620] border border-[#c69b52]/35">
                    Chef Signature
                  </span>
                )}
              </div>
              <h3 className="font-royal text-xl sm:text-2xl font-bold text-[#650709]">
                {quickViewItem.name}
              </h3>
              {quickViewItem.tamilName && (
                <p className="text-xs text-[#8c6323] font-semibold">
                  {quickViewItem.tamilName}
                </p>
              )}
            </div>

            <div className="text-right shrink-0">
              <span className="font-royal text-2xl font-bold text-[#151815] block">
                ₹{quickViewItem.price}
              </span>
              <div className="inline-flex items-center gap-1 bg-[#f3ebd8] text-[#7a5620] px-2 py-0.5 rounded-full border border-[#c69b52]/30 text-[11px] font-semibold mt-1">
                <Star className="w-3 h-3 fill-[#c69b52] text-[#c69b52]" />
                <span>{quickViewItem.rating}</span>
                <span className="opacity-70">({quickViewItem.reviewsCount})</span>
              </div>
            </div>
          </div>

          <div className="bg-[#ffffff] p-3.5 rounded-2xl border border-[#650709]/10 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c6323]">
              About This Dish
            </span>
            <p className="text-xs sm:text-sm text-[#151815] leading-relaxed">
              {quickViewItem.description}
            </p>
            <p className="text-[11px] text-[#5c5f58] pt-0.5">
              Plating: <strong className="text-[#650709]">{dish3dMeta.vessel}</strong> ({dish3dMeta.dimensions}) · {dish3dMeta.accentNote}
            </p>
          </div>

          {/* Plating & Preparation Specs */}
          <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#650709]/10 text-center text-xs">
            <div className="bg-[#ffffff] p-2.5 rounded-xl">
              <span className="text-[#5c5f58] block text-[10px]">Preparation</span>
              <span className="font-semibold text-[#151815] flex items-center justify-center gap-1 mt-0.5">
                <Clock className="w-3 h-3 text-[#650709]" />
                {quickViewItem.prepTime}
              </span>
            </div>

            <div className="bg-[#ffffff] p-2.5 rounded-xl">
              <span className="text-[#5c5f58] block text-[10px]">Portion</span>
              <span className="font-semibold text-[#151815] flex items-center justify-center gap-1 mt-0.5">
                <Users className="w-3 h-3 text-[#650709]" />
                {quickViewItem.serves}
              </span>
            </div>

            <div className="bg-[#ffffff] p-2.5 rounded-xl">
              <span className="text-[#5c5f58] block text-[10px]">Spice Meter</span>
              <span className="font-semibold capitalize text-[#151815] flex items-center justify-center gap-1 mt-0.5">
                <Flame className="w-3 h-3 text-[#8c6323]" />
                {quickViewItem.spiceLevel}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#6d4b4d] mb-1">
              Customization / Cooking Note (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Extra crispy, less oil, separate chutney"
              value={specialNote}
              onChange={(e) => setSpecialNote(e.target.value)}
              className="w-full text-xs px-3 py-2 bg-[#ffffff] border border-[#650709]/15 rounded-xl focus:outline-none focus:border-[#650709]"
            />
          </div>

          {/* Action Row */}
          <div className="pt-1 flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[#ffffff] p-1 rounded-full border border-[#650709]/12">
              <button
                type="button"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#151815] shadow-xs"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center text-xs font-bold text-[#151815]">{qty}</span>
              <button
                type="button"
                onClick={() => setQty(qty + 1)}
                className="w-8 h-8 rounded-full bg-[#650709] text-white flex items-center justify-center shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 py-3 px-4 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                added
                  ? 'bg-[#3d0406] text-[#f7eaea]'
                  : 'bg-[#650709] hover:bg-[#3d0406] text-white shadow-md'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Plate!</span>
                </>
              ) : (
                <span>Add to Order · ₹{quickViewItem.price * qty}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
