import React, { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'react-toastify';
import { Star, MessageSquarePlus, CheckCircle2, X, Send, Utensils } from 'lucide-react';
import { CustomerReview } from '../types/menu';
import { toBanglaNumber } from '../utils/format';

const REVIEWS_STORAGE_KEY = 'shampad_restaurant_reviews_v2';

const REVIEW_DISH_PRESETS = [
  { label: 'চাইনিজ ও সেট প্ল্যাটার', image: '/src/assets/images/menu_set_platter_combo_1797095805820.jpg' },
  { label: 'বার্গার, মোমো ও মিটবক্স', image: '/src/assets/images/gallery_burger_momo_1797095143300.jpg' },
  { label: 'পিজ্জা ও বেকড পাস্তা', image: '/src/assets/images/gallery_pizza_pasta_1797095142220.jpg' },
  { label: 'থাই স্যুপ ও নুডলস', image: '/src/assets/images/menu_thai_soup_noodles_1797095806634.jpg' },
  { label: 'বিরিয়ানি ও বাংলা খাবার', image: '/src/assets/images/gallery_biriyani_1797095143504.jpg' },
  { label: 'ফালুদা, জুস ও কফি', image: '/src/assets/images/gallery_faluda_drinks_1797095143719.jpg' },
];

const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    customerName: 'তানভীর আহমেদ',
    orderedItem: 'রয়্যাল ফ্যামিলি ফিস্ট (১:৪)',
    visitType: 'ডাইন-ইন',
    rating: 5,
    comment:
      'পরিবার নিয়ে ডিনারে গিয়েছিলাম। থাই স্যুপ আর থাই চিকেন ফ্রাইয়ের স্বাদ একদম অসাধারণ ছিল। পরিবেশটাও বেশ পরিচ্ছন্ন ও আরামদায়ক।',
    dateLabel: '১০ ডিসেম্বর ২০২৬',
    dishImage: '/src/assets/images/hero_feast_spread_1797095141125.jpg',
  },
  {
    id: 'rev-2',
    customerName: 'নুসরাত জাহান মীম',
    orderedItem: 'চিকেন নাগা বার্গার ও ফ্রাই মোমো',
    visitType: 'হোম ডেলিভারি',
    rating: 5,
    comment:
      'বাসায় অর্ডার করেছিলাম, একদম গরম গরম ডেলিভারি পেয়েছি। নাগা বার্গার আর স্টিম-ফাই মোমোর স্পাইসি সসটা দারুণ লেগেছে।',
    dateLabel: '৮ ডিসেম্বর ২০২৬',
    dishImage: '/src/assets/images/gallery_burger_momo_1797095143300.jpg',
  },
  {
    id: 'rev-3',
    customerName: 'লিটন চৌধুরী',
    orderedItem: 'বাশমতী কাচ্চি ও স্পেশাল ফালুদা',
    visitType: 'ডাইন-ইন',
    rating: 5,
    comment:
      'কাচ্চির চাল একদম ঝরঝরে আর মাংস খুবই নরম ছিল। শেষে সম্পদ স্পেশাল ফালুদা নিয়েছিলাম—দাম অনুযায়ী মান সত্যিই প্রশংসনীয়।',
    dateLabel: '৫ ডিসেম্বর ২০২৬',
    dishImage: '/src/assets/images/gallery_biriyani_1797095143504.jpg',
  },
  {
    id: 'rev-4',
    customerName: 'সাব্বির হোসেন',
    orderedItem: 'সম্পদ মিক্সড ফ্রাইড রাইস ও মাটন সিজলিং',
    visitType: 'টেকওয়ে',
    rating: 4,
    comment:
      'চাইনিজ ডিশের পরিমাণ (১:২) দুজনের জন্য যথেষ্ট। মিক্সড ফ্রাইড রাইসে প্রন আর চিকেনের পরিমাণ ভালো ছিল। সার্ভিসও খুব দ্রুত।',
    dateLabel: '২ ডিসেম্বর ২০২৬',
    dishImage: '/src/assets/images/gallery_chinese_platter_1797095142829.jpg',
  },
  {
    id: 'rev-5',
    customerName: 'মেহেদী হাসান রনি',
    orderedItem: 'ওভেন বেকড পাস্তা ও প্রিমিয়াম চিকেন পিজ্জা ১০"',
    visitType: 'ডাইন-ইন',
    rating: 5,
    comment:
      'বন্ধুদের আড্ডায় পিজ্জা আর ওভেন বেকড পাস্তা অর্ডার করেছিলাম। চিজের পরিমাণ ও টেস্ট দুটোই শহরের সেরাগুলোর মধ্যে একটি।',
    dateLabel: '২৯ নভেম্বর ২০২৬',
    dishImage: '/src/assets/images/gallery_pizza_pasta_1797095142220.jpg',
  },
  {
    id: 'rev-6',
    customerName: 'ফারজানা আক্তার',
    orderedItem: 'সিগনেচার সেট (১:১) ও ম্যাংগো মজিটো',
    visitType: 'হোম ডেলিভারি',
    rating: 5,
    comment:
      'বিকাশে পেমেন্ট করে হোম ডেলিভারি নিয়েছিলাম। প্যাকেজিং খুব সুন্দর ছিল এবং খাবারের মান একদম ফ্রেশ ছিল। আবারও অর্ডার করব।',
    dateLabel: '২৫ নভেম্বর ২০২৬',
    dishImage: '/src/assets/images/gallery_faluda_drinks_1797095143719.jpg',
  },
];

