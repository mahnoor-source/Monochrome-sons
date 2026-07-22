import React from 'react';
import { motion } from 'motion/react';
import { Watch } from '../../types';
import { WatchCard } from '../WatchCard';
import { Sparkles, Award, Star } from 'lucide-react';

interface BestSellersSectionProps {
  watches: Watch[];
  onQuickView: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onToggleWishlist: (watch: Watch) => void;
  wishlistIds: string[];
}

export const BestSellersSection: React.FC<BestSellersSectionProps> = ({
  watches,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const bestSellers = watches.filter((w) => w.isBestSeller || w.category.includes('bestsellers'));

  return (
    <section id="bestsellers" className="relative pt-8 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-zinc-800 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] text-slate-300 uppercase mb-1">
            <Award className="w-4 h-4 text-slate-200" />
            <span>GLOBAL HALL OF FAME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif tracking-wide">
            BEST SELLERS COLLECTION
          </h2>
        </div>
        <p className="text-xs font-mono text-zinc-400 max-w-xs">
          The most coveted timepieces chosen by collectors and horology aficionados worldwide.
        </p>
      </div>

      {/* Grid with staggered entrance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {bestSellers.map((watch, index) => (
          <motion.div
            key={watch.id}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <WatchCard
              watch={watch}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(watch.id)}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};
