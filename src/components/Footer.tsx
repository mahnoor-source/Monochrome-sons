import React, { useState } from 'react';
import { Send, ShieldCheck, Clock, Award, CheckCircle2 } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    audioEngine.playMetallicChime();
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  return (
    <footer className="relative z-10 bg-[#07080A] border-t border-zinc-800 text-zinc-400 font-mono text-xs">
      {/* Brushed Black Steel Background Texture Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none" />

      {/* Top Value Banner */}
      <div className="border-b border-zinc-800/80 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-black/40 border border-zinc-800/60">
            <ShieldCheck className="w-6 h-6 text-slate-300" />
            <h4 className="text-white font-serif font-bold text-sm tracking-wide">5-YEAR GENEVA WARRANTY</h4>
            <p className="text-[11px] text-zinc-500 font-sans">
              Comprehensive horological protection against all movement anomalies.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-black/40 border border-zinc-800/60">
            <Clock className="w-6 h-6 text-slate-300" />
            <h4 className="text-white font-serif font-bold text-sm tracking-wide">48-HOUR VAULT DISPATCH</h4>
            <p className="text-[11px] text-zinc-500 font-sans">
              Armored courier transport with full value transit insurance included.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-black/40 border border-zinc-800/60">
            <Award className="w-6 h-6 text-slate-300" />
            <h4 className="text-white font-serif font-bold text-sm tracking-wide">100% CERTIFIED ORIGINAL</h4>
            <p className="text-[11px] text-zinc-500 font-sans">
              Each timepiece is individually laser-engraved with serial authentication.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Col 1: About */}
        <div className="lg:col-span-2 space-y-4">
          <span className="text-xl font-extrabold tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-white to-slate-400 font-serif uppercase block">
            MONOCHROME SONS
          </span>
          <p className="text-zinc-400 text-xs font-sans font-light leading-relaxed max-w-sm">
            Forged in gunmetal steel, chrome, and dark titanium. Monochrome Sons stands at the intersection of modern industrial sculpture and Swiss mechanical precision.
          </p>
          <div className="pt-2 text-[10px] text-zinc-500 space-y-1">
            <p>Monochrome Sons SA &bull; Rue du Rhône 42, 1204 Geneva</p>
            <p>VAT ID: CHE-492.108.932 &bull; Geneva Chamber of Horology</p>
          </div>
        </div>

        {/* Col 2: Shop Links */}
        <div className="space-y-3">
          <h4 className="text-white font-bold tracking-widest uppercase">COLLECTIONS</h4>
          <ul className="space-y-2 text-zinc-400">
            <li>
              <button onClick={() => onNavigate('featured')} className="hover:text-white transition-colors">
                Featured Timepieces
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('men')} className="hover:text-white transition-colors">
                Men Collection
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('women')} className="hover:text-white transition-colors">
                Women Collection
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('smart')} className="hover:text-white transition-colors">
                Futuristic Smartwatches
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('bestsellers')} className="hover:text-white transition-colors">
                Best Sellers
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('couple')} className="hover:text-white transition-colors">
                Couple Sets
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Support */}
        <div className="space-y-3">
          <h4 className="text-white font-bold tracking-widest uppercase">CLIENT SUPPORT</h4>
          <ul className="space-y-2 text-zinc-400">
            <li>
              <a href="#warranty" className="hover:text-white transition-colors">
                5-Year Geneva Warranty
              </a>
            </li>
            <li>
              <a href="#returns" className="hover:text-white transition-colors">
                30-Day Complimentary Returns
              </a>
            </li>
            <li>
              <a href="#strap-guide" className="hover:text-white transition-colors">
                Steel Bracelet Sizing Guide
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white transition-colors">
                Private Concierge Contact
              </a>
            </li>
            <li>
              <a href="#certificate" className="hover:text-white transition-colors">
                Vault Serial Authenticator
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div className="space-y-3">
          <h4 className="text-white font-bold tracking-widest uppercase">THE VAULT GAZETTE</h4>
          <p className="text-[11px] text-zinc-400 font-sans">
            Receive exclusive previews of unreleased prototype timepieces and private salon invitations.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@monochromesons.com"
                className="w-full px-3.5 py-2.5 bg-black/80 border border-zinc-800 rounded-lg text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-colors"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-3 bg-gradient-to-r from-slate-200 to-white hover:from-white hover:to-slate-200 text-black font-bold rounded transition-all shadow-[0_0_8px_rgba(255,255,255,0.2)]"
              >
                <Send className="w-3.5 h-3.5 text-black" />
              </button>
            </div>
            {subscribed && (
              <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> SUBSCRIBED TO VAULT GAZETTE
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-900 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-500">
        <p>&copy; 2026 MONOCHROME SONS. ALL RIGHTS RESERVED.</p>
        <div className="flex items-center gap-6">
          <a href="#privacy" className="hover:text-zinc-300">
            PRIVACY POLICY
          </a>
          <a href="#terms" className="hover:text-zinc-300">
            TERMS OF SERVICE
          </a>
          <a href="#cookies" className="hover:text-zinc-300">
            COOKIE PREFERENCES
          </a>
        </div>
      </div>
    </footer>
  );
};
