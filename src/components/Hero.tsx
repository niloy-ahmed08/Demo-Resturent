import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, UtensilsCrossed, PhoneCall } from 'lucide-react';

interface HeroProps {
  onExploreMenu: () => void;
  onOrderNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onOrderNow }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[82vh] sm:min-h-[90vh] lg:min-h-[94vh] flex items-center pt-16 overflow-hidden bg-[#0F0F12]"
    >
      {/* Luxury Bangladeshi Chinese Restaurant Photography + Scrim */}
      <div className="absolute inset-0 z-0">
        {!imgError ? (
          <img
            src="/src/assets/images/hero_luxury_bangladeshi_chinese_1797095805209.jpg"
            alt="সম্পদ চাইনিজ রেস্তোরাঁর লাক্সারি ডাইনিং ও স্পেশাল খাবার"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1C1C22] via-[#141418] to-[#0F0F12]" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F0F12]/95 via-[#0F0F12]/78 to-[#0F0F12]/40"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0F0F12] via-transparent to-[#0F0F12]/65"
          aria-hidden="true"
        />
      </div>

      {/* Main Content (Bangla + tasteful English in Hero) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] sm:text-sm font-semibold tracking-wider text-[#FACC15] mb-3 sm:mb-4"
            >
              SHAMPAD CHINESE RESTAURANT — NEW LUXURY DINING
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-balance text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.2] text-white"
            >
              স্বাদ ও মানের{' '}
              <span className="text-[#FACC15]">অনন্য মেলবন্ধন</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-base sm:text-xl text-[#E5E7EB] max-w-2xl leading-relaxed"
            >
              Authentic Chinese, Fast Food &amp; Bangladeshi Cuisine — ফাস্ট ফুড, চাইনিজ ও বাংলা খাবারের আধুনিক নিউ লাক্সারি অভিজ্ঞতা।
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#9CA3AF]"
            >
              <span>৯৭+ লাইভ মেনু আইটেম</span>
              <span aria-hidden="true">·</span>
              <span>100% Fresh &amp; Halal</span>
              <span aria-hidden="true">·</span>
              <span>Dine-In · Takeaway · Home Delivery</span>
            </motion.div>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 sm:mt-8 grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4"
            >
              <button
                type="button"
                onClick={onExploreMenu}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#FACC15] hover:bg-[#FBBF24] text-[#0F0F12] font-bold text-sm sm:text-base transition-transform duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
              >
                <UtensilsCrossed className="w-4 h-4 shrink-0" />
                <span>মেনু দেখুন</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onOrderNow}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold text-sm sm:text-base transition-transform duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
              >
                <span>এখনই অর্ডার করুন</span>
              </button>
            </motion.div>
          </div>

          {/* Right Floating Signature Highlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="bg-[#1C1C22]/90 backdrop-blur-md border border-[#2C2C35] rounded-xl p-4 sm:p-6 shadow-2xl shadow-black/50"
            >
              <p className="text-xs font-semibold text-[#FACC15]">Chef&apos;s Signature Highlight</p>
              <h2 className="font-display text-xl font-bold text-white mt-1.5">
                গ্র্যান্ড ও রয়্যাল ফ্যামিলি ফিস্ট
              </h2>
              <p className="text-sm text-[#9CA3AF] mt-2 leading-relaxed">
                থাই স্যুপ, ফ্রাইড ওনথন, মিক্সড ফ্রাইড রাইস, থাই চিকেন ফ্রাই ৮ পিস, মাটন মাসালা ও সালাদসহ ৪ জনের সম্পূর্ণ আয়োজন।
              </p>

              <div className="mt-5 pt-4 border-t border-[#2C2C35] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs text-[#9CA3AF] block">শুরু মাত্র</span>
                  <span className="text-lg font-bold text-[#FACC15] tabular-nums">৳১,৮৯০/-</span>
                </div>
                <a
                  href="tel:01700000000"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#141418] border border-[#2C2C35] hover:border-[#FACC15]/50 text-xs font-semibold text-[#E5E7EB] hover:text-[#FACC15] transition-colors whitespace-nowrap shrink-0"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#EF4444]" />
                  <span className="tabular-nums">01700-000000 (ডেমো)</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
