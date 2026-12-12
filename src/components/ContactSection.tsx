import React, { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'react-toastify';
import { Phone, Clock, MapPin, Copy, Check, Send, CreditCard } from 'lucide-react';
import { BrandLogoMark } from './Navbar';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    guests: '২ জন',
    dateTime: '',
    message: '',
  });
  const [submittedBooking, setSubmittedBooking] = useState(false);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText('01700000000');
    } catch {
      // ignore clipboard fallback
    }
    setCopied(true);
    toast.info('ডেমো নম্বর 01700-000000 কপি করা হয়েছে');
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name.trim() || !bookingForm.phone.trim()) return;
    setSubmittedBooking(true);
    toast.success('আপনার টেবিল বুকিং অনুরোধ গ্রহণ করা হয়েছে!');
  };

  return (
    <>
    <section id="contact" className="py-14 sm:py-20 lg:py-24 bg-[#141418] border-t border-[#2C2C35]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Payment Info Highlight Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 sm:mb-14 rounded-2xl bg-gradient-to-r from-[#DC2626] via-[#B91C1C] to-[#991B1B] p-5 sm:p-8 shadow-xl shadow-black/40 border border-[#EF4444]/40"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
            <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-black/25 border border-white/15 flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-[#FACC15]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wide text-[#FACC15]">
                  ডিজিটাল পেমেন্ট ও অর্ডার হটলাইন
                </p>
                <h3 className="font-display text-lg sm:text-2xl font-bold text-white mt-1 break-words">
                  বিকাশ, নগদ, রকেট : <span className="tabular-nums text-[#FACC15]">01700-000000</span> (ডেমো)
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={handleCopyNumber}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F0F12]/90 hover:bg-[#0F0F12] text-white text-sm font-semibold border border-white/15 cursor-pointer transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#FACC15]" />
                    <span>নম্বর কপি হয়েছে</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#FACC15]" />
                    <span>নম্বর কপি করুন</span>
                  </>
                )}
              </button>

              <a
                href="tel:01700000000"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#FBBF24] text-[#0F0F12] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" />
                <span className="tabular-nums">কল করুন: 01700-000000</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contact Info & Table Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#FACC15] mb-2">
                যোগাযোগ
              </p>
              <h2 className="font-display text-balance text-3xl sm:text-4xl font-bold text-white">
                টেবিল বুকিং ও সরাসরি যোগাযোগ
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                পারিবারিক অনুষ্ঠান, জন্মদিন, অফিস লাঞ্চ কিংবা ডিনারের জন্য আগে থেকেই টেবিল বুক করুন অথবা সরাসরি আমাদের হটলাইনে কল করুন।
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-[#1C1C22] border border-[#2C2C35] rounded-xl p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4">
                <span className="w-10 h-10 rounded-lg bg-[#141418] border border-[#2C2C35] inline-flex items-center justify-center text-[#EF4444] shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white">অর্ডার ও বুকিং হটলাইন</h3>
                  <a
                    href="tel:01700000000"
                    className="text-lg font-bold text-[#FACC15] tabular-nums hover:underline mt-0.5 inline-block"
                  >
                    01700-000000
                  </a>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">বিকাশ / নগদ / রকেট (ডেমো নম্বর)</p>
                </div>
              </div>

              <div className="bg-[#1C1C22] border border-[#2C2C35] rounded-xl p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4">
                <span className="w-10 h-10 rounded-lg bg-[#141418] border border-[#2C2C35] inline-flex items-center justify-center text-[#FACC15] shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white">খোলার সময়সূচি</h3>
                  <p className="text-sm text-[#E5E7EB] mt-0.5">প্রতিদিন: সকাল ৭:০০ টা — রাত ১১:৩০ টা</p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">সপ্তাহের ৭ দিনই খোলা (ডাইন-ইন, টেকওয়ে ও ডেলিভারি)</p>
                </div>
              </div>

              <div className="bg-[#1C1C22] border border-[#2C2C35] rounded-xl p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4">
                <span className="w-10 h-10 rounded-lg bg-[#141418] border border-[#2C2C35] inline-flex items-center justify-center text-[#FACC15] shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white">রেস্তোরাঁর অবস্থান</h3>
                  <p className="text-sm text-[#E5E7EB] mt-0.5">
                    সম্পদ চাইনিজ রেস্তোরাঁ (SHAMPAD CHINESE RESTAURANT — New Luxury)
                  </p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">
                    মেইন রোড, প্রাণকেন্দ্র — ফ্যামিলি ডাইনিং ও পার্সেল সার্ভিস
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7 bg-[#1C1C22] border border-[#2C2C35] rounded-2xl p-4 sm:p-8"
          >
            {submittedBooking ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 inline-flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  আপনার বুকিং/বার্তা গ্রহণ করা হয়েছে!
                </h3>
                <p className="text-sm text-[#E5E7EB] max-w-md mx-auto leading-relaxed">
                  ধন্যবাদ <strong className="text-[#FACC15]">{bookingForm.name}</strong>। আমাদের প্রতিনিধি শীঘ্রই{' '}
                  <span className="tabular-nums font-semibold">{bookingForm.phone}</span> নম্বরে যোগাযোগ করে নিশ্চিত করবেন।
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedBooking(false);
                    setBookingForm({
                      name: '',
                      phone: '',
                      guests: '২ জন',
                      dateTime: '',
                      message: '',
                    });
                  }}
                  className="mt-2 px-5 py-2.5 rounded-lg bg-[#FACC15] text-[#0F0F12] text-sm font-bold cursor-pointer"
                >
                  নতুন বার্তা পাঠান
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-[#2C2C35] pb-4">
                  <h3 className="font-display text-xl font-bold text-white">
                    টেবিল বুকিং অথবা প্রশ্ন পাঠান
                  </h3>
                  <p className="text-xs text-[#9CA3AF] mt-1">
                    আপনার তথ্য দিন, আমরা দ্রুত যোগাযোগ করব।
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-name" className="block text-xs font-medium text-[#E5E7EB] mb-1.5">
                      আপনার নাম *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="যেমন: রাকিবুল ইসলাম"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm text-white placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FACC15]"
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-phone" className="block text-xs font-medium text-[#E5E7EB] mb-1.5">
                      মোবাইল নম্বর *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={bookingForm.phone}
                      onChange={(e) => setBookingForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="01700-000000"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm text-white placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FACC15] tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-guests" className="block text-xs font-medium text-[#E5E7EB] mb-1.5">
                      অতিথির সংখ্যা
                    </label>
                    <select
                      id="booking-guests"
                      value={bookingForm.guests}
                      onChange={(e) => setBookingForm((p) => ({ ...p, guests: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm text-white focus:outline-none focus:border-[#FACC15]"
                    >
                      <option value="২ জন">২ জন</option>
                      <option value="৪ জন (ফ্যামিলি)">৪ জন (ফ্যামিলি)</option>
                      <option value="৬-৮ জন">৬-৮ জন</option>
                      <option value="১০+ জন (পার্টি/ইভেন্ট)">১০+ জন (পার্টি/ইভেন্ট)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="booking-datetime" className="block text-xs font-medium text-[#E5E7EB] mb-1.5">
                      তারিখ ও সময়
                    </label>
                    <input
                      id="booking-datetime"
                      type="text"
                      value={bookingForm.dateTime}
                      onChange={(e) => setBookingForm((p) => ({ ...p, dateTime: e.target.value }))}
                      placeholder="যেমন: আজ সন্ধ্যা ৭:৩০"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm text-white placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FACC15]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="booking-message" className="block text-xs font-medium text-[#E5E7EB] mb-1.5">
                    বার্তা বা বিশেষ অনুরোধ
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    value={bookingForm.message}
                    onChange={(e) => setBookingForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="আপনার পছন্দের খাবার, টেবিল বা পার্সেল সংক্রান্ত কোনো তথ্য থাকলে লিখুন..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm text-white placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FACC15]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#FACC15] hover:bg-[#FBBF24] text-[#0F0F12] text-sm font-bold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>বার্তা ও বুকিং পাঠান</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>

      </div>
    </section>

    {/* Dedicated Full-Width Professional Restaurant Footer */}
    <footer className="bg-[#0B0B0E] border-t border-[#2C2C35]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-10 sm:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Col 1: Brand, Story & Direct Links */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <BrandLogoMark className="h-12 w-auto" />
            <p className="text-sm text-[#9CA3AF] leading-relaxed max-w-sm">
              স্বাদ ও মানের অনন্য মেলবন্ধন — ফাস্ট ফুড, পিজ্জা, চাইনিজ ফ্যামিলি ডিশ, কাচ্চি বিরিয়ানি ও ফ্রেশ ডেজার্টের আধুনিক নিউ লাক্সারি রেস্তোরাঁ।
            </p>
            <div className="text-xs font-medium text-[#E5E7EB] space-y-1">
              <p>
                প্রতিদিন খোলা: <span className="text-[#FACC15]">সকাল ৭:০০ — রাত ১১:৩০</span>
              </p>
              <p className="text-[#9CA3AF]">মেইন রোড, প্রাণকেন্দ্র — ফ্যামিলি ডাইনিং ও পার্সেল সার্ভিস</p>
            </div>
            <div className="pt-1 flex items-center gap-2.5">
              <a
                href="tel:01700000000"
                aria-label="ফোন কল"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141418] border border-[#2C2C35] hover:border-[#FACC15]/60 text-xs font-medium text-[#E5E7EB] hover:text-[#FACC15] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#EF4444]" />
                <span>কল</span>
              </a>
              <a
                href="https://wa.me/8801700000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141418] border border-[#2C2C35] hover:border-[#22C55E]/60 text-xs font-medium text-[#E5E7EB] hover:text-[#22C55E] transition-colors"
              >
                <span>হোয়াটসঅ্যাপ</span>
              </a>
              <a
                href="https://m.me/shampadchineserestaurant"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141418] border border-[#2C2C35] hover:border-[#0084FF]/60 text-xs font-medium text-[#E5E7EB] hover:text-[#38BDF8] transition-colors"
              >
                <span>মেসেঞ্জার</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-sm font-bold text-white tracking-wide">দ্রুত লিংক</h3>
            <ul className="space-y-2.5 text-sm text-[#9CA3AF]">
              <li>
                <a href="#home" className="hover:text-[#FACC15] transition-colors">হোম</a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FACC15] transition-colors">আমাদের সম্পর্কে</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#FACC15] transition-colors">সম্পূর্ণ মেনু (৯৭)</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FACC15] transition-colors">গ্যালারি</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#FACC15] transition-colors">গ্রাহকদের মতামত</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FACC15] transition-colors">টেবিল বুকিং ও যোগাযোগ</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Menu Highlights */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-bold text-white tracking-wide">জনপ্রিয় ক্যাটাগরি</h3>
            <ul className="space-y-2.5 text-sm text-[#9CA3AF]">
              <li>
                <a href="#menu" className="hover:text-[#FACC15] transition-colors">ফাস্ট ফুড, বার্গার ও মোমো</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#FACC15] transition-colors">প্রিমিয়াম পিজ্জা, পাস্তা ও উইংস</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#FACC15] transition-colors">সিঙ্গেল ও ফ্যামিলি সেট মেনু</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#FACC15] transition-colors">চাইনিজ ফ্যামিলি ডিশ ও সিজলিং</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#FACC15] transition-colors">কাচ্চি বিরিয়ানি ও বাংলা খাবার</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#FACC15] transition-colors">স্পেশাল ফালুদা, জুস ও কফি</a>
              </li>
            </ul>
          </div>

          {/* Col 4: Order & Digital Payment */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-bold text-white tracking-wide">অর্ডার ও পেমেন্ট</h3>
            <div className="bg-[#141418] border border-[#2C2C35] rounded-xl p-4 space-y-3 text-sm text-[#9CA3AF]">
              <div>
                <span className="block text-[11px] text-[#9CA3AF]">হটলাইন ও হোম ডেলিভারি</span>
                <a
                  href="tel:01700000000"
                  className="text-base font-bold text-[#FACC15] tabular-nums hover:underline"
                >
                  01700-000000
                </a>
              </div>
              <div className="pt-2 border-t border-[#2C2C35]">
                <span className="block text-[11px] text-[#9CA3AF]">বিকাশ · নগদ · রকেট (ডেমো)</span>
                <span className="font-semibold text-[#E5E7EB] tabular-nums">01700-000000</span>
              </div>
              <p className="text-xs text-[#9CA3AF] pt-2 border-t border-[#2C2C35] leading-relaxed">
                সেবা সমূহ: ডাইন-ইন · টেকওয়ে · হোম ডেলিভারি
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-[#08080A] border-t border-[#1F1F26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 lg:pr-20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9CA3AF] text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} সম্পদ চাইনিজ রেস্তোরাঁ (SHAMPAD CHINESE RESTAURANT) — সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p>
            ১০০% ফ্রেশ ও হালাল পরিবেশনা · New Luxury Dining
          </p>
        </div>
      </div>
    </footer>
    </>
  );
};
