import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Watch } from '../types';
import { ThreeWatchCanvas } from './ThreeWatchCanvas';
import { Heart, Eye, ShoppingBag, Star, ShieldCheck, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface WatchCardProps {
  watch: Watch;
  onQuickView: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onToggleWishlist: (watch: Watch) => void;
  isWishlisted?: boolean;
}

export const WatchCard: React.FC<WatchCardProps> = ({
  watch,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  isWishlisted = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioEngine.playMetallicClick();
    onAddToCart(watch);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioEngine.playMetallicClick();
    onToggleWishlist(watch);
  };

  const handleQuickView = () => {
    audioEngine.playMetallicClick();
    onQuickView(watch);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleQuickView}
      className="group relative cursor-pointer flex flex-col bg-[#0B0C0F]/95 rounded-xl border border-zinc-800/80 hover:border-slate-400/60 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_25px_rgba(255,255,255,0.1)] overflow-hidden"
    >
      {/* Metallic Sharp Steel Gloss Sweep */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-slate-200/[0.05] to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      {/* Top Badges & Actions Bar */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {watch.isBestSeller && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono tracking-wider text-black font-bold bg-gradient-to-r from-slate-100 via-white to-slate-300 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.4)] uppercase">
              <Sparkles className="w-3 h-3 text-black" />
              BEST SELLER
            </span>
          )}
          {watch.isNewRelease && (
            <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-mono tracking-wider text-slate-200 bg-zinc-900/80 border border-slate-500/40 rounded-full shadow-sm uppercase">
              NEW
            </span>
          )}
          {watch.coupleType && (
            <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-mono tracking-wider text-slate-200 bg-black/80 border border-zinc-700/80 rounded-full shadow-sm uppercase">
              {watch.coupleType}
            </span>
          )}
        </div>

        {/* Wishlist Icon */}
        <button
          onClick={handleWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`p-2 rounded-full border transition-all duration-300 backdrop-blur-md ${
            isWishlisted
              ? 'bg-slate-200 border-white text-black shadow-[0_0_12px_rgba(255,255,255,0.6)]'
              : 'bg-black/50 border-zinc-800/80 text-zinc-400 hover:text-white hover:border-slate-400'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-black text-black' : ''}`} />
        </button>
      </div>

      {/* 3D Interactive Watch Stage */}
      <div className="relative w-full h-64 sm:h-72 flex items-center justify-center p-4 bg-gradient-to-b from-black/50 via-[#0a0b0d] to-[#0d0e12] overflow-hidden">
        {/* Metallic Radial Glow in background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none" />

        <ThreeWatchCanvas
          preset={watch['3dModelPreset']}
          dialColor={watch.dialColor}
          bezelColor={watch.bezelColor}
          accentColor={watch.accentColor}
          strapColor={watch.strapColor}
          interactive={isHovered}
          className="w-full h-full"
        />

        {/* Floating Quick View Overlay Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-auto"
        >
          <button
            onClick={handleQuickView}
            className="flex items-center gap-2 px-4 py-2 text-xs font-mono tracking-wider text-slate-100 uppercase bg-black/90 hover:bg-zinc-900 border border-slate-400/50 hover:border-white rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all"
          >
            <Eye className="w-3.5 h-3.5 text-slate-200" />
            3D QUICK VIEW
          </button>
        </motion.div>
      </div>

      {/* Product Information */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4 border-t border-zinc-800/60 bg-[#0B0C0E]">
        <div>
          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-1">
            <span className="uppercase tracking-widest text-slate-300 font-semibold">{watch.series}</span>
            <div className="flex items-center gap-1 text-slate-200">
              <Star className="w-3 h-3 fill-slate-200 text-slate-200" />
              <span>{watch.rating}</span>
              <span className="text-zinc-500">({watch.reviewsCount})</span>
            </div>
          </div>

          <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-slate-200 transition-colors font-serif">
            {watch.name}
          </h3>

          <p className="text-xs text-zinc-400 line-clamp-1 mt-1 font-sans font-light">
            {watch.tagline}
          </p>
        </div>

        {/* Price & Add To Cart Button */}
        <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between">
          <div>
            <span className="text-xs text-zinc-500 font-mono block uppercase">PRICE</span>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-white font-mono">
                ${watch.price.toLocaleString()}
              </span>
              {watch.originalPrice && (
                <span className="text-xs text-zinc-500 line-through font-mono">
                  ${watch.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 px-4 py-2 text-xs font-mono tracking-wider uppercase text-black font-bold bg-gradient-to-r from-slate-200 via-white to-slate-300 hover:from-white hover:to-slate-200 rounded-lg shadow-[0_0_15px_rgba(255,255,255,0.25)] active:scale-95 transition-all"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-black" />
            ADD TO CART
          </button>
        </div>

        {/* Mechanism tag & Water resistance guarantee */}
        <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono pt-1">
          <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 uppercase">
            {watch.mechanism}
          </span>
          <span className="flex items-center gap-1 text-zinc-400">
            <ShieldCheck className="w-3 h-3" />
            {watch.specs.waterResistance}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
