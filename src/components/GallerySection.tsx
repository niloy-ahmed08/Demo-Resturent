import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, ZoomIn, Utensils } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/galleryData';
import { CategoryId, GalleryItem } from '../types/menu';

interface GallerySectionProps {
  onSelectCategoryAndScroll: (category: Exclude<CategoryId, 'all'>) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onSelectCategoryAndScroll }) => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="gallery" className="py-14 sm:py-20 lg:py-28 bg-[#141418] border-t border-[#2C2C35]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12"
        >
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#FACC15] mb-2">
              গ্যালারি
            </p>
            <h2 className="font-display text-balance text-2xl sm:text-4xl font-bold text-white">
              আমাদের জনপ্রিয় পরিবেশনা
            </h2>
          </div>
          <p className="text-sm text-[#9CA3AF] max-w-md">
            বার্গার, পিজ্জা, মোমো, ফ্রাইড রাইস, থাই স্যুপ, সেট প্ল্যাটার, বিরিয়ানি ও স্পেশাল ফালুদার ঝলক — ছবিতে ক্লিক করে বিস্তারিত দেখুন।
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {GALLERY_ITEMS.map((item, idx) => {
            const hasPhoto = Boolean(item.image && !failedImages[item.id]);
            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedItem(item)}
                className="group text-left bg-[#1C1C22] border border-[#2C2C35] hover:border-[#FACC15]/50 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FACC15]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F0F12]">
                  {hasPhoto ? (
                    <img
                      src={item.image}
                      alt={item.titleBn}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(item.id)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#231C1A] to-[#141418] flex items-center justify-center">
                      <Utensils className="w-8 h-8 text-[#FACC15]/60" />
                    </div>
                  )}

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0F0F12]/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"
                    aria-hidden="true"
                  />

                  <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#0F0F12]/80 border border-white/10 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4 text-[#FACC15]" />
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#9CA3AF] mb-1">
                    <span className="truncate">{item.categoryTag}</span>
                    <span className="text-[#FACC15] font-semibold tabular-nums whitespace-nowrap shrink-0">
                      {item.featuredPrice}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white group-hover:text-[#FACC15] transition-colors line-clamp-1">
                    {item.titleBn}
                  </h3>
                  <p className="mt-1 text-xs text-[#9CA3AF] line-clamp-2 leading-relaxed">
                    {item.descriptionEn}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Modal Preview */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
            onClick={() => setSelectedItem(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-[#1C1C22] border border-[#2C2C35] rounded-2xl shadow-2xl my-auto"
            >
              <div className="relative aspect-[16/10] w-full bg-[#0F0F12]">
                {!failedImages[selectedItem.id] ? (
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.titleBn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#231C1A] to-[#141418] flex items-center justify-center">
                    <Utensils className="w-10 h-10 text-[#FACC15]/60" />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="প্রিভিউ বন্ধ করুন"
                  className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#0F0F12]/85 border border-white/15 text-white hover:text-[#FACC15] inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9CA3AF]">
                  <span>{selectedItem.categoryTag}</span>
                  <span className="text-sm font-bold text-[#FACC15] tabular-nums">
                    {selectedItem.featuredPrice}
                  </span>
                </div>

                <h3 id="gallery-modal-title" className="font-display text-2xl font-bold text-white mt-2">
                  {selectedItem.titleBn}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#E5E7EB] leading-relaxed">
                  {selectedItem.descriptionEn}
                </p>

                <div className="mt-6 pt-4 border-t border-[#2C2C35] flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm font-medium text-[#E5E7EB] hover:text-white cursor-pointer"
                  >
                    বন্ধ করুন
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const cat = selectedItem.linkedCategory;
                      setSelectedItem(null);
                      onSelectCategoryAndScroll(cat);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#FBBF24] text-[#0F0F12] text-sm font-bold cursor-pointer"
                  >
                    <span>মেনুতে দেখুন</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
