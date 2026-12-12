import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toBanglaNumber } from '../utils/format';

interface NavbarProps {
  activeSection: string;
  cartCount: number;
  cartBounceKey: number;
  isCartView: boolean;
  onNavigate: (sectionId: string) => void;
  onOpenCart: () => void;
  onQuickSearch: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'হোম' },
  { id: 'about', label: 'আমাদের সম্পর্কে' },
  { id: 'menu', label: 'মেনু' },
  { id: 'gallery', label: 'গ্যালারি' },
  { id: 'reviews', label: 'রিভিউ' },
  { id: 'contact', label: 'যোগাযোগ' },
];

export const BrandLogoMark: React.FC<{ className?: string }> = ({ className = 'h-9 sm:h-10 w-auto' }) => (
  <img
    src="/assets/aistudio/image_3e37014e.png"
    alt="SHAMPAD CHINESE RESTAURANT — সম্পদ চাইনিজ রেস্তোরাঁ"
    referrerPolicy="no-referrer"
    className={`object-contain rounded-md ${className}`}
  />
);

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  cartCount,
  cartBounceKey,
  isCartView,
  onNavigate,
  onOpenCart,
  onQuickSearch,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 border-b ${
        scrolled || isCartView
          ? 'bg-[#0F0F12]/95 backdrop-blur-md border-[#2C2C35] shadow-lg shadow-black/30'
          : 'bg-[#0F0F12]/80 backdrop-blur-sm border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 md:gap-3 lg:gap-8">
        {/* Zone 1: Brand Logo Image */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          aria-label="সম্পদ চাইনিজ রেস্তোরাঁ — হোম"
          className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] rounded-lg cursor-pointer"
        >
          <BrandLogoMark className="h-9 md:h-9 lg:h-11 w-auto max-w-[130px] sm:max-w-none" />
        </button>

        {/* Zone 2: Bangla Navigation Links (visible on Tablet md+ and Fullscreen lg+) */}
        <nav className="hidden md:flex items-center gap-3.5 lg:gap-6 xl:gap-7" aria-label="প্রধান নেভিগেশন">
          {NAV_LINKS.map((link) => {
            const isActive = !isCartView && activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`relative py-1.5 text-[13px] lg:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${
                  isActive
                    ? 'text-[#FACC15]'
                    : 'text-[#E5E7EB] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#FACC15] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search & Cart */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onQuickSearch();
            }}
            aria-label="মেনু খুঁজুন"
            title="মেনু খুঁজুন"
            className="w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg bg-[#1C1C22] border border-[#2C2C35] text-[#E5E7EB] hover:text-[#FACC15] hover:border-[#FACC15]/50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FACC15]"
          >
            <Search className="w-4 h-4" />
          </button>

          <motion.button
            key={cartBounceKey}
            initial={cartBounceKey > 0 ? { scale: 0.92 } : false}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 450, damping: 20 }}
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenCart();
            }}
            className={`relative inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FACC15] ${
              isCartView
                ? 'bg-[#FACC15] text-[#0F0F12]'
                : 'bg-[#DC2626] hover:bg-[#B91C1C] text-white'
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">কার্ট</span>
            <span
              className={`tabular-nums inline-flex items-center justify-center min-w-[1.25rem] sm:min-w-[1.35rem] h-5 px-1 sm:px-1.5 rounded text-xs font-bold ${
                isCartView
                  ? 'bg-[#0F0F12] text-[#FACC15]'
                  : 'bg-[#FACC15] text-[#0F0F12]'
              }`}
            >
              {toBanglaNumber(cartCount)}
            </span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'মেনু বন্ধ করুন' : 'নেভিগেশন খুলুন'}
            className="md:hidden w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#1C1C22] border border-[#2C2C35] text-[#E5E7EB] hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown (phones < 768px only) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden bg-[#141418] border-b border-[#2C2C35] px-4 py-3"
          >
            <nav className="flex flex-col gap-1" aria-label="মোবাইল নেভিগেশন">
              {NAV_LINKS.map((link) => {
                const isActive = !isCartView && activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1C1C22] text-[#FACC15]'
                        : 'text-[#E5E7EB] hover:bg-[#1C1C22]/60 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
