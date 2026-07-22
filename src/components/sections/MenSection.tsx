import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Watch, WatchMechanism } from '../../types';
import { WatchCard } from '../WatchCard';
import { HERO_IMAGES } from '../../data/watches';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { audioEngine } from '../../utils/audio';

interface MenSectionProps {
  watches: Watch[];
  onQuickView: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onToggleWishlist: (watch: Watch) => void;
  wishlistIds: string[];
}

const MECHANISM_FILTERS: { label: string; value: WatchMechanism | 'ALL' }[] = [
  { label: 'ALL MECHANISMS', value: 'ALL' },
  { label: 'AUTOMATIC', value: 'Automatic' },
  { label: 'CHRONOGRAPH', value: 'Chronograph' },
  { label: 'SKELETON', value: 'Skeleton' },
  { label: 'QUARTZ', value: 'Quartz' },
  { label: 'LEATHER', value: 'Leather' },
  { label: 'STEEL', value: 'Steel' },
];

export const MenSection: React.FC<MenSectionProps> = ({
  watches,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<WatchMechanism | 'ALL'>('ALL');

  const menWatches = watches.filter((w) => w.category.includes('men'));

  const filteredWatches = menWatches.filter((w) => {
    if (selectedFilter === 'ALL') return true;
    return w.mechanism === selectedFilter;
  });

  return (
    <section id="men" className="relative pt-8 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Hero Banner: Tailored Suit Man */}
      <div className="relative rounded-3xl overflow-hidden border border-zinc-800 bg-[#0A0A0C] h-[450px] sm:h-[520px] mb-16 shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
        <img
          src={HERO_IMAGES.men}
          alt="Gentleman in Black Tailored Suit"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top filter contrast-125 brightness-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C] via-[#0A0A0C]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-transparent" />

        <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end max-w-2xl space-y-4">
          <span className="text-xs font-mono tracking-[0.4em] text-slate-300 uppercase">
            GENTLEMEN'S HOROLOGY
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-serif tracking-tight">
            THE MEN'S COLLECTION
          </h1>
          <p className="text-sm text-zinc-300 font-sans font-light leading-relaxed max-w-lg">
            Impeccable architectural symmetry meets dark steel & gunmetal precision. Designed for executive presence and timeless authority.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="mb-10 p-4 rounded-2xl bg-[#0D0E11] border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
          <SlidersHorizontal className="w-4 h-4 text-slate-300" />
          <span>FILTER MECHANISM:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {MECHANISM_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => {
                audioEngine.playMetallicClick();
                setSelectedFilter(f.value);
              }}
              className={`px-3.5 py-1.5 text-xs font-mono tracking-wider rounded-lg border transition-all ${
                selectedFilter === f.value
                  ? 'bg-gradient-to-r from-slate-200 via-white to-slate-300 text-black border-white font-bold shadow-[0_0_12px_rgba(255,255,255,0.3)]'
                  : 'bg-black/40 text-zinc-400 border-zinc-800 hover:text-white hover:border-slate-400'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredWatches.length === 0 ? (
        <div className="p-12 text-center text-zinc-500 font-mono text-xs uppercase border border-dashed border-zinc-800 rounded-2xl">
          No timepieces found matching selected filter mechanism.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWatches.map((watch) => (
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
      )}
    </section>
  );
};
