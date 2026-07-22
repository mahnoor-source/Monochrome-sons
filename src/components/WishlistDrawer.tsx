import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Watch } from '../types';
import { X, Heart, ShoppingBag, Eye } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Watch[];
  onRemoveWishlist: (watchId: string) => void;
  onQuickView: (watch: Watch) => void;
  onAddToCart: (watch: Watch) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlist,
  onRemoveWishlist,
  onQuickView,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[90] flex justify-end bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md h-full bg-[#0B0C0E] border-l border-zinc-800 p-6 flex flex-col justify-between shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-slate-300 fill-slate-300/20" />
              <h2 className="text-lg font-bold text-white font-serif tracking-wide uppercase">
                SAVED VAULT WISHLIST ({wishlist.length})
              </h2>
            </div>
            <button
              onClick={() => {
                audioEngine.playMetallicClick();
                onClose();
              }}
              className="p-2 text-zinc-400 hover:text-white rounded-full bg-zinc-900 border border-zinc-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto py-4 space-y-4">
            {wishlist.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-zinc-500">
                <Heart className="w-12 h-12 stroke-[1] mb-3 text-zinc-600" />
                <p className="text-sm font-mono uppercase tracking-widest text-zinc-400">
                  NO SAVED TIMEPIECES
                </p>
                <p className="text-xs text-zinc-600 mt-1 max-w-xs">
                  Click the heart icon on any timepiece to save it to your personal vault wishlist.
                </p>
              </div>
            ) : (
              wishlist.map((watch) => (
                <div
                  key={watch.id}
                  className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between gap-4"
                >
                  <div className="flex-1">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">{watch.series}</span>
                    <h4 className="text-sm font-bold text-white font-serif">{watch.name}</h4>
                    <span className="text-xs font-mono font-bold text-white">
                      ${watch.price.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        audioEngine.playMetallicClick();
                        onQuickView(watch);
                      }}
                      className="p-2 rounded bg-zinc-800 hover:bg-zinc-700 text-slate-200 transition-colors"
                      title="Quick View"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        audioEngine.playMetallicClick();
                        onAddToCart(watch);
                      }}
                      className="p-2 rounded bg-gradient-to-r from-slate-200 to-white text-black font-bold shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-colors"
                      title="Add to Cart"
                    >
                      <ShoppingBag className="w-4 h-4 text-black" />
                    </button>
                    <button
                      onClick={() => {
                        audioEngine.playMetallicClick();
                        onRemoveWishlist(watch.id);
                      }}
                      className="p-2 text-zinc-500 hover:text-rose-400 transition-colors"
                      title="Remove"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
