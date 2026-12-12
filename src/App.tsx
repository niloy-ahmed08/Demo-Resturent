import { useState, useEffect, useRef, useMemo } from 'react';
import { MotionConfig } from 'motion/react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { CartPage } from './components/CartPage';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { FloatingContactWidget } from './components/FloatingContactWidget';
import { MENU_CATEGORIES } from './data/menuData';
import { CartItem, CategoryId, MenuItem, MenuVariant, OrderRecord } from './types/menu';
import { formatBDTPlain, toBanglaNumber } from './utils/format';

const CART_STORAGE_KEY = 'shampad_restaurant_cart_v3';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartView, setIsCartView] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartBounceKey, setCartBounceKey] = useState(0);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const categoryNameMap = useMemo(() => {
    const map = new Map<string, string>();
    MENU_CATEGORIES.forEach((cat) => map.set(cat.id, cat.nameBn));
    return map;
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (isCartView) return;
    const sectionIds = ['home', 'about', 'menu', 'gallery', 'reviews', 'contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isCartView]);

  const scrollToSection = (sectionId: string) => {
    if (isCartView) {
      setIsCartView(false);
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(sectionId);
  };

  const handleQuickSearch = () => {
    scrollToSection('menu');
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 350);
  };

  const handleSelectCategoryAndScroll = (category: Exclude<CategoryId, 'all'>) => {
    setActiveCategory(category);
    scrollToSection('menu');
  };

  const addItemToCartState = (item: MenuItem, variant?: MenuVariant, quantity: number = 1) => {
    const safeQty = Math.max(1, quantity);
    const variantLabel = variant ? variant.label : 'স্ট্যান্ডার্ড';
    const unitPrice = variant ? variant.price : item.price ?? 0;
    const cartId = variant ? `${item.id}-${variant.label}` : `${item.id}-default`;

    setCart((prev) => {
      const existingIdx = prev.findIndex((c) => c.cartId === cartId);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + safeQty,
        };
        return updated;
      }
      return [
        ...prev,
        {
          cartId,
          itemId: item.id,
          name: item.name,
          nameEn: item.nameEn,
          categoryName: categoryNameMap.get(item.categoryId) ?? '',
          subcategory: item.subcategory,
          variantLabel,
          price: unitPrice,
          quantity: safeQty,
          image: item.image,
        },
      ];
    });

    setCartBounceKey((k) => k + 1);
    return { safeQty, variantLabel, unitPrice };
  };

  const handleAddToCart = (item: MenuItem, variant?: MenuVariant, quantity: number = 1) => {
    const { safeQty, variantLabel, unitPrice } = addItemToCartState(item, variant, quantity);

    toast.success(
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold text-white truncate">
            {item.name} ({variantLabel})
          </p>
          <p className="text-[11px] text-[#9CA3AF] tabular-nums mt-0.5">
            ৳{formatBDTPlain(unitPrice * safeQty)} ·{' '}
            {safeQty > 1
              ? `${toBanglaNumber(safeQty)}টি কার্টে যোগ হয়েছে`
              : 'কার্টে যোগ হয়েছে'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setIsCartView(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-2.5 py-1 rounded bg-[#FACC15] text-[#0F0F12] text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer"
        >
          অর্ডার করুন
        </button>
      </div>
    );
  };

  const handleDirectOrder = (item: MenuItem, variant?: MenuVariant, quantity: number = 1) => {
    const { variantLabel } = addItemToCartState(item, variant, quantity);

    toast.info(
      <div>
        <p className="text-xs font-bold text-white">
          {item.name} ({variantLabel}) যোগ হয়েছে
        </p>
        <p className="text-[11px] text-[#E5E7EB] mt-0.5">
          এখন নিচের ফর্মে আপনার নাম, মোবাইল ও ঠিকানা দিয়ে অর্ডার কনফার্ম করুন।
        </p>
      </div>,
      { autoClose: 3500 }
    );

    setIsCartView(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    const target = cart.find((item) => item.cartId === cartId);
    if (target && target.quantity + delta <= 0) {
      toast.warn(`${target.name} (${target.variantLabel}) কার্ট থেকে মুছে ফেলা হয়েছে`);
    }

    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartId: string) => {
    const target = cart.find((item) => item.cartId === cartId);
    if (target) {
      toast.warn(`${target.name} (${target.variantLabel}) কার্ট থেকে মুছে ফেলা হয়েছে`);
    }
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleOrderConfirmed = (order: OrderRecord) => {
    setConfirmedOrder(order);
    setCart([]);
    toast.success(
      <div>
        <p className="text-xs font-bold text-white">
          অর্ডার কনফার্ম হয়েছে! ({order.orderNumber})
        </p>
        <p className="text-[11px] text-[#E5E7EB] tabular-nums mt-0.5">
          {order.customerName} · সর্বমোট ৳{formatBDTPlain(order.grandTotal)} · শীঘ্রই খাবার প্রস্তুত হচ্ছে।
        </p>
      </div>,
      { autoClose: 4500 }
    );
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0F0F12] text-[#E5E7EB]">
        <Navbar
          activeSection={activeSection}
          cartCount={totalCartItems}
          cartBounceKey={cartBounceKey}
          isCartView={isCartView}
          onNavigate={scrollToSection}
          onOpenCart={() => {
            setIsCartView(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onQuickSearch={handleQuickSearch}
        />

        {isCartView ? (
          <CartPage
            items={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onBackToMenu={() => scrollToSection('menu')}
            onOrderConfirmed={handleOrderConfirmed}
          />
        ) : (
          <main className="overflow-x-clip">
            <Hero
              onExploreMenu={() => scrollToSection('menu')}
              onOrderNow={() => {
                if (totalCartItems > 0) {
                  setIsCartView(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  setActiveCategory('set-menu');
                  scrollToSection('menu');
                }
              }}
            />
            <About />
            <MenuSection
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              searchInputRef={searchInputRef}
              onAddToCart={handleAddToCart}
              onDirectOrder={handleDirectOrder}
            />
            <GallerySection onSelectCategoryAndScroll={handleSelectCategoryAndScroll} />
            <ReviewsSection />
            <ContactSection />
          </main>
        )}

        {/* Sticky Quick Order Bar when Cart has Items (Helps Direct Ordering) */}
        {!isCartView && totalCartItems > 0 && (
          <div className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:bottom-4 sm:left-4 z-30">
            <button
              type="button"
              onClick={() => {
                setIsCartView(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-3.5 px-4 py-3 rounded-xl bg-[#FACC15] hover:bg-[#FBBF24] text-[#0F0F12] shadow-2xl shadow-black/75 border border-black/15 transition-transform active:scale-[0.98] cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-8 h-8 rounded-lg bg-[#0F0F12] text-[#FACC15] inline-flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-4 h-4" />
                </span>
                <div className="text-left min-w-0">
                  <p className="text-xs font-bold leading-tight tabular-nums truncate">
                    {toBanglaNumber(totalCartItems)}টি খাবার · ৳{formatBDTPlain(cartSubtotal)}
                  </p>
                  <p className="text-[11px] font-semibold opacity-85 truncate">
                    অর্ডার সম্পন্ন করতে ক্লিক করুন
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        )}

        {/* Floating Red Contact Speed-Dial (Phone, WhatsApp, Messenger) */}
        <FloatingContactWidget liftForQuickBar={!isCartView && totalCartItems > 0} />

        {/* Order Confirmation Modal */}
        <OrderConfirmationModal
          order={confirmedOrder}
          onClose={() => {
            setConfirmedOrder(null);
            setIsCartView(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        {/* React Toastify Notification Container */}
        <ToastContainer
          position="top-right"
          autoClose={2800}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnFocusLoss={false}
          pauseOnHover
          theme="dark"
        />
      </div>
    </MotionConfig>
  );
}
