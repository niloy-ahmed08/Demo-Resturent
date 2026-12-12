import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Search,
  X,
  Plus,
  Minus,
  Check,
  Utensils,
  Clock,
  Sparkles,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { CategoryId, MenuItem, MenuVariant } from '../types/menu';
import { formatBDTPlain, toBanglaNumber } from '../utils/format';

interface MenuSectionProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  onAddToCart: (item: MenuItem, variant?: MenuVariant, quantity?: number) => void;
  onDirectOrder: (item: MenuItem, variant?: MenuVariant, quantity?: number) => void;
}

interface MenuItemCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem, variant?: MenuVariant, quantity?: number) => void;
  onDirectOrder: (item: MenuItem, variant?: MenuVariant, quantity?: number) => void;
  onOpenDetail: (item: MenuItem, initialVariantIdx: number) => void;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  onAddToCart,
  onDirectOrder,
  onOpenDetail,
}) => {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const hasVariants = Boolean(item.variants && item.variants.length > 0);
  const activeVariant = hasVariants ? item.variants![selectedVariantIdx] : undefined;
  const displayPrice = activeVariant ? activeVariant.price : item.price ?? 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(item, activeVariant, 1);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 900);
  };

  const handleOrderNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDirectOrder(item, activeVariant, 1);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      role="button"
      tabIndex={0}
      onClick={() => onOpenDetail(item, selectedVariantIdx)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenDetail(item, selectedVariantIdx);
        }
      }}
      aria-label={`${item.name} এর বিস্তারিত দেখুন`}
      className="group h-full min-h-[344px] flex flex-col bg-[#1C1C22] border border-[#2C2C35] hover:border-[#FACC15]/55 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/50 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#FACC15]"
    >
      {/* Top Real Food Photography */}
      <div className="relative h-36 w-full overflow-hidden bg-[#0F0F12] shrink-0">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#231C1A] to-[#141418] flex items-center justify-center">
            <Utensils className="w-7 h-7 text-[#FACC15]/60" />
          </div>
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1C1C22] via-transparent to-black/25"
          aria-hidden="true"
        />
      </div>

      {/* Card Body */}
      <div className="p-3.5 xl:p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Quiet Metadata */}
          <div className="flex items-center justify-between gap-2 text-[10.5px] text-[#9CA3AF] mb-1">
            <span className="truncate">
              #{toBanglaNumber(item.id)} · {item.subcategory}
            </span>
            {item.isSignature && (
              <span className="text-[#FACC15] font-semibold whitespace-nowrap shrink-0">
                স্পেশাল
              </span>
            )}
          </div>

          {/* Dish Title */}
          <h3 className="text-[15px] font-bold text-white leading-snug line-clamp-1 group-hover:text-[#FACC15] transition-colors">
            {item.name}
          </h3>

          {/* Concise Appetizing Description */}
          {item.description && (
            <p className="mt-1.5 text-[11.5px] text-[#9CA3AF] leading-relaxed line-clamp-2">
              {item.description}
            </p>
          )}

          {/* Compact Variant Selector OR Single-Item Portion Info */}
          {hasVariants ? (
            <div className="mt-2.5" role="group" aria-label={`${item.name} এর পরিমাণ নির্বাচন`}>
              <div className="flex flex-wrap gap-1">
                {item.variants!.map((variant, idx) => {
                  const isSelected = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.label}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedVariantIdx(idx);
                      }}
                      aria-pressed={isSelected}
                      className={`px-2 py-0.5 rounded text-[10.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer border focus-visible:outline-2 focus-visible:outline-[#FACC15] ${
                        isSelected
                          ? 'bg-[#FACC15] text-[#0F0F12] border-[#FACC15] font-bold'
                          : 'bg-[#141418] text-[#E5E7EB] border-[#2C2C35] hover:border-[#FACC15]/50 hover:text-white'
                      }`}
                    >
                      <span>{variant.label}</span>
                      <span className="mx-1 opacity-60">·</span>
                      <span className="tabular-nums">{formatBDTPlain(variant.price)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mt-2.5 pt-2 border-t border-[#2C2C35]/50 flex items-center justify-between gap-2 text-[10.5px] text-[#9CA3AF]">
              <span>পরিবেশনা:</span>
              <span className="font-medium text-[#E5E7EB] truncate">
                {item.portionLabel ?? '১ জন · ফ্রেশলি কুকড'}
              </span>
            </div>
          )}
        </div>

        {/* Pinned Bottom Price + Direct Order & Add to Cart */}
        <div className="mt-3 pt-2.5 border-t border-[#2C2C35] flex items-center justify-between gap-1.5">
          <div>
            <span className="text-[15px] xl:text-base font-bold text-[#FACC15] tabular-nums whitespace-nowrap">
              ৳{formatBDTPlain(displayPrice)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.97] cursor-pointer border focus-visible:outline-2 focus-visible:outline-[#FACC15] ${
                justAdded
                  ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400'
                  : 'bg-[#141418] border-[#2C2C35] hover:border-[#FACC15]/60 text-[#E5E7EB] hover:text-[#FACC15]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3 h-3 shrink-0" />
                  <span>যোগ</span>
                </>
              ) : (
                <>
                  <Plus className="w-3 h-3 shrink-0" />
                  <span>কার্ট</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleOrderNow}
              className="inline-flex items-center gap-1 px-2 xl:px-2.5 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 bg-[#DC2626] hover:bg-[#B91C1C] text-white transition-all duration-150 active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FACC15]"
            >
              <span>অর্ডার করুন</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

interface MenuItemDetailModalProps {
  item: MenuItem | null;
  initialVariantIdx: number;
  categoryName: string;
  onClose: () => void;
  onAddToCart: (item: MenuItem, variant?: MenuVariant, quantity?: number) => void;
  onDirectOrder: (item: MenuItem, variant?: MenuVariant, quantity?: number) => void;
}

const MenuItemDetailModal: React.FC<MenuItemDetailModalProps> = ({
  item,
  initialVariantIdx,
  categoryName,
  onClose,
  onAddToCart,
  onDirectOrder,
}) => {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(initialVariantIdx);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedVariantIdx(initialVariantIdx);
    setQuantity(1);
    setAddedFeedback(false);
  }, [item, initialVariantIdx]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const hasVariants = Boolean(item?.variants && item.variants.length > 0);
  const activeVariant =
    item && hasVariants ? item.variants![selectedVariantIdx] ?? item.variants![0] : undefined;
  const unitPrice = activeVariant ? activeVariant.price : item?.price ?? 0;
  const totalPrice = unitPrice * quantity;

  const handleConfirmAdd = () => {
    if (!item) return;
    onAddToCart(item, activeVariant, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => {
      setAddedFeedback(false);
      onClose();
    }, 550);
  };

  const handleOrderDirectly = () => {
    if (!item) return;
    onClose();
    onDirectOrder(item, activeVariant, quantity);
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-detail-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[90dvh] overflow-y-auto bg-[#1C1C22] border border-[#2C2C35] rounded-2xl shadow-2xl shadow-black/70 my-auto"
          >
            {/* Modal Top Photo */}
            <div className="relative h-44 sm:h-56 w-full bg-[#0F0F12] shrink-0">
              <img
                src={item.image}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1C1C22] via-black/25 to-black/35"
                aria-hidden="true"
              />

              <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-md bg-[#0F0F12]/80 border border-[#2C2C35] text-[11px] font-semibold text-[#FACC15]">
                  #{toBanglaNumber(item.id)} · {item.subcategory}
                </span>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="বন্ধ করুন"
                  className="w-9 h-9 rounded-lg bg-[#0F0F12]/85 border border-[#2C2C35] text-white hover:text-[#FACC15] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {item.isSignature && (
                <div className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FACC15]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>শেফ স্পেশাল</span>
                </div>
              )}
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
              <div>
                <p className="text-xs text-[#9CA3AF] mb-1">{categoryName}</p>
                <h3
                  id="dish-detail-title"
                  className="font-display text-2xl font-bold text-white leading-snug"
                >
                  {item.name}
                </h3>
                <p className="text-xs text-[#9CA3AF] mt-0.5">{item.nameEn}</p>

                {item.description && (
                  <p className="mt-3 text-sm text-[#E5E7EB]/90 leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>

              {/* Quick Dish Info Row */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-[#141418] border border-[#2C2C35] rounded-xl p-3">
                  <p className="text-[11px] text-[#9CA3AF]">পরিবেশনা</p>
                  <p className="text-xs font-semibold text-white mt-0.5">
                    {activeVariant
                      ? activeVariant.label
                      : item.portionLabel ?? '১ জন · ফ্রেশলি কুকড'}
                  </p>
                </div>

                <div className="bg-[#141418] border border-[#2C2C35] rounded-xl p-3 flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] text-[#9CA3AF]">প্রস্তুতি</p>
                    <p className="text-xs font-semibold text-white mt-0.5">
                      অর্ডার অনুযায়ী ফ্রেশ তৈরি
                    </p>
                  </div>
                </div>
              </div>

              {/* Variant Selector inside Popup */}
              {hasVariants && (
                <div>
                  <p className="text-xs font-semibold text-[#E5E7EB] mb-2">
                    পরিমাণ / সাইজ নির্বাচন করুন:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {item.variants!.map((variant, idx) => {
                      const isSelected = idx === selectedVariantIdx;
                      return (
                        <button
                          key={variant.label}
                          type="button"
                          onClick={() => setSelectedVariantIdx(idx)}
                          className={`px-3 py-2 rounded-lg border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#FACC15] text-[#0F0F12] border-[#FACC15]'
                              : 'bg-[#141418] text-[#E5E7EB] border-[#2C2C35] hover:border-[#FACC15]/50'
                          }`}
                        >
                          <span className="block text-xs font-semibold">{variant.label}</span>
                          <span
                            className={`block text-sm font-bold tabular-nums mt-0.5 ${
                              isSelected ? 'text-[#0F0F12]' : 'text-[#FACC15]'
                            }`}
                          >
                            ৳{formatBDTPlain(variant.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity & Dual Action Footer (Add to Cart OR Direct Order) */}
              <div className="pt-4 border-t border-[#2C2C35] space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center rounded-lg bg-[#141418] border border-[#2C2C35]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="পরিমাণ কমান"
                      className="w-9 h-9 inline-flex items-center justify-center text-[#E5E7EB] hover:text-[#FACC15] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-bold text-white tabular-nums">
                      {toBanglaNumber(quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="পরিমাণ বাড়ান"
                      className="w-9 h-9 inline-flex items-center justify-center text-[#E5E7EB] hover:text-[#FACC15] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <span className="text-[11px] text-[#9CA3AF] block">মোট মূল্য</span>
                    <span className="text-xl font-bold text-[#FACC15] tabular-nums">
                      ৳{formatBDTPlain(totalPrice)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleConfirmAdd}
                    className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border transition-all active:scale-[0.98] cursor-pointer ${
                      addedFeedback
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400'
                        : 'bg-[#141418] border-[#2C2C35] hover:border-[#FACC15]/60 text-white hover:text-[#FACC15]'
                    }`}
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>কার্টে যোগ হয়েছে</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>কার্টে রাখুন</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleOrderDirectly}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-bold transition-all active:scale-[0.98] cursor-pointer"
                  >
                    <span>এখনই অর্ডার করুন</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MenuSection: React.FC<MenuSectionProps> = ({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  searchInputRef,
  onAddToCart,
  onDirectOrder,
}) => {
  const [detailModalState, setDetailModalState] = useState<{
    item: MenuItem;
    variantIdx: number;
  } | null>(null);

  const categoryNameMap = useMemo(() => {
    const map = new Map<string, string>();
    MENU_CATEGORIES.forEach((cat) => map.set(cat.id, cat.nameBn));
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.categoryId === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.nameEn.toLowerCase().includes(query) ||
        item.subcategory.toLowerCase().includes(query) ||
        item.subcategoryEn.toLowerCase().includes(query) ||
        (item.description && item.description.toLowerCase().includes(query)) ||
        item.searchKeywords.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, searchQuery]);

  const groupedByCategory = useMemo(() => {
    const categoriesToShow =
      activeCategory === 'all'
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((c) => c.id === activeCategory);

    return categoriesToShow
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((item) => item.categoryId === cat.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, filteredItems]);

  return (
    <section id="menu" className="py-14 sm:py-20 lg:py-28 bg-[#0F0F12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10"
        >
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#FACC15] mb-2">
              আমাদের সম্পূর্ণ মেনু · ৯৭টি আইটেম
            </p>
            <h2 className="font-display text-balance text-2xl sm:text-4xl font-bold text-white">
              আমাদের মেনু তালিকা
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#9CA3AF] max-w-2xl">
              যেকোনো কার্ডে ক্লিক করে খাবারের বিস্তারিত দেখুন, অথবা সরাসরি <strong className="text-white">অর্ডার করুন</strong> বাটনে চাপ দিয়ে সাথে সাথে অর্ডার সম্পন্ন করুন।
            </p>
          </div>

          {/* Live Bangla/English Search Bar */}
          <div className="w-full lg:w-96 shrink-0">
            <label htmlFor="menu-search" className="sr-only">
              বাংলা বা ইংরেজিতে খাবার খুঁজুন
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                id="menu-search"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="খাবার খুঁজুন (যেমন: বার্গার, Pizza, মোমো, কাচ্চি)..."
                className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#1C1C22] border border-[#2C2C35] text-sm text-white placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#FACC15] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="সার্চ মুছুন"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md inline-flex items-center justify-center text-[#9CA3AF] hover:text-white hover:bg-[#2C2C35] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-3 mb-8 sm:mb-10 border-b border-[#2C2C35]"
          role="tablist"
          aria-label="মেনু ক্যাটাগরি ফিল্টার"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#FACC15] text-[#0F0F12]'
                : 'bg-[#1C1C22] text-[#E5E7EB] border border-[#2C2C35] hover:border-[#FACC15]/50 hover:text-white'
            }`}
          >
            সকল মেনু ({toBanglaNumber(MENU_ITEMS.length)})
          </button>

          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category.id)}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FACC15] text-[#0F0F12]'
                    : 'bg-[#1C1C22] text-[#E5E7EB] border border-[#2C2C35] hover:border-[#FACC15]/50 hover:text-white'
                }`}
              >
                {category.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Result Count */}
        <div className="flex items-center justify-between gap-4 mb-8 text-xs sm:text-sm text-[#9CA3AF]">
          <span>
            মোট <strong className="text-[#FACC15] tabular-nums">{toBanglaNumber(filteredItems.length)}</strong>টি আইটেম প্রদর্শিত হচ্ছে
          </span>
          {(activeCategory !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('');
              }}
              className="text-[#FACC15] hover:underline font-medium cursor-pointer whitespace-nowrap shrink-0"
            >
              সব ফিল্টার রিসেট করুন
            </button>
          )}
        </div>

        {/* Empty State */}
        {groupedByCategory.length === 0 ? (
          <div className="bg-[#1C1C22] border border-[#2C2C35] rounded-xl p-12 text-center">
            <Utensils className="w-10 h-10 text-[#9CA3AF] mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white">কোনো আইটেম পাওয়া যায়নি</h3>
            <p className="mt-1.5 text-sm text-[#9CA3AF]">
              অন্য নাম দিয়ে খুঁজে দেখুন অথবা সব ক্যাটাগরি নির্বাচন করুন।
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('');
              }}
              className="mt-5 px-5 py-2.5 rounded-lg bg-[#FACC15] text-[#0F0F12] text-sm font-bold cursor-pointer"
            >
              সম্পূর্ণ মেনু দেখুন
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {groupedByCategory.map(({ category, items }) => (
              <div key={category.id} className="space-y-5">
                {/* Category Heading */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-2.5 border-b border-[#2C2C35]">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {category.nameBn}
                    </h3>
                    <p className="text-xs text-[#9CA3AF] mt-0.5">{category.nameEn}</p>
                  </div>
                  <span className="text-xs font-medium text-[#FACC15] tabular-nums">
                    {toBanglaNumber(items.length)}টি আইটেম
                  </span>
                </div>

                {/* Compact Uniform 4-Column Laptop & Desktop Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {items.map((item) => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      onAddToCart={onAddToCart}
                      onDirectOrder={onDirectOrder}
                      onOpenDetail={(selectedItem, variantIdx) =>
                        setDetailModalState({ item: selectedItem, variantIdx })
                      }
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dish Detail Popup Modal */}
      <MenuItemDetailModal
        item={detailModalState?.item ?? null}
        initialVariantIdx={detailModalState?.variantIdx ?? 0}
        categoryName={
          detailModalState
            ? categoryNameMap.get(detailModalState.item.categoryId) ?? ''
            : ''
        }
        onClose={() => setDetailModalState(null)}
        onAddToCart={onAddToCart}
        onDirectOrder={onDirectOrder}
      />
    </section>
  );
};
