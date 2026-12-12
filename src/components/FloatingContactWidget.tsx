import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Headset, Phone, X } from 'lucide-react';

interface FloatingContactWidgetProps {
  liftForQuickBar?: boolean;
}

const WhatsAppOutlineIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M3 21l1.65-3.8A8.5 8.5 0 1 1 8.4 19.95L3 21z" />
    <path d="M9.2 8.9c.2-.4.45-.42.68-.42.18 0 .38.01.55.38.2.45.65 1.52.7 1.63.06.12.09.26.01.41-.08.15-.12.24-.24.38-.12.13-.25.3-.36.4-.12.11-.24.24-.1.48.14.24.62 1.03 1.34 1.67.92.82 1.7 1.08 1.94 1.2.24.12.38.1.52-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12.22.08 1.38.65 1.62.77.24.12.4.18.46.28.06.1.06.58-.14 1.14-.2.56-1.14 1.07-1.58 1.13-.42.06-.94.08-1.52-.1-.36-.12-.82-.28-1.4-.54-2.46-1.08-4.06-3.58-4.18-3.74-.12-.16-.98-1.3-.98-2.48 0-1.18.62-1.76.84-2z" />
  </svg>
);

const MessengerOutlineIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 3C6.8 3 2.6 6.85 2.6 11.6c0 2.68 1.34 5.07 3.44 6.64V21.2l3.14-1.72c.88.24 1.83.37 2.82.37 5.2 0 9.4-3.85 9.4-8.6C21.4 6.85 17.2 3 12 3z" />
    <path d="M7.6 13.7l3.15-3.35 2.1 2.05 3.45-2.05-3.15 3.35-2.1-2.05-3.45 2.05z" />
  </svg>
);

const CONTACT_ACTIONS = [
  {
    id: 'whatsapp',
    label: 'হোয়াটসঅ্যাপে যোগাযোগ করুন',
    shortLabel: 'হোয়াটসঅ্যাপ',
    href: 'https://wa.me/8801700000000',
    external: true,
    icon: WhatsAppOutlineIcon,
    iconColorClass: 'text-[#22C55E]',
    desktopPos: { x: 0, y: -90 },
    mobilePos: { x: 0, y: -76 },
    tooltipClass: 'right-14 top-1/2 -translate-y-1/2',
    delayIndex: 0,
  },
  {
    id: 'messenger',
    label: 'ফেসবুক মেসেঞ্জারে বার্তা দিন',
    shortLabel: 'মেসেঞ্জার',
    href: 'https://m.me/shampadchineserestaurant',
    external: true,
    icon: MessengerOutlineIcon,
    iconColorClass: 'text-[#0084FF]',
    desktopPos: { x: -64, y: -64 },
    mobilePos: { x: -54, y: -54 },
    tooltipClass: '-top-9 left-1/2 -translate-x-1/2',
    delayIndex: 1,
  },
  {
    id: 'phone',
    label: 'ফোন কল (01700-000000)',
    shortLabel: 'কল করুন',
    href: 'tel:01700000000',
    external: false,
    icon: Phone,
    iconColorClass: 'text-[#111827]',
    desktopPos: { x: -90, y: 0 },
    mobilePos: { x: -76, y: 0 },
    tooltipClass: '-top-9 left-1/2 -translate-x-1/2',
    delayIndex: 2,
  },
];

function getViewportFlags() {
  if (typeof window === 'undefined') {
    return { isMobile: false, isCompactScreen: false };
  }
  const w = window.innerWidth;
  return {
    isMobile: w < 640,
    isCompactScreen: w < 1024,
  };
}

