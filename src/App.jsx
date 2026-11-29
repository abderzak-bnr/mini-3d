import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { CATEGORIES, MENU_ITEMS } from './data/menuData';
import Header from './components/Header';
import CategoryBar from './components/CategoryBar';
import ListView from './components/ListView';
import Preview3DModal from './components/Preview3DModal';
import BottomBar from './components/BottomBar';
import CartDrawer from './components/CartDrawer';
import Toast from './components/Toast';
import HiddenARLauncher from './components/HiddenARLauncher';

export default function App() {
  const [activeCategoryId, setActiveCategoryId] = useState('burger');
  const [selectedModalDish, setSelectedModalDish] = useState(null);
  const [arLoadingDishId, setArLoadingDishId] = useState(null);
  const [directArDish, setDirectArDish] = useState(null);
  const arTimeoutRef = useRef(null);

  // Cart state (persisted in localStorage)
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('royal_menu_cart_v3');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Persist cart
  useEffect(() => {
    try {
      localStorage.setItem('royal_menu_cart_v3', JSON.stringify(cart));
    } catch (e) {
      console.warn("Storage warning:", e);
    }
  }, [cart]);

  // Filter items for active category
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => item.categoryId === activeCategoryId);
  }, [activeCategoryId]);

  // Cart calculations
  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  }, [cart]);

  // Reset viewport scroll and update CSS --app-height
  const handleResetViewport = useCallback(() => {
    window.scrollTo(0, 0);
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
    const vh = window.innerHeight;
    document.documentElement.style.setProperty('--app-height', `${vh}px`);
  }, []);

  // AR session cleanup (unmounts temporary model-viewer and clears loading)
  const handleARCleanup = useCallback(() => {
    if (arTimeoutRef.current) {
      clearTimeout(arTimeoutRef.current);
      arTimeoutRef.current = null;
    }
    setArLoadingDishId(null);
    setDirectArDish(null);
    handleResetViewport();
  }, [handleResetViewport]);

  // iOS Viewport & AR Return recovery listeners
  useEffect(() => {
    handleResetViewport();

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        // Exiting AR Quick Look / returning to Safari
        handleARCleanup();
        handleResetViewport();
        requestAnimationFrame(handleResetViewport);
        setTimeout(handleResetViewport, 100);
        setTimeout(handleResetViewport, 300);
      }
    };

    window.addEventListener('resize', handleResetViewport);
    window.addEventListener('orientationchange', handleResetViewport);
    window.addEventListener('pageshow', handleResetViewport);
    window.addEventListener('focus', handleResetViewport);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.removeEventListener('resize', handleResetViewport);
      window.removeEventListener('orientationchange', handleResetViewport);
      window.removeEventListener('pageshow', handleResetViewport);
      window.removeEventListener('focus', handleResetViewport);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [handleResetViewport, handleARCleanup]);

  // Direct 1-Tap AR Camera Launch with Instant Loading Feedback & Smart Fallback
  const handleTriggerAR = (dish) => {
    // 1. Immediately show loading state on the button
    setArLoadingDishId(dish.id);

    // 2. Immediately show non-blocking floating toast
    setToastMessage('جاري تجهيز العرض ثلاثي الأبعاد...');

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (!isMobile) {
      // Desktop / unsupported device: open 3D preview modal seamlessly
      setTimeout(() => {
        setArLoadingDishId(null);
        setSelectedModalDish(dish);
      }, 150);
      return;
    }

    // 3. Mobile AR activation with 12s safe fallback timeout
    if (arTimeoutRef.current) {
      clearTimeout(arTimeoutRef.current);
    }

    arTimeoutRef.current = setTimeout(() => {
      const fallbackDish = dish;
      handleARCleanup();
      setToastMessage('تعذر فتح الواقع المعزز، يمكنك تجربة المعاينة 3D.');
      setSelectedModalDish(fallbackDish);
    }, 12000);

    // Mount on-demand temporary hidden AR element
    setDirectArDish(dish);
  };

  // Quick 1-tap add to cart
  const handleQuickAddToCart = (dish, customSize = null) => {
    const size = customSize || dish.sizes[0];
    const unitPrice = dish.price + (size.priceOffset || 0);

    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.id === dish.id && i.size.id === size.id
      );
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += 1;
        return next;
      }
      return [
        ...prev,
        {
          id: dish.id,
          name: dish.name,
          poster: dish.poster,
          size,
          unitPrice,
          quantity: 1
        }
      ];
    });

    setToastMessage(`تمت إضافة "${dish.name}" إلى السلة.`);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };

  // Cart quantity updates
  const handleUpdateQuantity = (itemId, sizeId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId, sizeId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === itemId && item.size.id === sizeId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const handleRemoveItem = (itemId, sizeId) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === itemId && item.size.id === sizeId))
    );
    setToastMessage('تم حذف الطبق من السلة.');
  };

  const handleClearCart = () => {
    setCart([]);
    setToastMessage('تم تفريغ السلة.');
  };

  return (
    <div 
      className="fixed inset-0 w-full max-w-md mx-auto flex flex-col overflow-hidden bg-brand-bg text-brand-text select-none shadow-2xl"
      style={{ height: 'var(--app-height, 100%)' }}
    >
      {/* Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />

      {/* Clean Red & White Header (NO 3D/List toggle) */}
      <Header />

      {/* Horizontal Category Strip (برغر | بيتزا | تاكو | مشروبات) */}
      <CategoryBar
        categories={CATEGORIES}
        activeCategoryId={activeCategoryId}
        onSelectCategory={setActiveCategoryId}
      />

      {/* Middle Scrollable Fast Menu Area */}
      <main className="flex-1 overflow-y-auto overscroll-y-contain relative">
        <ListView
          items={filteredItems}
          currency="دج"
          onTriggerAR={handleTriggerAR}
          onQuickAddToCart={handleQuickAddToCart}
          arLoadingDishId={arLoadingDishId}
        />
      </main>

      {/* Fixed Bottom Cart Bar (Appears when cart has items) */}
      <BottomBar
        cartCount={cartCount}
        cartTotal={cartTotal}
        currency="دج"
        onOpenCart={() => setIsCartOpen(true)}
        justAdded={justAdded}
      />

      {/* Slide-Up Bottom Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        total={cartTotal}
        currency="دج"
      />

      {/* 3D Preview Modal (Fallback for Desktop / Detail Inspection) */}
      {selectedModalDish && (
        <Preview3DModal
          dish={selectedModalDish}
          onClose={() => setSelectedModalDish(null)}
          onAddToCart={handleQuickAddToCart}
          onShowToast={(msg) => setToastMessage(msg)}
          currency="دج"
        />
      )}

      {/* On-demand temporary hidden AR launcher (Unmounted once AR launches/exits) */}
      {directArDish && (
        <HiddenARLauncher
          dish={directArDish}
          onSessionStarted={() => {
            if (arTimeoutRef.current) {
              clearTimeout(arTimeoutRef.current);
              arTimeoutRef.current = null;
            }
            setArLoadingDishId(null);
          }}
          onError={(msg) => {
            const fallbackDish = directArDish;
            handleARCleanup();
            setToastMessage(msg || 'تعذر تشغيل الواقع المعزز، تم فتح المعاينة 3D.');
            setSelectedModalDish(fallbackDish);
          }}
          onExit={() => {
            handleARCleanup();
          }}
        />
      )}
    </div>
  );
}
