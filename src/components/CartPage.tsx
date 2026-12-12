import React, { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'react-toastify';
import {
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Truck,
  Store,
  Utensils,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { CartItem, OrderRecord, OrderType, PaymentMethod } from '../types/menu';
import { formatBDTPlain, toBanglaNumber } from '../utils/format';

interface CartPageProps {
  items: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
  onBackToMenu: () => void;
  onOrderConfirmed: (order: OrderRecord) => void;
}

const DELIVERY_FEE = 50;

export const CartPage: React.FC<CartPageProps> = ({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBackToMenu,
  onOrderConfirmed,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('home-delivery');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [transactionId, setTransactionId] = useState('');
  const [formError, setFormError] = useState('');
  const [copiedNumber, setCopiedNumber] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryCharge = items.length > 0 && orderType === 'home-delivery' ? DELIVERY_FEE : 0;
  const grandTotal = subtotal + deliveryCharge;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCopyPaymentNumber = async () => {
    try {
      await navigator.clipboard.writeText('01700000000');
    } catch {
      // ignore clipboard fallback
    }
    setCopiedNumber(true);
    toast.info('ডেমো পেমেন্ট নম্বর 01700-000000 কপি করা হয়েছে');
    window.setTimeout(() => setCopiedNumber(false), 1800);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (items.length === 0) {
      const msg = 'অনুগ্রহ করে প্রথমে মেনু থেকে খাবার কার্টে যোগ করুন।';
      setFormError(msg);
      toast.error(msg);
      return;
    }

    if (!customerName.trim()) {
      const msg = 'অনুগ্রহ করে আপনার নাম লিখুন।';
      setFormError(msg);
      toast.error(msg);
      return;
    }

    if (!phone.trim() || phone.trim().length < 6) {
      const msg = 'অনুগ্রহ করে সঠিক মোবাইল নম্বর লিখুন।';
      setFormError(msg);
      toast.error(msg);
      return;
    }

    if (orderType === 'home-delivery' && !address.trim()) {
      const msg = 'হোম ডেলিভারির জন্য সম্পূর্ণ ঠিকানা লিখুন।';
      setFormError(msg);
      toast.error(msg);
      return;
    }

    const orderNumber = `SCR-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: OrderRecord = {
      orderNumber,
      customerName: customerName.trim(),
      phone: phone.trim(),
      orderType,
      address:
        address.trim() ||
        (orderType === 'dine-in' ? 'রেস্তোরাঁয় বসে খাওয়া (ডাইন-ইন)' : 'রেস্তোরাঁ থেকে সংগ্রহ (টেকওয়ে)'),
      paymentMethod,
      transactionId: paymentMethod !== 'cod' ? transactionId.trim() || undefined : undefined,
      items: [...items],
      subtotal,
      deliveryCharge,
      grandTotal,
      createdAt: new Date().toLocaleString('bn-BD'),
    };

    onOrderConfirmed(newOrder);
  };

  return (
    <main className="min-h-screen pt-20 sm:pt-24 pb-24 sm:pb-20 bg-[#0F0F12] overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Back Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#2C2C35]">
          <div>
            <button
              type="button"
              onClick={onBackToMenu}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#FACC15] hover:underline cursor-pointer mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>মেনুতে ফিরে যান</span>
            </button>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
              আপনার অর্ডার ও চেকআউট
            </h1>
            <p className="text-sm text-[#9CA3AF] mt-1">
              মোট {toBanglaNumber(totalQuantity)}টি আইটেম নির্বাচিত · অর্ডার কনফার্ম করতে নিচের ফর্মটি পূরণ করুন।
            </p>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onClearCart();
                toast.info('কার্টের সব আইটেম মুছে ফেলা হয়েছে');
              }}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1C1C22] border border-[#2C2C35] hover:border-[#EF4444]/60 text-xs sm:text-sm text-[#E5E7EB] hover:text-[#EF4444] transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>সব মুছে ফেলুন</span>
            </button>
          )}
        </div>

        {/* Empty Cart State */}
        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#1C1C22] border border-[#2C2C35] rounded-2xl p-12 text-center max-w-2xl mx-auto"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#141418] border border-[#2C2C35] text-[#FACC15] inline-flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">আপনার কার্ট এখন খালি</h2>
            <p className="mt-2 text-sm text-[#9CA3AF] max-w-md mx-auto leading-relaxed">
              আমাদের ৯৭+ ফাস্ট ফুড, পিজ্জা, চাইনিজ ফ্যামিলি ডিশ, বিরিয়ানি ও ড্রিংকস মেনু থেকে আপনার পছন্দের খাবার কার্টে যোগ করুন।
            </p>
            <button
              type="button"
              onClick={onBackToMenu}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FACC15] hover:bg-[#FBBF24] text-[#0F0F12] text-sm font-bold cursor-pointer"
            >
              <Utensils className="w-4 h-4" />
              <span>মেনু ব্রাউজ করুন</span>
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Itemized Cart List with Dish Photo */}
            <div className="lg:col-span-7 space-y-4">
              {items.map((item) => (
                <motion.div
                  key={item.cartId}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-[#1C1C22] border border-[#2C2C35] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-lg object-cover bg-[#0F0F12] border border-[#2C2C35] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3AF] mb-1">
                        <span>{item.categoryName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.subcategory}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-base sm:text-lg font-semibold text-white">
                          {item.name}
                        </h3>
                        <span className="px-2 py-0.5 rounded bg-[#141418] border border-[#2C2C35] text-xs font-medium text-[#FACC15]">
                          {item.variantLabel}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-[#9CA3AF] mt-1 tabular-nums">
                        একক মূল্য: ৳{formatBDTPlain(item.price)}
                      </p>
                    </div>
                  </div>

                  {/* Quantity Controls + Subtotal + Remove */}
                  <div className="flex items-center justify-between sm:justify-end gap-2.5 sm:gap-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#2C2C35]">
                    <div className="inline-flex items-center rounded-lg bg-[#141418] border border-[#2C2C35]">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartId, -1)}
                        aria-label={`${item.name} পরিমাণ কমান`}
                        className="w-8 h-8 sm:w-9 sm:h-9 inline-flex items-center justify-center text-[#E5E7EB] hover:text-[#FACC15] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 sm:w-9 text-center text-sm font-bold text-white tabular-nums">
                        {toBanglaNumber(item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartId, 1)}
                        aria-label={`${item.name} পরিমাণ বাড়ান`}
                        className="w-8 h-8 sm:w-9 sm:h-9 inline-flex items-center justify-center text-[#E5E7EB] hover:text-[#FACC15] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-[4.5rem] sm:min-w-[5.5rem]">
                      <span className="text-xs text-[#9CA3AF] block">মোট</span>
                      <span className="text-sm sm:text-base font-bold text-[#FACC15] tabular-nums">
                        ৳{formatBDTPlain(item.price * item.quantity)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.cartId)}
                      aria-label={`${item.name} মুছে ফেলুন`}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#141418] border border-[#2C2C35] hover:border-[#EF4444]/60 text-[#9CA3AF] hover:text-[#EF4444] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right: Summary & Checkout Form */}
            <div className="lg:col-span-5 bg-[#1C1C22] border border-[#2C2C35] rounded-2xl p-4 sm:p-7 space-y-6 lg:sticky lg:top-24">
              {/* Totals Breakdown */}
              <div className="space-y-3 pb-5 border-b border-[#2C2C35]">
                <h2 className="font-display text-xl font-bold text-white mb-3">বিলের বিবরণ</h2>

                <div className="flex items-center justify-between text-sm text-[#E5E7EB]">
                  <span>সাবটোটাল ({toBanglaNumber(totalQuantity)}টি আইটেম)</span>
                  <span className="font-semibold tabular-nums">৳{formatBDTPlain(subtotal)}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-[#E5E7EB]">
                  <span>
                    ডেলিভারি চার্জ{' '}
                    <span className="text-xs text-[#9CA3AF]">
                      ({orderType === 'home-delivery' ? 'হোম ডেলিভারি' : 'ফ্রি'})
                    </span>
                  </span>
                  <span className="font-semibold tabular-nums">৳{formatBDTPlain(deliveryCharge)}</span>
                </div>

                <div className="pt-3 border-t border-[#2C2C35] flex items-center justify-between">
                  <span className="text-base font-bold text-white">সর্বমোট</span>
                  <span className="text-2xl font-bold text-[#FACC15] tabular-nums">
                    ৳{formatBDTPlain(grandTotal)}
                  </span>
                </div>
              </div>

              {/* Checkout Form */}
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <h3 className="font-display text-lg font-bold text-white">গ্রাহকের তথ্য ও অর্ডার</h3>

                {/* Order Type Selector */}
                <div>
                  <span className="block text-xs font-medium text-[#E5E7EB] mb-2">
                    অর্ডারের ধরন নির্বাচন করুন
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'home-delivery' as OrderType, label: 'হোম ডেলিভারি', icon: Truck },
                      { id: 'takeaway' as OrderType, label: 'টেকওয়ে', icon: Store },
                      { id: 'dine-in' as OrderType, label: 'ডাইন-ইন', icon: Utensils },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      const active = orderType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setOrderType(opt.id)}
                          className={`flex flex-col items-center justify-center gap-1 py-2.5 px-1.5 sm:px-2 rounded-lg border text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#FACC15] text-[#0F0F12] border-[#FACC15]'
                              : 'bg-[#141418] text-[#E5E7EB] border-[#2C2C35] hover:border-[#FACC15]/50'
                          }`}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="truncate max-w-full">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="checkout-name" className="block text-xs font-medium text-[#E5E7EB] mb-1.5">
                      গ্রাহকের নাম *
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="আপনার পূর্ণ নাম"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm text-white placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FACC15]"
                    />
                  </div>

                  <div>
                    <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#E5E7EB] mb-1.5">
                      মোবাইল নম্বর *
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01700-000000"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm text-white placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FACC15] tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-xs font-medium text-[#E5E7EB] mb-1.5">
                    {orderType === 'home-delivery'
                      ? 'ডেলিভারি ঠিকানা *'
                      : 'বিশেষ নোট / টেবিল বা পিকআপ সময় (ঐচ্ছিক)'}
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    required={orderType === 'home-delivery'}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={
                      orderType === 'home-delivery'
                        ? 'বাসা নং, রোড, এলাকা লিখুন...'
                        : 'যেমন: সন্ধ্যা ৭টায় নেওয়া হবে বা টেবিল নং...'
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#141418] border border-[#2C2C35] text-sm text-white placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FACC15]"
                  />
                </div>

                {/* Payment Method */}
                <div>
                  <span className="block text-xs font-medium text-[#E5E7EB] mb-2">
                    পেমেন্ট মাধ্যম
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'cod' as PaymentMethod, label: 'ক্যাশ অন ডেলিভারি' },
                      { id: 'bkash' as PaymentMethod, label: 'বিকাশ (bKash)' },
                      { id: 'nagad' as PaymentMethod, label: 'নগদ (Nagad)' },
                      { id: 'rocket' as PaymentMethod, label: 'রকেট (Rocket)' },
                    ].map((pm) => {
                      const active = paymentMethod === pm.id;
                      return (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setPaymentMethod(pm.id)}
                          className={`py-2 px-3 rounded-lg border text-xs font-semibold text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#DC2626] text-white border-[#EF4444]'
                              : 'bg-[#141418] text-[#E5E7EB] border-[#2C2C35] hover:border-[#FACC15]/50'
                          }`}
                        >
                          {pm.label}
                        </button>
                      );
                    })}
                  </div>

                  {paymentMethod !== 'cod' && (
                    <div className="mt-3 p-3.5 rounded-xl bg-[#141418] border border-[#DC2626]/50 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs text-[#E5E7EB]">
                          সেন্ড মানি করুন:{' '}
                          <strong className="text-[#FACC15] tabular-nums">01700-000000</strong> (ডেমো)
                        </p>
                        <button
                          type="button"
                          onClick={handleCopyPaymentNumber}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#1C1C22] border border-[#2C2C35] text-[11px] text-[#FACC15] cursor-pointer"
                        >
                          {copiedNumber ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>কপি হয়েছে</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>কপি</span>
                            </>
                          )}
                        </button>
                      </div>
                      <input
                        type="text"
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value)}
                        placeholder="TrxID / শেষ ৪ ডিজিট (ঐচ্ছিক)"
                        className="w-full px-3 py-2 rounded-lg bg-[#1C1C22] border border-[#2C2C35] text-xs text-white placeholder:text-[#9CA3AF]/60 focus:outline-none focus:border-[#FACC15]"
                      />
                    </div>
                  )}
                </div>

                {formError && (
                  <p className="text-xs font-medium text-[#EF4444] bg-[#DC2626]/10 border border-[#DC2626]/40 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#FACC15] hover:bg-[#FBBF24] text-[#0F0F12] font-bold text-sm sm:text-base transition-transform active:scale-[0.99] cursor-pointer"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>অর্ডার কনফার্ম করুন — ৳{formatBDTPlain(grandTotal)}</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
