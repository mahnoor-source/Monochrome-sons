import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Watch } from '../types';
import { ThreeWatchCanvas } from './ThreeWatchCanvas';
import { X, ShoppingBag, Shield, Award, CheckCircle2, Rotate3d, Heart, Sparkles, Cpu, Activity, Wifi, BatteryCharging, Droplets, Moon } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface QuickViewModalProps {
  watch: Watch | null;
  onClose: () => void;
  onAddToCart: (watch: Watch, quantity: number, strap?: string, engraving?: string) => void;
  onToggleWishlist: (watch: Watch) => void;
  isWishlisted?: boolean;
}

const STRAP_OPTIONS = ['Standard Metallic Steel', 'Italian Charcoal Leather', 'Matte Black Mesh', 'Titanium Link Strap'];

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  watch,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted = false,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedStrap, setSelectedStrap] = useState(STRAP_OPTIONS[0]);
  const [engravingText, setEngravingText] = useState('');
  const [addedToast, setAddedToast] = useState(false);

  if (!watch) return null;

  const handleAdd = () => {
    audioEngine.playMetallicClick();
    onAddToCart(watch, quantity, selectedStrap, engravingText);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl bg-[#0D0E11] border border-zinc-700/80 rounded-2xl shadow-[0_25px_80px_rgba(0,0,0,0.95),0_0_40px_rgba(255,255,255,0.06)] overflow-hidden my-8"
        >
          {/* Top Close Button */}
          <button
            onClick={() => {
              audioEngine.playMetallicClick();
              onClose();
            }}
            className="absolute top-5 right-5 z-30 p-2.5 text-zinc-400 hover:text-white bg-black/60 hover:bg-zinc-800 border border-zinc-700/80 rounded-full transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Column: 3D Canvas Showcase */}
            <div className="relative bg-gradient-to-b from-black via-[#08090a] to-[#0f1115] p-8 flex flex-col items-center justify-center min-h-[380px] lg:min-h-[520px] border-b lg:border-b-0 lg:border-r border-zinc-800">
              <div className="absolute top-6 left-6 flex items-center gap-2 text-xs font-mono text-zinc-400">
                <Rotate3d className="w-4 h-4 text-slate-300 animate-spin-slow" />
                <span>DRAG TO ROTATE 360&deg;</span>
              </div>

              <ThreeWatchCanvas
                preset={watch['3dModelPreset']}
                dialColor={watch.dialColor}
                bezelColor={watch.bezelColor}
                accentColor={watch.accentColor}
                strapColor={watch.strapColor}
                interactive={true}
                className="w-full h-80 sm:h-96"
              />

              <div className="mt-4 flex items-center gap-6 text-[11px] font-mono text-zinc-400">
                <span className="flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-slate-300" /> 5-Year Geneva Warranty
                </span>
                <span className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-slate-300" /> Insured Express Delivery
                </span>
              </div>
            </div>

            {/* Right Column: Details & Customization */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6 max-h-[80vh] overflow-y-auto">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-2">
                  <span className="uppercase tracking-widest text-slate-300">{watch.series}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-800 border border-zinc-700 uppercase">
                    {watch.material}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif tracking-wide mb-2">
                  {watch.name}
                </h2>

                <p className="text-sm text-zinc-400 font-light leading-relaxed mb-4">
                  {watch.description}
                </p>

                {/* Pricing & Stock Status */}
                <div className="flex items-baseline gap-4 py-3 border-y border-zinc-800/80 mb-6">
                  <span className="text-3xl font-bold text-white font-mono">
                    ${watch.price.toLocaleString()}
                  </span>
                  {watch.originalPrice && (
                    <span className="text-sm text-zinc-500 line-through font-mono">
                      ${watch.originalPrice.toLocaleString()}
                    </span>
                  )}
                  <span className="ml-auto text-xs font-mono text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> IN STOCK &bull; GENEVA VAULT
                  </span>
                </div>

                {/* Smart Features Showcase (if applicable) */}
                {watch.smartFeatures && (
                  <div className="mb-6 p-4 rounded-xl bg-black/50 border border-zinc-700/60 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-200 uppercase tracking-wider">
                      <Cpu className="w-4 h-4 text-slate-300" /> HOLOGRAPHIC BIOMETRIC ENGINE
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono text-zinc-300">
                      <div className="flex items-center gap-2 bg-zinc-900/80 p-2 rounded border border-zinc-800">
                        <Activity className="w-3.5 h-3.5 text-slate-300" />
                        <span>Heart Rate Optical</span>
                      </div>
                      <div className="flex items-center gap-2 bg-zinc-900/80 p-2 rounded border border-zinc-800">
                        <Wifi className="w-3.5 h-3.5 text-slate-300" />
                        <span>Dual GPS Module</span>
                      </div>
                      <div className="flex items-center gap-2 bg-zinc-900/80 p-2 rounded border border-zinc-800">
                        <Droplets className="w-3.5 h-3.5 text-slate-300" />
                        <span>{watch.smartFeatures.waterproof}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-zinc-900/80 p-2 rounded border border-zinc-800">
                        <BatteryCharging className="w-3.5 h-3.5 text-slate-300" />
                        <span>{watch.smartFeatures.batteryLife}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Specifications Grid */}
                <div className="space-y-3 mb-6">
                  <h4 className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
                    TECHNICAL SPECIFICATIONS
                  </h4>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-mono bg-zinc-900/40 p-4 rounded-xl border border-zinc-800/60">
                    <div>
                      <span className="text-zinc-400">Case Diameter:</span>
                      <p className="text-zinc-200 font-semibold">{watch.specs.caseDiameter}</p>
                    </div>
                    <div>
                      <span className="text-zinc-400">Movement:</span>
                      <p className="text-zinc-200 font-semibold">{watch.specs.movement}</p>
                    </div>
                    <div>
                      <span className="text-zinc-400">Water Resistance:</span>
                      <p className="text-zinc-200 font-semibold">{watch.specs.waterResistance}</p>
                    </div>
                    <div>
                      <span className="text-zinc-400">Glass:</span>
                      <p className="text-zinc-200 font-semibold">{watch.specs.glass}</p>
                    </div>
                  </div>
                </div>

                {/* Strap Selector */}
                <div className="space-y-2 mb-6">
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-widest block">
                    CUSTOM STRAP SELECTION
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {STRAP_OPTIONS.map((strap) => (
                      <button
                        key={strap}
                        onClick={() => setSelectedStrap(strap)}
                        className={`px-3 py-2 text-xs font-mono rounded-lg border transition-all text-left ${
                          selectedStrap === strap
                            ? 'bg-zinc-800 border-white text-white font-bold shadow-[0_0_10px_rgba(255,255,255,0.2)]'
                            : 'bg-black/40 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {strap}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Case Backplate Engraving */}
                <div className="space-y-2 mb-6">
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-widest block">
                    FREE LASER ENGRAVING (OPTIONAL)
                  </label>
                  <input
                    type="text"
                    maxLength={24}
                    value={engravingText}
                    onChange={(e) => setEngravingText(e.target.value)}
                    placeholder="e.g. MONOCHROME 2026"
                    className="w-full px-4 py-2.5 bg-black/60 border border-zinc-800 rounded-lg text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>

              {/* Quantity & CTA Buttons */}
              <div className="pt-4 border-t border-zinc-800/80 space-y-3">
                <div className="flex items-center gap-4">
                  {/* Quantity selector */}
                  <div className="flex items-center border border-zinc-700 rounded-lg bg-black/50 overflow-hidden">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3 py-2 text-zinc-400 hover:text-white transition-colors"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 text-xs font-mono text-white font-bold">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3 py-2 text-zinc-400 hover:text-white transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Cart CTA */}
                  <button
                    onClick={handleAdd}
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-6 text-xs font-mono tracking-widest font-bold uppercase text-black bg-gradient-to-r from-slate-200 via-white to-slate-300 hover:from-white hover:to-slate-200 rounded-lg shadow-[0_0_20px_rgba(255,255,255,0.25)] active:scale-98 transition-all"
                  >
                    <ShoppingBag className="w-4 h-4 text-black" />
                    ADD TO BAG (${(watch.price * quantity).toLocaleString()})
                  </button>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => {
                      audioEngine.playMetallicClick();
                      onToggleWishlist(watch);
                    }}
                    className={`p-3 rounded-lg border transition-all ${
                      isWishlisted
                        ? 'bg-slate-200 border-white text-black shadow-[0_0_12px_rgba(255,255,255,0.4)]'
                        : 'bg-black/50 border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-black' : ''}`} />
                  </button>
                </div>

                {addedToast && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-2.5 rounded bg-emerald-950/80 border border-emerald-700/50 text-emerald-300 text-xs font-mono flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    ADDED TO YOUR SHOPPING BAG
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
