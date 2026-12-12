import React from 'react';
import { motion } from 'motion/react';
import { ChefHat, Sparkles, Users, Truck, Award, Flame } from 'lucide-react';
import headChefPortrait from '../assets/images/shampad_head_chef_1797097458151.jpg';

const STATS = [
  {
    value: '৯৭+',
    label: 'মেনু আইটেম',
    detail: 'ফাস্ট ফুড, পিজ্জা, চাইনিজ ও দেশি বিরিয়ানি',
    icon: ChefHat,
  },
  {
    value: '১০০%',
    label: 'ফ্রেশ ও হালাল উপাদান',
    detail: 'প্রতিদিন তাজা মসলা ও স্বাস্থ্যসম্মত রান্নাঘর',
    icon: Sparkles,
  },
  {
    value: '১:১ থেকে ১:৪',
    label: 'সিঙ্গেল ও ফ্যামিলি প্ল্যাটার',
    detail: 'পরিবার ও বন্ধুদের আড্ডার উপযোগী পরিবেশনা',
    icon: Users,
  },
  {
    value: '৩টি মাধ্যম',
    label: 'ডাইন-ইন · টেকওয়ে · ডেলিভারি',
    detail: 'গরম ও সতেজ খাবার সরাসরি আপনার টেবিলে',
    icon: Truck,
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-14 sm:py-20 lg:py-28 bg-[#141418] border-y border-[#2C2C35]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Story Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-wider text-[#FACC15] mb-3">
              আমাদের সম্পর্কে
            </p>
            <h2 className="font-display text-balance text-2xl sm:text-4xl font-bold text-white leading-tight">
              আতিথেয়তা ও আধুনিক স্বাদের বিশ্বস্ত ঠিকানা
            </h2>
            <p className="mt-4 sm:mt-5 text-[#E5E7EB] leading-relaxed text-sm sm:text-base">
              <strong className="text-white font-semibold">সম্পদ চাইনিজ রেস্তোরাঁ</strong>{' '}
              নিয়ে এসেছে বাংলাদেশি-স্টাইল চাইনিজ, প্রিমিয়াম ফাস্ট ফুড এবং ঐতিহ্যবাহী বাংলা খাবার ও কাচ্চি বিরিয়ানির এক অনন্য সমন্বয়।
            </p>
            <p className="mt-3 sm:mt-4 text-[#9CA3AF] leading-relaxed text-sm sm:text-base">
              আমাদের প্রতিটি পদ দক্ষ শেফদের তত্ত্বাবধানে বাছাইকৃত হালাল মাংস, তাজা সবজি ও খাঁটি মসলায় অর্ডার অনুযায়ী গরম গরম প্রস্তুত করা হয়। প্রিয়জনদের নিয়ে মনোরম ফ্যামিলি ডাইনিং কিংবা বাসা-অফিসে দ্রুত হোম ডেলিভারি—প্রতিটি পরিবেশনায় আমরা মান ও পরিচ্ছন্নতায় আপসহীন।
            </p>

            <div className="mt-6 sm:mt-7 pt-5 sm:pt-6 border-t border-[#2C2C35] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#E5E7EB]">
              <span>প্রতিদিন খোলা: সকাল ৭:০০ — রাত ১১:৩০</span>
              <span aria-hidden="true" className="text-[#9CA3AF]">·</span>
              <a
                href="#reviews"
                className="text-[#FACC15] font-semibold hover:underline"
              >
                গ্রাহকদের রিভিউ দেখুন →
              </a>
            </div>
          </motion.div>

          {/* Animated Highlight Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#1C1C22] border border-[#2C2C35] rounded-xl p-5 sm:p-6 hover:border-[#FACC15]/50 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between gap-4 mb-3 sm:mb-4">
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#FACC15] tabular-nums">
                      {stat.value}
                    </span>
                    <span className="w-10 h-10 rounded-lg bg-[#141418] border border-[#2C2C35] inline-flex items-center justify-center text-[#EF4444]">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white">{stat.label}</h3>
                  <p className="mt-1.5 text-sm text-[#9CA3AF] leading-relaxed">{stat.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Head Chef Spotlight Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#1C1C22] border border-[#2C2C35] rounded-2xl overflow-hidden shadow-xl shadow-black/40"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Chef Portrait */}
            <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[340px] bg-[#0F0F12]">
              <img
                src={headChefPortrait}
                alt="সম্পদ চাইনিজ রেস্তোরাঁর প্রধান শেফ"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1C1C22]/90 via-transparent to-black/20 lg:bg-gradient-to-r lg:from-transparent lg:to-[#1C1C22]/85"
                aria-hidden="true"
              />
            </div>

            {/* Chef Bio & Specialties */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-xs font-semibold tracking-wider text-[#FACC15]">
                    আমাদের প্রধান শেফ · কিচেন লিডার
                  </span>
                  <span className="text-xs text-[#9CA3AF]">১৮+ বছরের অভিজ্ঞতা</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  শেফ মোঃ কামাল উদ্দিন
                </h3>
                <p className="text-xs sm:text-sm font-medium text-[#EF4444] mt-1">
                  এক্সিকিউটিভ হেড শেফ — চাইনিজ ওয়ক, থাই ও মোগলাই কুইজিন
                </p>

                <blockquote className="mt-4 text-sm sm:text-base text-[#E5E7EB]/90 leading-relaxed">
                  &ldquo;প্রতিটি প্লেট খাবারই আমাদের অতিথিদের প্রতি ভালোবাসা ও সম্মানের প্রতীক। আমরা কখনো বাসি উপকরণ ব্যবহার করি না—প্রতিটি স্যুপ, ফ্রাইড রাইস, সিজলিং ও বিরিয়ানি অর্ডার পাওয়ার সাথে সাথেই গরম ও পরিচ্ছন্ন পরিবেশে রান্না করা হয়।&rdquo;
                </blockquote>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#2C2C35]">
                <div className="bg-[#141418] border border-[#2C2C35] rounded-xl p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#FACC15]">
                    <Flame className="w-3.5 h-3.5 shrink-0" />
                    <span>চাইনিজ ওয়ক</span>
                  </div>
                  <p className="text-xs text-[#9CA3AF] mt-1">
                    চিকেন সিজলিং, ফ্রাইড রাইস ও থাই স্পেশাল স্যুপ
                  </p>
                </div>

                <div className="bg-[#141418] border border-[#2C2C35] rounded-xl p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#FACC15]">
                    <Award className="w-3.5 h-3.5 shrink-0" />
                    <span>ফাস্ট ফুড ও পিজ্জা</span>
                  </div>
                  <p className="text-xs text-[#9CA3AF] mt-1">
                    জুসি চিজ বার্গার, ক্রিমি পাস্তা ও স্পেশাল পিজ্জা
                  </p>
                </div>

                <div className="bg-[#141418] border border-[#2C2C35] rounded-xl p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#FACC15]">
                    <ChefHat className="w-3.5 h-3.5 shrink-0" />
                    <span>বাংলা ও কাচ্চি</span>
                  </div>
                  <p className="text-xs text-[#9CA3AF] mt-1">
                    হাঁড়ি কাচ্চি বিরিয়ানি, রোস্ট পোলাও ও ভুনা আইটেম
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#9CA3AF]">
                  ১০০% হালাল ও তাজা উপাদানে প্রতিদিন পরিবেশিত
                </span>
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>শেফের স্পেশাল মেনু দেখুন</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
