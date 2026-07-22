import React from 'react';
import { motion } from 'motion/react';
import { Watch } from '../../types';
import { WatchCard } from '../WatchCard';
import { Cpu, Wifi, Activity, Droplets, PhoneCall, Moon, ShieldCheck, Zap } from 'lucide-react';

interface SmartSectionProps {
  watches: Watch[];
  onQuickView: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
  onToggleWishlist: (watch: Watch) => void;
  wishlistIds: string[];
}

export const SmartSection: React.FC<SmartSectionProps> = ({
  watches,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const smartWatches = watches.filter((w) => w.category.includes('smart') || w.mechanism === 'Smart');

  return (
    <section id="smart" className="relative pt-8 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Cybernetic Banner with Metallic Sharp Steel Holographic Animated Rings */}
      <div className="relative rounded-3xl overflow-hidden border border-zinc-800 bg-[#07080B] p-8 sm:p-12 mb-16 shadow-[0_0_50px_rgba(255,255,255,0.06)]">
        {/* Animated Cyber Hologram Rings */}
        <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full border border-slate-500/20 animate-spin-slow pointer-events-none" />
        <div className="absolute -right-10 -top-10 w-80 h-80 rounded-full border border-zinc-600/20 pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-700/80 text-slate-200 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            <Cpu className="w-4 h-4 text-slate-200" /> CYBERNETIC NEURAL OS &bull; 14-DAY BATTERY
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-serif tracking-tight">
            FUTURISTIC SMARTWATCHES
          </h1>

          <p className="text-sm text-zinc-300 font-sans font-light leading-relaxed">
            Gunmetal steel & dark titanium housing meets custom holographic interfaces and real-time biometric telemetry in sharp steamy grey aesthetics.
          </p>

          {/* Interactive Feature Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-black/60 border border-zinc-800/80 text-xs font-mono text-zinc-300">
              <Activity className="w-4 h-4 text-slate-300" />
              <span>HEART RATE OPTICAL</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-black/60 border border-zinc-800/80 text-xs font-mono text-zinc-300">
              <Wifi className="w-4 h-4 text-slate-300" />
              <span>DUAL-FREQ GPS</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-black/60 border border-zinc-800/80 text-xs font-mono text-zinc-300">
              <Zap className="w-4 h-4 text-slate-300" />
              <span>120HZ AMOLED DISPLAY</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-black/60 border border-zinc-800/80 text-xs font-mono text-zinc-300">
              <Droplets className="w-4 h-4 text-slate-300" />
              <span>50M WATERPROOF</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-black/60 border border-zinc-800/80 text-xs font-mono text-zinc-300">
              <PhoneCall className="w-4 h-4 text-slate-300" />
              <span>BLUETOOTH CALLING</span>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-black/60 border border-zinc-800/80 text-xs font-mono text-zinc-300">
              <Moon className="w-4 h-4 text-slate-300" />
              <span>SLEEP TELEMETRY</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {smartWatches.map((watch) => (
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
