import React from 'react';
import { motion } from 'motion/react';
import { Watch } from '../../types';
import { WatchCard } from '../WatchCard';
import { Sparkles, ShieldCheck, ArrowDown } from 'lucide-react';
import { HERO_IMAGES } from '../../data/watches';

interface FeaturedSectionProps {
  watches: Watch[];
  onQuickView: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onToggleWishlist: (watch: Watch) => void;
  wishlistIds: string[];
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({
  watches,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const featuredWatches = watches.filter((w) => w.category.includes('featured'));

  return (
    <section id="featured" className="relative pt-8 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Hero Header Section */}
      <div className="relative rounded-3xl overflow-hidden border border-zinc-800 bg-[#0A0B0E] p-8 sm:p-12 lg:p-16 mb-20 shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGES.warrior}
            alt="Monochrome Warrior Hero"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter contrast-125 brightness-40 opacity-50 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0B0E] via-[#0A0B0E]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-700/80 backdrop-blur-md text-slate-200 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(255,255,255,0.1)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-slate-200" />
            FORGED IN SHARP METALLIC STEEL &bull; GENEVA
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl font-extrabold text-white font-serif tracking-tight leading-none"
          >
            TIMELESS PRECISION. <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-100 via-white to-slate-400 drop-shadow-[0_10px_30px_rgba(255,255,255,0.2)]">
              UNCOMPROMISING LUXURY.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm sm:text-base text-zinc-300 font-sans font-light leading-relaxed max-w-xl"
          >
            Crafted from gunmetal steel, dark carbide, and sapphire crystal. Monochrome Sons delivers modern Swiss horological mastery in sharp steamy grey aesthetics.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="pt-4 flex flex-wrap items-center gap-6 text-xs font-mono text-zinc-400"
          >
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-slate-300" /> 5-YEAR INTERNATIONAL WARRANTY
            </span>
            <span>&bull;</span>
            <span>300M DEEP WATERPROOF</span>
            <span>&bull;</span>
            <span>AUTOMATIC CALIBERS</span>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 right-8 hidden sm:flex items-center gap-3 text-xs font-mono text-zinc-500 uppercase tracking-widest">
          <span>EXPLORE FEATURED</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-zinc-800 gap-4">
        <div>
          <span className="text-xs font-mono tracking-[0.3em] text-slate-400 uppercase block mb-1">
            CURATED SELECTION
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif tracking-wide">
            FEATURED TIMEPIECES
          </h2>
        </div>
        <p className="text-xs font-mono text-zinc-500 max-w-xs">
          Interactive 3D preview available for every timepiece. Drag cards to view 360 degree reflections.
        </p>
      </div>

      {/* Floating Metallic Cards Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredWatches.map((watch) => (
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
