import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Watch } from '../../types';
import { WatchCard } from '../WatchCard';
import { HERO_IMAGES } from '../../data/watches';
import { Heart, Gift, Sparkles } from 'lucide-react';
import { audioEngine } from '../../utils/audio';

interface CoupleSectionProps {
  watches: Watch[];
  onQuickView: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onToggleWishlist: (watch: Watch) => void;
  wishlistIds: string[];
}

const SUB_CATEGORIES = [
  'ALL PAIRS',
  'Matching Watches',
  'Anniversary Collection',
  'Wedding Collection',
  'Gift Collection',
] as const;

export const CoupleSection: React.FC<CoupleSectionProps> = ({
  watches,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const [selectedSub, setSelectedSub] = useState<(typeof SUB_CATEGORIES)[number]>('ALL PAIRS');

  const coupleWatches = watches.filter((w) => w.category.includes('couple'));

  const filteredCouple = coupleWatches.filter((w) => {
    if (selectedSub === 'ALL PAIRS') return true;
    return w.coupleSubCategory === selectedSub;
  });

  return (
    <section id="couple" className="relative pt-8 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Hero Banner: Stylish Luxury Couple */}
      <div className="relative rounded-3xl overflow-hidden border border-zinc-800 bg-[#0A0A0C] h-[480px] sm:h-[550px] mb-16 shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
        <img
          src={HERO_IMAGES.couple}
          alt="Stylish Luxury Couple Wearing Matching Watches"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter contrast-125 brightness-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C] via-[#0A0A0C]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-transparent" />

        <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end max-w-2xl space-y-4">
          <span className="text-xs font-mono tracking-[0.4em] text-slate-300 uppercase flex items-center gap-2">
            <Heart className="w-4 h-4 text-slate-300 fill-slate-300/20" />
            THE COUPLE COLLECTION
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white font-serif tracking-tight">
            TIMELESS TOGETHER
          </h1>
          <p className="text-sm text-zinc-300 font-sans font-light leading-relaxed max-w-lg">
            Symmetrical design engineering crafted for two lives bound by shared moments. Delivered in customized dual steel presentation chests with engraved laser plaques.
          </p>
        </div>
      </div>

      {/* Sub-Category Tabs */}
      <div className="mb-10 p-4 rounded-2xl bg-[#0D0E11] border border-zinc-800 flex items-center justify-center gap-2 flex-wrap">
        {SUB_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              audioEngine.playMetallicClick();
              setSelectedSub(cat);
            }}
            className={`px-4 py-2 text-xs font-mono tracking-wider rounded-xl border transition-all ${
              selectedSub === cat
                ? 'bg-gradient-to-r from-slate-200 via-white to-slate-300 text-black border-white font-bold shadow-[0_0_12px_rgba(255,255,255,0.3)]'
                : 'bg-black/40 text-zinc-400 border-zinc-800 hover:text-white hover:border-slate-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCouple.map((watch) => (
          <WatchCard
            key={watch.id}
            watch={watch}
            onQuickView={onQuickView}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            isWishlisted={wishlistIds.includes(watch.id)}
          />
        ))}
      </div>
    </section>
  );
};
