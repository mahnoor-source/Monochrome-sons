import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (watchId: string, quantity: number) => void;
  onRemoveItem: (watchId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.watch.price * item.quantity, 0);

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
              <ShoppingBag className="w-5 h-5 text-slate-300" />
              <h2 className="text-lg font-bold text-white font-serif tracking-wide uppercase">
                YOUR SHOPPING BAG ({cartItems.reduce((a, b) => a + b.quantity, 0)})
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

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto py-4 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-zinc-500">
                <ShoppingBag className="w-12 h-12 stroke-[1] mb-3 text-zinc-600" />
                <p className="text-sm font-mono uppercase tracking-widest text-zinc-400">
                  YOUR BAG IS CURRENTLY EMPTY
                </p>
                <p className="text-xs text-zinc-600 mt-1 max-w-xs">
                  Discover Monochrome Sons luxury timepieces crafted in forged dark steel.
                </p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.watch.id}
                  className="flex items-center gap-4 p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80"
                >
                  <div className="w-20 h-20 rounded-lg bg-black/80 flex items-center justify-center border border-zinc-800 p-1">
                    <div className="w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-900 rounded flex items-center justify-center text-[10px] font-mono text-zinc-400 text-center uppercase p-1">
                      {item.watch.name}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-white truncate font-serif">
                      {item.watch.name}
                    </h4>
                    <p className="text-[11px] font-mono text-zinc-400">
                      Strap: {item.selectedStrap || 'Standard Metallic'}
                    </p>
                    {item.engravingText && (
                      <p className="text-[10px] font-mono text-slate-400 italic">
                        Engraved: "{item.engravingText}"
                      </p>
                    )}
                    <span className="text-xs font-mono font-bold text-white mt-1 block">
                      ${item.watch.price.toLocaleString()}
                    </span>
                  </div>

                  {/* Quantity & Delete */}
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => {
                        audioEngine.playMetallicClick();
                        onRemoveItem(item.watch.id);
                      }}
                      className="p-1 text-zinc-500 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex items-center border border-zinc-700 rounded bg-black/50 overflow-hidden text-xs font-mono">
                      <button
                        onClick={() => {
                          audioEngine.playMetallicClick();
                          onUpdateQuantity(item.watch.id, item.quantity - 1);
                        }}
                        className="px-2 py-1 text-zinc-400 hover:text-white"
                      >
                        -
                      </button>
                      <span className="px-2 text-white font-bold">{item.quantity}</span>
                      <button
                        onClick={() => {
                          audioEngine.playMetallicClick();
                          onUpdateQuantity(item.watch.id, item.quantity + 1);
                        }}
                        className="px-2 py-1 text-zinc-400 hover:text-white"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Summary */}
          {cartItems.length > 0 && (
            <div className="pt-4 border-t border-zinc-800 space-y-4">
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-zinc-400">
                  <span>SUBTOTAL</span>
                  <span className="text-white">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>GENEVA INSURED SHIPPING</span>
                  <span className="text-emerald-400">COMPLIMENTARY</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-zinc-800/80">
                  <span>ESTIMATED TOTAL</span>
                  <span className="text-white font-mono">${subtotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-mono">
                <Truck className="w-3.5 h-3.5 text-slate-300" />
                <span>Dispatched from Geneva Vault in 24 hours</span>
              </div>

              <button
                onClick={() => {
                  audioEngine.playMetallicClick();
                  onProceedToCheckout();
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 text-xs font-mono tracking-widest font-bold uppercase text-black bg-gradient-to-r from-slate-200 via-white to-slate-300 hover:from-white hover:to-slate-200 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.25)] transition-all"
              >
                PROCEED TO CHECKOUT
                <ArrowRight className="w-4 h-4 text-black" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
