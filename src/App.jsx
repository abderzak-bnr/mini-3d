import React, { useState, useEffect, useMemo, useRef } from 'react';
import { CATEGORIES, MENU_ITEMS } from './data/menuData';
import Header from './components/Header';
import CategoryBar from './components/CategoryBar';
import ListView from './components/ListView';
import Preview3DModal from './components/Preview3DModal';
import BottomBar from './components/BottomBar';
import CartDrawer from './components/CartDrawer';
import Toast from './components/Toast';

export default function App() {
  const [activeCategoryId, setActiveCategoryId] = useState('burger');
  const [selectedModalDish, setSelectedModalDish] = useState(null);
  const [arLoadingDishId, setArLoadingDishId] = useState(null);
  const [directArDish, setDirectArDish] = useState(MENU_ITEMS[0]);
  const arLauncherRef = useRef(null);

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

  // Direct 1-Tap AR Camera Launch with Smart Desktop Fallback
  const handleTriggerAR = (dish) => {
    setArLoadingDishId(dish.id);
    setDirectArDish(dish);

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const viewer = arLauncherRef.current;

    if (isMobile && viewer) {
      setTimeout(() => {
        try {
          if (typeof viewer.activateAR === 'function') {
            viewer.activateAR();
          } else {
            setSelectedModalDish(dish);
          }
        } catch (e) {
          setSelectedModalDish(dish);
        } finally {
          setArLoadingDishId(null);
        }
      }, 300);
    } else {
      // Desktop / unsupported device: open 3D preview modal seamlessly
      setTimeout(() => {
        setSelectedModalDish(dish);
        setArLoadingDishId(null);
      }, 200);
    }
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
    <div className="h-full h-[100dvh] w-full max-w-md mx-auto flex flex-col overflow-hidden bg-brand-bg text-brand-text relative shadow-2xl">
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

      {/* Invisible direct AR model-viewer instance for 1-tap mobile AR launch */}
      <div className="hidden" aria-hidden="true">
        <model-viewer
          ref={arLauncherRef}
          src={directArDish?.glb || ''}
          scale={directArDish?.arScale || '1 1 1'}
          ar
          ar-modes="webxr scene-viewer quick-look"
          ar-scale="fixed"
        />
      </div>
    </div>
  );
}
