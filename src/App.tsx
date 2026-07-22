import React, { useState, useEffect } from 'react';
import { WATCHES } from './data/watches';
import { Watch, CartItem } from './types';
import { IntroSequence } from './components/IntroSequence';
import { Navbar } from './components/Navbar';
import { FeaturedSection } from './components/sections/FeaturedSection';
import { MenSection } from './components/sections/MenSection';
import { WomenSection } from './components/sections/WomenSection';
import { SmartSection } from './components/sections/SmartSection';
import { BestSellersSection } from './components/sections/BestSellersSection';
import { CoupleSection } from './components/sections/CoupleSection';
import { WatchCard } from './components/WatchCard';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Footer } from './components/Footer';
import { SmokeParticlesBackground } from './components/SmokeParticlesBackground';
import { CustomCursor } from './components/CustomCursor';
import { AnimatePresence, motion } from 'motion/react';
import { Search } from 'lucide-react';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeSection, setActiveSection] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState('');

  // Cart State with localStorage persistence
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('ms_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist State with localStorage persistence
  const [wishlist, setWishlist] = useState<Watch[]>(() => {
    try {
      const saved = localStorage.getItem('ms_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [quickViewWatch, setQuickViewWatch] = useState<Watch | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('ms_cart', JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('ms_wishlist', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  // Cart Handlers
  const handleAddToCart = (
    watch: Watch,
    quantity: number = 1,
    selectedStrap?: string,
    engravingText?: string
  ) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.watch.id === watch.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        if (selectedStrap) updated[existingIndex].selectedStrap = selectedStrap;
        if (engravingText) updated[existingIndex].engravingText = engravingText;
        return updated;
      }
      return [...prev, { watch, quantity, selectedStrap, engravingText }];
    });
  };

  const handleUpdateQuantity = (watchId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(watchId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.watch.id === watchId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveFromCart = (watchId: string) => {
    setCartItems((prev) => prev.filter((item) => item.watch.id !== watchId));
  };

  // Wishlist Handlers
  const handleToggleWishlist = (watch: Watch) => {
    setWishlist((prev) => {
      const exists = prev.some((w) => w.id === watch.id);
      if (exists) {
        return prev.filter((w) => w.id !== watch.id);
      }
      return [...prev, watch];
    });
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Filtered watches for search query
  const searchResults = searchQuery.trim()
    ? WATCHES.filter(
        (w) =>
          w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          w.series.toLowerCase().includes(searchQuery.toLowerCase()) ||
          w.material.toLowerCase().includes(searchQuery.toLowerCase()) ||
          w.mechanism.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : null;

  return (
    <div className="min-h-screen bg-[#050608] text-[#E2E8F0] font-sans antialiased selection:bg-sky-400 selection:text-black relative overflow-x-hidden">
      <CustomCursor />
      <SmokeParticlesBackground />

      {/* Intro Loading Sequence */}
      <AnimatePresence>
        {showIntro && <IntroSequence onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      {/* Navigation Header */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onReplayIntro={() => setShowIntro(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Search Results Drawer / Section if active search query */}
      {searchResults ? (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-8">
            <h2 className="text-2xl font-bold font-serif text-white flex items-center gap-2">
              <Search className="w-5 h-5 text-slate-300" />
              SEARCH RESULTS FOR "{searchQuery}" ({searchResults.length})
            </h2>
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs font-mono text-zinc-400 hover:text-white underline uppercase"
            >
              CLEAR SEARCH
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="p-16 text-center text-zinc-500 font-mono text-sm uppercase">
              No timepieces found matching "{searchQuery}". Try searching for 'Automatic', 'Skeleton', or 'Smart'.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {searchResults.map((watch) => (
                <WatchCard
                  key={watch.id}
                  watch={watch}
                  onQuickView={setQuickViewWatch}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  isWishlisted={wishlist.some((w) => w.id === watch.id)}
                />
              ))}
            </div>
          )}
        </main>
      ) : (
        /* Main Page Sections Flow */
        <main className="relative z-10 space-y-12">
          <FeaturedSection
            watches={WATCHES}
            onQuickView={setQuickViewWatch}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist.map((w) => w.id)}
          />

          <MenSection
            watches={WATCHES}
            onQuickView={setQuickViewWatch}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist.map((w) => w.id)}
          />

          <WomenSection
            watches={WATCHES}
            onQuickView={setQuickViewWatch}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist.map((w) => w.id)}
          />

          <SmartSection
            watches={WATCHES}
            onQuickView={setQuickViewWatch}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist.map((w) => w.id)}
          />

          <BestSellersSection
            watches={WATCHES}
            onQuickView={setQuickViewWatch}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist.map((w) => w.id)}
          />

          <CoupleSection
            watches={WATCHES}
            onQuickView={setQuickViewWatch}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist.map((w) => w.id)}
          />
        </main>
      )}

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Modals & Drawers */}
      <QuickViewModal
        watch={quickViewWatch}
        onClose={() => setQuickViewWatch(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewWatch ? wishlist.some((w) => w.id === quickViewWatch.id) : false}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveWishlist={(id) => setWishlist((prev) => prev.filter((w) => w.id !== id))}
        onQuickView={setQuickViewWatch}
        onAddToCart={handleAddToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
