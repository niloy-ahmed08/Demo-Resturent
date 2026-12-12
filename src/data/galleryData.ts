import { GalleryItem } from '../types/menu';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'burgers-momos',
    titleEn: 'Gourmet Burgers & Momos',
    titleBn: 'গুরমেট বার্গার ও স্পেশাল মোমো',
    descriptionEn:
      'জুইসি ডাবল পেটি চিকেন বার্গার, নাগা বার্গার এবং স্পাইসি চিলি সসসহ স্টিম, ফ্রাই ও বি.বি.কিউ মোমো।',
    categoryTag: 'ফাস্ট ফুড',
    image: '/src/assets/images/gallery_burger_momo_1797095143300.jpg',
    featuredPrice: '৳১৫০ — ৳২৮০',
    linkedCategory: 'fast-food',
  },
  {
    id: 'pizza-pasta',
    titleEn: 'Wood-Fired Pizza & Pasta',
    titleBn: 'প্রিমিয়াম পিজ্জা ও ওভেন বেকড পাস্তা',
    descriptionEn:
      '৬" থেকে ১২" সাইজের প্রিমিয়াম চিকেন মোজারেলা পিজ্জা এবং ক্রিমি চিজি ওভেন বেকড পাস্তা ১:২ ডিশ।',
    categoryTag: 'পিজ্জা ও পাস্তা',
    image: '/src/assets/images/gallery_pizza_pasta_1797095142220.jpg',
    featuredPrice: '৳৩২০ — ৳৮৮০',
    linkedCategory: 'pizza-pasta-fry',
  },
  {
    id: 'fried-rice-curry',
    titleEn: 'Fried Rice & Chinese Dishes',
    titleBn: 'ফ্রাইড রাইস ও চাইনিজ ফ্যামিলি ডিশ',
    descriptionEn:
      'সম্পদ মিক্সড ফ্রাইড রাইস, চিকেন চিলি অনিয়ন, থাই চিকেন ফ্রাই ও রিচ চিকেন/মাটন মাসালা — ১, ২ ও ৪ জনের শেয়ারিং ডিশ।',
    categoryTag: 'চাইনিজ ফ্যামিলি ডিশ',
    image: '/src/assets/images/gallery_chinese_platter_1797095142829.jpg',
    featuredPrice: '৳১২০ — ৳৬৯০',
    linkedCategory: 'chinese-family',
  },
  {
    id: 'set-platters',
    titleEn: 'Single & Family Set Platters',
    titleBn: 'সিঙ্গেল ও রয়্যাল ফ্যামিলি ফিস্ট',
    descriptionEn:
      'স্টুডেন্টস সেট থেকে শুরু করে ৪ জনের রয়্যাল এবং গ্র্যান্ড ফ্যামিলি ফিস্ট কম্বো — সম্পূর্ণ পারিবারিক আয়োজন।',
    categoryTag: 'সেট মেনু',
    image: '/src/assets/images/menu_set_platter_combo_1797095805820.jpg',
    featuredPrice: '৳১৬৫ — ৳২,২৯০',
    linkedCategory: 'set-menu',
  },
  {
    id: 'biriyani-bangla',
    titleEn: 'Kacchi & Bangla Khabar',
    titleBn: 'বাশমতী কাচ্চি ও বাংলা খাবার',
    descriptionEn:
      'সুগন্ধি বাশমতী চালের কাচ্চি ও হায়দ্রাবাদী বিরিয়ানি, সাথে রুই মাছ ভাজি, রুই দোপেঁয়াজা, খাসির কারি ও বোরহানি।',
    categoryTag: 'বিরিয়ানি ও বাংলা',
    image: '/src/assets/images/gallery_biriyani_1797095143504.jpg',
    featuredPrice: '৳৫০ — ৳৩৩০',
    linkedCategory: 'biriyani-bangla',
  },
  {
    id: 'faluda-drinks',
    titleEn: 'Special Faluda & Shakes',
    titleBn: 'সম্পদ স্পেশাল ফালুদা ও লাচ্ছি',
    descriptionEn:
      'কাজু-পেস্তা-আইসক্রিম সমৃদ্ধ স্পেশাল ফালুদা, সুইট লাচ্ছি, ম্যাংগো মজিটো এবং হট/কোল্ড কফি।',
    categoryTag: 'ড্রিংকস ও ডেজার্ট',
    image: '/src/assets/images/gallery_faluda_drinks_1797095143719.jpg',
    featuredPrice: '৳৫০ — ৳১৮০',
    linkedCategory: 'drinks-desserts',
  },
  {
    id: 'thai-soup-noodles',
    titleEn: 'Thai Soup & Noodles',
    titleBn: 'থাই স্যুপ ও স্পেশাল নুডলস',
    descriptionEn:
      'ধোঁয়া ওঠা রিচ থাই স্যুপ, চিকেন কর্ন স্যুপ এবং এগ ভেজিটেবল বা সম্পদ স্পেশাল মিক্সড নুডলস।',
    categoryTag: 'স্যুপ ও নুডলস',
    image: '/src/assets/images/menu_thai_soup_noodles_1797095806634.jpg',
    featuredPrice: '৳১৫০ — ৳৬৯০',
    linkedCategory: 'pizza-pasta-fry',
  },
  {
    id: 'wings-fry',
    titleEn: 'Thai Chicken & Naga Wings',
    titleBn: 'থাই চিকেন ফ্রাই ও নাগা-বিবিকিউ উইংস',
    descriptionEn:
      'ক্রিসপি ও থাই চিকেন ফ্রাই, স্পাইসি নাগা ও বি.বি.কিউ উইংস (৪/৮ পিস), চিকেন ললিপপ এবং ফ্রেঞ্চ ফ্রাই।',
    categoryTag: 'চিকেন ফ্রাই ও উইংস',
    image: '/src/assets/images/menu_crispy_wings_fry_1797095805452.jpg',
    featuredPrice: '৳১৩০ — ৳৪৯০',
    linkedCategory: 'pizza-pasta-fry',
  },
];