export const FloatingContactWidget: React.FC<FloatingContactWidgetProps> = ({
  liftForQuickBar = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [viewport, setViewport] = useState(getViewportFlags);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sync = () => setViewport(getViewportFlags());
    sync();
    window.addEventListener('resize', sync, { passive: true });
    return () => window.removeEventListener('resize', sync);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (typeof document === 'undefined') return null;

  const { isMobile, isCompactScreen } = viewport;

  // On Phone (<640px), sit slightly lower in the visible thumb zone while staying above the Quick Order bar
  // On Tablet (640px-1023px), stay in the right-hand visible zone
  // On Laptop & Desktop (>=1024px), anchor cleanly at bottom-right
  const positionStyle: React.CSSProperties = isMobile
    ? {
        position: 'fixed',
        right: '14px',
        top: liftForQuickBar ? 'clamp(390px, 64vh, 535px)' : 'clamp(430px, 72vh, 600px)',
        zIndex: 55,
      }
    : isCompactScreen
      ? {
          position: 'fixed',
          right: '20px',
          top: liftForQuickBar ? 'clamp(330px, 53vh, 470px)' : 'clamp(350px, 59vh, 515px)',
          zIndex: 55,
        }
      : {
          position: 'fixed',
          right: '20px',
          bottom: '4px',
          zIndex: 55,
        };

  return createPortal(
    <div ref={containerRef} style={positionStyle} className="touch-manipulation">
      <div className="relative w-12 h-12 sm:w-[52px] sm:h-[52px]">
        {/* 3 White Circular Brand Icons fanning in a 90° radial arc from center to top & left */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="radial-contact-menu"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 1, transition: { duration: 0.3 } }}
              role="menu"
              aria-label="যোগাযোগ মাধ্যম"
              className="absolute inset-0 pointer-events-none"
            >
              {CONTACT_ACTIONS.map((action) => {
                const Icon = action.icon;
                const pos = isMobile ? action.mobilePos : action.desktopPos;

                return (
                  <motion.a
                    key={action.id}
                    href={action.href}
                    target={action.external ? '_blank' : undefined}
                    rel={action.external ? 'noopener noreferrer' : undefined}
                    aria-label={action.label}
                    title={action.shortLabel}
                    role="menuitem"
                    onClick={() => setIsOpen(false)}
                    initial={{
                      opacity: 0,
                      scale: 0.3,
                      x: 0,
                      y: 0,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: pos.x,
                      y: pos.y,
                      transition: {
                        type: 'spring',
                        stiffness: 380,
                        damping: 24,
                        mass: 0.85,
                        delay: action.delayIndex * 0.04,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.3,
                      x: 0,
                      y: 0,
                      transition: {
                        duration: 0.22,
                        ease: [0.4, 0, 0.2, 1],
                        delay: (2 - action.delayIndex) * 0.025,
                      },
                    }}
                    whileHover={{ scale: 1.09 }}
                    whileTap={{ scale: 0.94 }}
                    className={`pointer-events-auto group absolute top-1/2 left-1/2 -ml-[22px] -mt-[22px] sm:-ml-6 sm:-mt-6 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-gray-50 border border-black/5 shadow-[0_10px_28px_rgba(0,0,0,0.38)] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${action.iconColorClass}`}
                  >
                    <Icon className="w-5 h-5 sm:w-[22px] sm:h-[22px] shrink-0" />
                    <span
                      className={`hidden lg:block pointer-events-none absolute ${action.tooltipClass} px-2.5 py-1 rounded-md bg-[#1C1C22]/95 border border-[#2C2C35] text-[11px] font-semibold text-white shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150`}
                    >
                      {action.shortLabel}
                    </span>
                  </motion.a>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Compact Red Trigger Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'যোগাযোগ মেনু বন্ধ করুন' : 'সরাসরি যোগাযোগ করুন (ফোন, হোয়াটসঅ্যাপ, মেসেঞ্জার)'}
          title={isOpen ? 'বন্ধ করুন' : 'যোগাযোগ করুন'}
          className="relative z-10 w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full bg-[#E11D48] hover:bg-[#BE123C] text-white shadow-[0_12px_30px_rgba(225,29,72,0.45)] flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
        >
          <span
            aria-hidden="true"
            className={`flex items-center justify-center transition-transform duration-200 ${
              isOpen ? 'rotate-90' : 'rotate-0'
            }`}
          >
            {isOpen ? (
              <X size={22} strokeWidth={2.3} color="#ffffff" className="block shrink-0" />
            ) : (
              <Headset size={22} strokeWidth={2.2} color="#ffffff" className="block shrink-0" />
            )}
          </span>
        </button>
      </div>
    </div>,
    document.body
  );
};
