import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, ShoppingBag, Volume2, VolumeX, RotateCcw, Menu, X, Sparkles, User, Crown, Cpu, Award, ChevronRight } from 'lucide-react';
import { audioEngine } from '../utils/audio';
import { HERO_IMAGES } from '../data/watches';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onReplayIntro: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const NAV_LINKS = [
  { id: 'featured', label: 'FEATURED', icon: Sparkles, image: HERO_IMAGES.warrior, tagline: 'Armed Steel & Geneva Masterpieces' },
  { id: 'men', label: 'MEN', icon: User, image: HERO_IMAGES.men, tagline: 'Solid Aerospace Gunmetal Steel' },
  { id: 'women', label: 'WOMEN', icon: Crown, image: HERO_IMAGES.women, tagline: 'Faceted Diamond-Cut Sapphire Vault' },
  { id: 'smart', label: 'SMART WATCHES', icon: Cpu, tagline: 'Tactical OLED Cyber Chronometers' },
  { id: 'bestsellers', label: 'BEST SELLERS', icon: Award, tagline: 'Most Coveted Geneva Horology' },
  { id: 'couple', label: 'COUPLE SETS', icon: Heart, image: HERO_IMAGES.couple, tagline: 'Synchronized Matching Pairs' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onReplayIntro,
  searchQuery,
  onSearchChange,
}) => {
  const [isAudioMuted, setIsAudioMuted] = useState(audioEngine.getIsMuted());
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const handleAudioToggle = () => {
    const muted = audioEngine.toggleMute();
    setIsAudioMuted(muted);
  };

  const handleNavClick = (id: string) => {
    audioEngine.playMetallicClick();
    onNavigate(id);
    setIsMobileMenuOpen(false);
    setHoveredCategory(null);
  };

  const activeCategoryData = NAV_LINKS.find((l) => l.id === (hoveredCategory || activeSection));

  return (
    <header
      className="sticky top-0 z-50 w-full bg-[#050608]/95 backdrop-blur-xl border-b border-zinc-800/80 transition-all duration-300"
      onMouseLeave={() => setHoveredCategory(null)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => handleNavClick('featured')}
            className="group flex flex-col items-start text-left focus:outline-none"
          >
            <span className="text-xl sm:text-2xl font-extrabold tracking-[0.25em] uppercase font-serif text-white group-hover:text-slate-200 transition-all">
              MONOCHROME SONS
            </span>
            <span className="text-[9px] font-mono tracking-[0.4em] text-zinc-400 uppercase -mt-0.5">
              GENEVA HOROLOGY &bull; EST. 2026
            </span>
          </button>
        </div>

        {/* Center: Desktop Links with Category Icons */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs font-mono tracking-widest uppercase text-zinc-400">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            const Icon = link.icon;
            return (
              <div
                key={link.id}
                className="relative"
                onMouseEnter={() => setHoveredCategory(link.id)}
              >
                <button
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center gap-1.5 py-2 transition-all hover:text-white ${
                    isActive ? 'text-white font-bold' : ''
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-200' : 'text-zinc-500'}`} />
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-slate-400 via-white to-slate-400 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.7)]"
                    />
                  )}
                </button>
              </div>
            );
          })}
        </nav>

        {/* Right: Search, Audio, Wishlist, Cart & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search Bar Input */}
          <div className="relative flex items-center">
            <AnimatePresence>
              {isSearchOpen && (
                <motion.input
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 180, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  type="text"
                  placeholder="Search timepieces..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="px-3 py-1.5 bg-black/80 border border-zinc-700 rounded-full text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-slate-300 mr-2"
                />
              )}
            </AnimatePresence>
            <button
              onClick={() => {
                audioEngine.playMetallicClick();
                setIsSearchOpen(!isSearchOpen);
              }}
              aria-label="Toggle search bar"
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/80 rounded-full transition-colors"
              title="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Audio Ambience Toggle */}
          <button
            onClick={handleAudioToggle}
            className={`p-2 rounded-full border transition-all ${
              !isAudioMuted
                ? 'bg-zinc-800 border-zinc-600 text-slate-200 shadow-[0_0_15px_rgba(255,255,255,0.15)]'
                : 'bg-black/40 border-zinc-800 text-zinc-500 hover:text-zinc-300'
            }`}
            title={isAudioMuted ? 'Enable Ambient Soundtrack' : 'Mute Ambient Soundtrack'}
          >
            {!isAudioMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Replay Intro Sequence */}
          <button
            onClick={() => {
              audioEngine.playMetallicClick();
              onReplayIntro();
            }}
            className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/80 rounded-full transition-colors hidden sm:flex"
            title="Replay Intro Sequence"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Wishlist Icon */}
          <button
            onClick={() => {
              audioEngine.playMetallicClick();
              onOpenWishlist();
            }}
            aria-label={`Open wishlist (${wishlistCount} items)`}
            className="relative p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/80 rounded-full transition-colors"
            title="Wishlist"
          >
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white font-mono text-[9px] font-bold rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Icon */}
          <button
            onClick={() => {
              audioEngine.playMetallicClick();
              onOpenCart();
            }}
            aria-label={`Open shopping cart (${cartCount} items)`}
            className="relative flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono tracking-wider text-black font-bold bg-gradient-to-r from-slate-200 via-white to-slate-300 hover:from-white hover:to-slate-200 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">BAG</span>
            {cartCount > 0 && (
              <span className="w-4 h-4 bg-black text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile navigation menu"
            className="lg:hidden p-2 text-zinc-400 hover:text-white rounded-lg border border-zinc-800"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Category Preview Mega Menu Dropdown */}
      <AnimatePresence>
        {hoveredCategory && activeCategoryData && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="hidden lg:block absolute left-0 right-0 top-20 bg-[#0B0C0E]/98 border-b border-zinc-800/90 shadow-[0_25px_60px_rgba(0,0,0,0.95)] backdrop-blur-2xl z-40 py-6"
          >
            <div className="max-w-7xl mx-auto px-8 flex items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                {activeCategoryData.image ? (
                  <div className="relative w-28 h-28 rounded-xl overflow-hidden border border-zinc-700/80 shrink-0 shadow-lg">
                    <img
                      src={activeCategoryData.image}
                      alt={activeCategoryData.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover filter contrast-125 brightness-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  </div>
                ) : (
                  <div className="w-28 h-28 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                    <activeCategoryData.icon className="w-10 h-10 text-slate-300" />
                  </div>
                )}

                <div className="space-y-1.5 max-w-lg">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-300 tracking-widest uppercase">
                    <activeCategoryData.icon className="w-4 h-4 text-slate-200" />
                    <span>COLLECTION CATEGORY</span>
                  </div>
                  <h3 className="text-2xl font-serif font-extrabold text-white tracking-wide uppercase">
                    {activeCategoryData.label}
                  </h3>
                  <p className="text-xs text-zinc-400 font-sans font-light leading-relaxed">
                    {activeCategoryData.tagline}
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleNavClick(activeCategoryData.id)}
                className="flex items-center gap-2.5 px-6 py-3 text-xs font-mono tracking-widest font-bold text-black uppercase bg-gradient-to-r from-slate-100 via-white to-slate-300 hover:from-white hover:to-slate-200 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.25)] transition-all shrink-0"
              >
                <span>EXPLORE {activeCategoryData.label}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-zinc-800 bg-[#0A0A0C] px-6 py-6 space-y-4"
          >
            <nav className="flex flex-col gap-3 text-sm font-mono tracking-widest uppercase text-zinc-300">
              {NAV_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`flex items-center justify-between py-3 px-3 rounded-xl border border-zinc-900 bg-black/40 hover:bg-zinc-900 transition-all text-left ${
                      activeSection === link.id ? 'text-white font-bold border-slate-400 bg-zinc-900' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {link.image ? (
                        <img
                          src={link.image}
                          alt={link.label}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-lg object-cover border border-zinc-700"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-slate-300" />
                        </div>
                      )}
                      <div>
                        <div className="flex items-center gap-1.5 text-xs">
                          <Icon className="w-3.5 h-3.5 text-slate-300" />
                          <span>{link.label}</span>
                        </div>
                        <span className="text-[10px] text-zinc-500 font-sans normal-case block">
                          {link.tagline}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-500" />
                  </button>
                );
              })}
            </nav>

            <div className="pt-2 flex items-center justify-between text-xs font-mono text-zinc-400">
              <button onClick={onReplayIntro} className="flex items-center gap-2 hover:text-white">
                <RotateCcw className="w-4 h-4" /> REPLAY INTRO
              </button>
              <span>MONOCHROME SONS &bull; 2026</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
