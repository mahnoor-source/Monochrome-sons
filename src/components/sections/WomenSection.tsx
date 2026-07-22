import React from 'react';
import { motion } from 'motion/react';
import { Watch } from '../../types';
import { WatchCard } from '../WatchCard';
import { HERO_IMAGES } from '../../data/watches';

interface WomenSectionProps {
  watches: Watch[];
  onQuickView: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onToggleWishlist: (watch: Watch) => void;
  wishlistIds: string[];
}

export const WomenSection: React.FC<WomenSectionProps> = ({
  watches,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const womenWatches = watches.filter((w) => w.category.includes('women'));

  return (
    <section id="women" className="relative pt-8 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Hero Banner: Haute Couture Woman */}
      <div className="relative rounded-3xl overflow-hidden border border-zinc-800/80 bg-[#0A0A0C] h-[450px] sm:h-[520px] mb-16 shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
        <img
          src={HERO_IMAGES.women}
          alt="Elegant Woman Wearing Haute Couture Accessories"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter contrast-110 brightness-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C] via-[#0A0A0C]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-transparent" />

        {/* Floating Glassmorphic Accent Overlay */}
        <div className="absolute top-10 right-10 hidden md:block p-6 rounded-2xl bg-black/60 backdrop-blur-xl border border-zinc-700/60 max-w-xs space-y-2 shadow-2xl">
          <span className="text-[10px] font-mono tracking-widest text-slate-300 uppercase">
            PETITE AUTOMATIC ARTISTRY
          </span>
          <p className="text-xs text-zinc-300 font-light leading-relaxed">
            33mm & 35mm proportioned steel cases with dark mother-of-pearl dials and silver diamond-cut hour markers.
          </p>
        </div>

        <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end max-w-2xl space-y-4">
          <span className="text-xs font-mono tracking-[0.4em] text-slate-300 uppercase">
            COUTURE STEEL & SILVER HOROLOGY
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-serif tracking-tight">
            THE WOMEN'S COLLECTION
          </h1>
          <p className="text-sm text-zinc-300 font-sans font-light leading-relaxed max-w-lg">
            Sculpted dark steel, silver mesh, and diamond-cut indices. Graceful strength crafted for extraordinary women.
          </p>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {womenWatches.map((watch) => (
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