function loadReviews(): CustomerReview[] {
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return INITIAL_REVIEWS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_REVIEWS;
  } catch {
    return INITIAL_REVIEWS;
  }
}

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<CustomerReview[]>(loadReviews);
  const [ratingFilter, setRatingFilter] = useState<'all' | 5 | 4>('all');
  const [showForm, setShowForm] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [orderedItem, setOrderedItem] = useState('');
  const [visitType, setVisitType] = useState<CustomerReview['visitType']>('ডাইন-ইন');
  const [selectedDishImage, setSelectedDishImage] = useState(REVIEW_DISH_PRESETS[0].image);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // ignore storage quota errors
    }
  }, [reviews]);

  const stats = useMemo(() => {
    const total = reviews.length;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const average = total > 0 ? (sum / total).toFixed(1) : '5.0';
    const fiveStarCount = reviews.filter((r) => r.rating === 5).length;
    const fourStarCount = reviews.filter((r) => r.rating === 4).length;
    return { total, average, fiveStarCount, fourStarCount };
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    if (ratingFilter === 'all') return reviews;
    return reviews.filter((r) => r.rating === ratingFilter);
  }, [reviews, ratingFilter]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !comment.trim()) return;

    const todayLabel = new Date().toLocaleDateString('bn-BD', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const newReview: CustomerReview = {
      id: `rev-${Date.now()}`,
      customerName: customerName.trim(),
      orderedItem: orderedItem.trim() || 'রেস্তোরাঁ ডাইনিং',
      visitType,
      rating,
      comment: comment.trim(),
      dateLabel: todayLabel,
      dishImage: selectedDishImage,
    };

    setReviews((prev) => [newReview, ...prev]);
    setCustomerName('');
    setOrderedItem('');
    setVisitType('ডাইন-ইন');
    setSelectedDishImage(REVIEW_DISH_PRESETS[0].image);
    setRating(5);
    setComment('');
    setShowForm(false);
    setRatingFilter('all');
    setSubmittedNotice(true);
    toast.success('ধন্যবাদ! আপনার মূল্যবান রিভিউ সফলভাবে যুক্ত হয়েছে।');
    window.setTimeout(() => setSubmittedNotice(false), 4000);
  };

  return (
    <section id="reviews" className="py-14 sm:py-20 lg:py-28 bg-[#0F0F12] border-t border-[#2C2C35]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Header + Rating Summary */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-8 sm:mb-10"
        >
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#FACC15] mb-2">
              গ্রাহকদের মতামত · CUSTOMER REVIEWS
            </p>
            <h2 className="font-display text-balance text-2xl sm:text-4xl font-bold text-white">
              আমাদের অতিথিদের অভিজ্ঞতা
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#9CA3AF] max-w-2xl">
              যারা ইতিমধ্যে আমাদের খাবার উপভোগ করেছেন তাদের বাস্তব রিভিউ পড়ুন এবং আপনার নিজের অভিজ্ঞতাও শেয়ার করুন।
            </p>
          </div>

          {/* Live Rating Summary & Write Review CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[#1C1C22] border border-[#2C2C35] rounded-xl p-4 sm:p-5 shrink-0">
            <div className="flex items-center gap-3.5 pr-0 sm:pr-4 sm:border-r border-[#2C2C35]">
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#FACC15] tabular-nums">
                {toBanglaNumber(stats.average)}
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-[#FACC15]" aria-label="গড় রেটিং ৫ এর মধ্যে">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-[#FACC15] text-[#FACC15]" />
                  ))}
                </div>
                <p className="text-xs text-[#9CA3AF] mt-1 tabular-nums">
                  মোট {toBanglaNumber(stats.total)}টি রিভিউ
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {showForm ? (
                <>
                  <X className="w-4 h-4" />
                  <span>ফর্ম বন্ধ করুন</span>
                </>
              ) : (
                <>
                  <MessageSquarePlus className="w-4 h-4" />
                  <span>আপনার রিভিউ লিখুন</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Success Toast Banner */}
        <AnimatePresence>
          {submittedNotice && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8 rounded-xl bg-emerald-600/15 border border-emerald-500/40 px-4 py-3 flex items-center gap-3 text-sm text-emerald-300"
              role="status"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>ধন্যবাদ! আপনার মূল্যবান রিভিউ সফলভাবে যুক্ত করা হয়েছে।</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Write a Review Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mb-10 bg-[#1C1C22] border border-[#FACC15]/40 rounded-2xl p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#2C2C35]">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    আপনার মতামত দিন
                  </h3>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">
                    আমাদের খাবার ও সার্ভিস কেমন লেগেছে তা নিচে লিখে জানান।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  aria-label="বন্ধ করুন"
                  className="w-8 h-8 rounded-lg bg-[#141418] border border-[#2C2C35] text-[#9CA3AF] hover:text-white inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label htmlFor="review-name" className="block text-xs font-medium text-[#E5E7EB] mb-1.5">
                      আপনার নাম *
                    </label>
                    <input
                      id="review-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="যেমন: আরিফুল ইসলাম"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm text-white placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FACC15]"
                    />
                  </div>

                  <div>
                    <label htmlFor="review-item" className="block text-xs font-medium text-[#E5E7EB] mb-1.5">
                      কী খাবার অর্ডার করেছিলেন?
                    </label>
                    <input
                      id="review-item"
                      type="text"
                      value={orderedItem}
                      onChange={(e) => setOrderedItem(e.target.value)}
                      placeholder="যেমন: চিকেন ফ্রাইড রাইস"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm text-white placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FACC15]"
                    />
                  </div>

                  <div>
                    <label htmlFor="review-visit" className="block text-xs font-medium text-[#E5E7EB] mb-1.5">
                      সেবার ধরন
                    </label>
                    <select
                      id="review-visit"
                      value={visitType}
                      onChange={(e) => setVisitType(e.target.value as CustomerReview['visitType'])}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm text-white focus:outline-none focus:border-[#FACC15]"
                    >
                      <option value="ডাইন-ইন">ডাইন-ইন</option>
                      <option value="হোম ডেলিভারি">হোম ডেলিভারি</option>
                      <option value="টেকওয়ে">টেকওয়ে</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="review-photo" className="block text-xs font-medium text-[#E5E7EB] mb-1.5">
                      খাবারের ছবি নির্বাচন করুন
                    </label>
                    <select
                      id="review-photo"
                      value={selectedDishImage}
                      onChange={(e) => setSelectedDishImage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm text-white focus:outline-none focus:border-[#FACC15]"
                    >
                      {REVIEW_DISH_PRESETS.map((preset) => (
                        <option key={preset.label} value={preset.image}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Star Picker */}
                <div>
                  <span className="block text-xs font-medium text-[#E5E7EB] mb-2">
                    রেটিং নির্বাচন করুন ({toBanglaNumber(hoverRating ?? rating)} স্টার)
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = (hoverRating ?? rating) >= star;
                      return (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(null)}
                          aria-label={`${toBanglaNumber(star)} স্টার`}
                          className="p-1.5 rounded-lg bg-[#141418] border border-[#2C2C35] hover:border-[#FACC15]/60 cursor-pointer transition-colors"
                        >
                          <Star
                            className={`w-5 h-5 transition-colors ${
                              active ? 'fill-[#FACC15] text-[#FACC15]' : 'text-[#9CA3AF]/40'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="review-comment" className="block text-xs font-medium text-[#E5E7EB] mb-1.5">
                    আপনার অভিজ্ঞতা *
                  </label>
                  <textarea
                    id="review-comment"
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="খাবারের স্বাদ, পরিমাণ এবং সার্ভিস সম্পর্কে আপনার মতামত লিখুন..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm text-white placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FACC15]"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#FBBF24] text-[#0F0F12] text-sm font-bold cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>রিভিউ প্রকাশ করুন</span>
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Rating Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => setRatingFilter('all')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              ratingFilter === 'all'
                ? 'bg-[#FACC15] text-[#0F0F12]'
                : 'bg-[#1C1C22] text-[#E5E7EB] border border-[#2C2C35] hover:border-[#FACC15]/50'
            }`}
          >
            সব রিভিউ ({toBanglaNumber(stats.total)})
          </button>
          <button
            type="button"
            onClick={() => setRatingFilter(5)}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              ratingFilter === 5
                ? 'bg-[#FACC15] text-[#0F0F12]'
                : 'bg-[#1C1C22] text-[#E5E7EB] border border-[#2C2C35] hover:border-[#FACC15]/50'
            }`}
          >
            ৫ স্টার ({toBanglaNumber(stats.fiveStarCount)})
          </button>
          <button
            type="button"
            onClick={() => setRatingFilter(4)}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              ratingFilter === 4
                ? 'bg-[#FACC15] text-[#0F0F12]'
                : 'bg-[#1C1C22] text-[#E5E7EB] border border-[#2C2C35] hover:border-[#FACC15]/50'
            }`}
          >
            ৪ স্টার ({toBanglaNumber(stats.fourStarCount)})
          </button>
        </div>

        {/* Reviews Grid with Small Dish Thumbnail on Every Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((review, idx) => (
            <motion.article
              key={review.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#1C1C22] border border-[#2C2C35] hover:border-[#FACC15]/45 rounded-xl p-5 flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-0.5" aria-label={`${toBanglaNumber(review.rating)} স্টার রেটিং`}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= review.rating
                            ? 'fill-[#FACC15] text-[#FACC15]'
                            : 'text-[#9CA3AF]/30'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#9CA3AF] tabular-nums">{review.dateLabel}</span>
                </div>

                <p className="text-sm sm:text-[15px] text-[#E5E7EB] leading-relaxed">
                  “{review.comment}”
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#2C2C35] flex items-center gap-3">
                {review.dishImage ? (
                  <img
                    src={review.dishImage}
                    alt={review.orderedItem}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-lg object-cover border border-[#2C2C35] bg-[#0F0F12] shrink-0"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-lg bg-[#141418] border border-[#2C2C35] flex items-center justify-center shrink-0">
                    <Utensils className="w-4 h-4 text-[#FACC15]" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-white truncate">{review.customerName}</h3>
                  <p className="text-xs text-[#9CA3AF] mt-0.5 truncate">
                    {review.visitType} · {review.orderedItem}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
