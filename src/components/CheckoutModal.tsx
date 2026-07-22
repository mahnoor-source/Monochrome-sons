import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CartItem } from '../types';
import { X, ShieldCheck, CheckCircle2, Lock, CreditCard, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioEngine } from '../utils/audio';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onClearCart,
}) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    country: 'Switzerland',
    cardNumber: '4242 •••• •••• 4242',
  });
  const [trackingNumber, setTrackingNumber] = useState('');

  if (!isOpen) return null;

  const total = cartItems.reduce((acc, item) => acc + item.watch.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    audioEngine.playMetallicChime();

    // Trigger metallic silver confetti
    confetti({
      particleCount: 140,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#FFFFFF', '#E2E8F0', '#94A3B8', '#334155', '#000000'],
    });

    const genTracking = 'MS-GENEVA-' + Math.floor(100000 + Math.random() * 900000);
    setTrackingNumber(genTracking);
    setStep('success');
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl bg-[#0D0E11] border border-zinc-700/80 rounded-2xl p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.95)] my-8"
      >
        <button
          onClick={() => {
            audioEngine.playMetallicClick();
            onClose();
          }}
          className="absolute top-5 right-5 p-2 text-zinc-400 hover:text-white rounded-full bg-zinc-900 border border-zinc-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {step === 'form' ? (
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Lock className="w-5 h-5 text-slate-300" />
              <h2 className="text-xl font-bold text-white font-serif uppercase tracking-wider">
                GENEVA VAULT ENCRYPTED CHECKOUT
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                  FULL NAME
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Lord / Lady Alexander Sterling"
                  className="w-full px-4 py-2.5 bg-black/60 border border-zinc-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                    EMAIL FOR VAULT CERTIFICATE
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="client@monochromesons.com"
                    className="w-full px-4 py-2.5 bg-black/60 border border-zinc-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                    DESTINATION COUNTRY
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-4 py-2.5 bg-black/60 border border-zinc-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                  DELIVERY STREET ADDRESS
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="742 Evergreen Terrace, Suite 100"
                  className="w-full px-4 py-2.5 bg-black/60 border border-zinc-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-white"
                />
              </div>

              {/* Payment Details */}
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-300">
                  <span className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-slate-300" />
                    STEEL CARD / VAULT WIRE SIMULATION
                  </span>
                  <span className="text-emerald-400 font-bold">256-BIT ENCRYPTED</span>
                </div>
                <input
                  type="text"
                  disabled
                  value={formData.cardNumber}
                  className="w-full px-4 py-2 bg-black/80 border border-zinc-800 rounded text-xs font-mono text-zinc-400"
                />
              </div>

              {/* Summary */}
              <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-sm font-mono font-bold text-white">
                <span>TOTAL AMOUNT DUE:</span>
                <span className="text-xl text-white font-mono">${total.toLocaleString()}</span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 text-xs font-mono tracking-widest font-bold uppercase text-black bg-gradient-to-r from-slate-200 via-white to-slate-300 hover:from-white hover:to-slate-200 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.25)] transition-all"
              >
                CONFIRM & AUTHORIZE ORDER
              </button>
            </form>
          </div>
        ) : (
          /* Order Success Certificate View */
          <div className="text-center space-y-6 py-4">
            <div className="w-16 h-16 rounded-full bg-zinc-800/80 border border-slate-300 text-white flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              <Sparkles className="w-8 h-8 text-white" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono text-emerald-400 tracking-widest uppercase">
                VAULT CONFIRMATION APPROVED
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif tracking-wide">
                THANK YOU FOR YOUR ACQUISITION
              </h2>
              <p className="text-xs text-zinc-400 font-mono">
                A digital ownership certificate has been issued for{' '}
                <span className="text-white font-semibold">{formData.fullName}</span>.
              </p>
            </div>

            {/* Certificate Box */}
            <div className="p-6 rounded-xl bg-gradient-to-b from-zinc-900 via-black to-zinc-950 border border-zinc-700/60 text-left space-y-3 font-mono text-xs">
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-500">TRACKING IDENTIFIER:</span>
                <span className="text-white font-bold">{trackingNumber}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-500">GENEVA DISPATCH VAULT:</span>
                <span className="text-zinc-300">Vault 04 - Armored Air Transport</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">INSURED DELIVERY:</span>
                <span className="text-zinc-300">{formData.address}, {formData.country}</span>
              </div>
            </div>

            <button
              onClick={() => {
                audioEngine.playMetallicClick();
                onClose();
              }}
              className="py-3 px-8 text-xs font-mono tracking-widest font-bold uppercase text-black bg-gradient-to-r from-slate-200 via-white to-slate-300 hover:from-white hover:to-slate-200 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.25)] transition-all"
            >
              RETURN TO MONOCHROME SONS
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
