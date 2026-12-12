import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, X, PhoneCall } from 'lucide-react';
import { OrderRecord } from '../types/menu';
import { formatBDTPlain, toBanglaNumber } from '../utils/format';

interface OrderConfirmationModalProps {
  order: OrderRecord | null;
  onClose: () => void;
}

const ORDER_TYPE_LABEL: Record<OrderRecord['orderType'], string> = {
  'home-delivery': 'হোম ডেলিভারি',
  takeaway: 'টেকওয়ে',
  'dine-in': 'ডাইন-ইন',
};

const PAYMENT_LABEL: Record<OrderRecord['paymentMethod'], string> = {
  cod: 'ক্যাশ অন ডেলিভারি',
  bkash: 'বিকাশ (01700-000000 ডেমো)',
  nagad: 'নগদ (01700-000000 ডেমো)',
  rocket: 'রকেট (01700-000000 ডেমো)',
};

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({ order, onClose }) => {
  return (
    <AnimatePresence>
      {order && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-confirm-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#1C1C22] border border-[#2C2C35] rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-4 sm:p-6 pb-4 sm:pb-5 border-b border-[#2C2C35] flex items-start justify-between gap-3 sm:gap-4 bg-[#141418]">
              <div className="flex items-start gap-3 sm:gap-3.5">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#FACC15]">
                    অর্ডার নম্বর: <span className="tabular-nums">{order.orderNumber}</span>
                  </p>
                  <h2 id="order-confirm-title" className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                    আপনার অর্ডার সফলভাবে গৃহীত হয়েছে!
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="বন্ধ করুন"
                className="w-8 h-8 rounded-lg bg-[#1C1C22] border border-[#2C2C35] text-[#9CA3AF] hover:text-white inline-flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-[#141418] border border-[#2C2C35] rounded-xl p-4">
                <div>
                  <span className="text-xs text-[#9CA3AF] block">গ্রাহক</span>
                  <span className="font-semibold text-white">{order.customerName}</span>
                </div>
                <div>
                  <span className="text-xs text-[#9CA3AF] block">মোবাইল</span>
                  <span className="font-semibold text-white tabular-nums">{order.phone}</span>
                </div>
                <div>
                  <span className="text-xs text-[#9CA3AF] block">অর্ডারের ধরন</span>
                  <span className="font-semibold text-[#FACC15]">{ORDER_TYPE_LABEL[order.orderType]}</span>
                </div>
                <div>
                  <span className="text-xs text-[#9CA3AF] block">পেমেন্ট</span>
                  <span className="font-semibold text-white">{PAYMENT_LABEL[order.paymentMethod]}</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-xs text-[#9CA3AF] block">ঠিকানা / নোট</span>
                  <span className="text-[#E5E7EB]">{order.address}</span>
                </div>
                {order.transactionId && (
                  <div className="sm:col-span-2">
                    <span className="text-xs text-[#9CA3AF] block">ট্রানজেকশন আইডি</span>
                    <span className="font-semibold text-[#FACC15] tabular-nums">{order.transactionId}</span>
                  </div>
                )}
              </div>

              {/* Itemized Receipt */}
              <div>
                <h3 className="text-xs font-semibold tracking-wide text-[#9CA3AF] mb-2.5">
                  অর্ডারকৃত আইটেম ({toBanglaNumber(order.items.length)})
                </h3>
                <div className="divide-y divide-[#2C2C35] border border-[#2C2C35] rounded-xl bg-[#141418]">
                  {order.items.map((item) => (
                    <div
                      key={item.cartId}
                      className="px-4 py-3 flex items-center justify-between gap-3 text-sm"
                    >
                      <div>
                        <span className="font-medium text-white">{item.name}</span>
                        <span className="text-xs text-[#9CA3AF] ml-2">
                          ({item.variantLabel} × {toBanglaNumber(item.quantity)})
                        </span>
                      </div>
                      <span className="font-semibold text-[#FACC15] tabular-nums shrink-0">
                        ৳{formatBDTPlain(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totals */}
              <div className="space-y-1.5 text-sm pt-2">
                <div className="flex justify-between text-[#9CA3AF]">
                  <span>সাবটোটাল</span>
                  <span className="tabular-nums">৳{formatBDTPlain(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#9CA3AF]">
                  <span>ডেলিভারি চার্জ</span>
                  <span className="tabular-nums">৳{formatBDTPlain(order.deliveryCharge)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-white pt-2 border-t border-[#2C2C35]">
                  <span>সর্বমোট</span>
                  <span className="text-[#FACC15] tabular-nums">৳{formatBDTPlain(order.grandTotal)}</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-5 bg-[#141418] border-t border-[#2C2C35] flex flex-col sm:flex-row items-center justify-between gap-3">
              <a
                href="tel:01700000000"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5E7EB] hover:text-[#FACC15]"
              >
                <PhoneCall className="w-4 h-4 text-[#EF4444]" />
                <span>যেকোনো প্রয়োজনে কল করুন: 01700-000000 (ডেমো)</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#FBBF24] text-[#0F0F12] text-sm font-bold cursor-pointer"
              >
                ঠিক আছে, মেনুতে ফিরুন
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
