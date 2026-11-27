import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import CategoryBar from './components/CategoryBar';
import ModelStage from './components/ModelStage';
import DetailsCard from './components/DetailsCard';
import ListView from './components/ListView';
import BottomBar from './components/BottomBar';
import CartDrawer from './components/CartDrawer';
import Toast from './components/Toast';

/**
 * =========================================================================
 * 🌟 قائمة الطعام ثلاثية الأبعاد | 3D Luxury Restaurant Menu Dataset
 * =========================================================================
 * - arScale: مقياس الحجم الحقيقي في الواقع المعزز (متر).
 *   يضمن ظهور الأطباق بأبعاد واقعية على الطاولة عند تشغيل AR (ar-scale="fixed").
 */
export const CATEGORIES = [
  { id: 'burger', name: 'برغر', icon: '🍔' },
  { id: 'pizza', name: 'بيتزا', icon: '🍕' },
  { id: 'taco', name: 'تاكو', icon: '🌮' },
  { id: 'drink', name: 'مشروبات', icon: '🥤' }
];

export const MENU_ITEMS = [
  {
    id: 'burger-royal',
    name: 'برغر رويال أنجوس الذهبي',
    category: 'برغر',
    categoryId: 'burger',
    price: 1200, // بالدينار الجزائري (دج)
    currency: 'دج',
    glb: '/models/burger.glb',
    poster: '/images/burger.jpg',
    arScale: '0.14 0.14 0.14', // حجم واقعي ~14 سم للبرغر
    realDimensions: 'قطر ~14 سم',
    description: 'شريحة لحم بقري أنجوس مشوية على اللهب مع جبن الشيدر الإنجليزي المعتق، صوص الترافل الفاخر، بصل مكرمل بلسمي وخس مقرمش في خبز بريوش طازج محمص بالزبدة.',
    calories: '790 سعرة',
    prepTime: '15 دقيقة',
    isChefSpecial: true,
    badge: 'الأكثر طلباً',
    sizes: [
      { id: 'single', name: 'شريحة واحدة (كلاسيك)', priceOffset: 0 },
      { id: 'double', name: 'شريحتان دبل (+ شيدر إضافي)', priceOffset: 450 },
      { id: 'combo', name: 'وجبة كاملة (+ بطاطس ومشروب)', priceOffset: 650 }
    ]
  },
  {
    id: 'pizza-artisan',
    name: 'بيتزا مارغريتا دي بوفالا',
    category: 'بيتزا',
    categoryId: 'pizza',
    price: 1400,
    currency: 'دج',
    glb: '/models/pizza.glb',
    poster: '/images/pizza.jpg',
    arScale: '0.0065 0.0065 0.0065', // تطبيع النموذج من 48 وحدة إلى حجم واقعي ~30 سم للبيتزا
    realDimensions: 'قطر ~30 سم',
    description: 'عجينة مخمرة ببطء لمدة 48 ساعة ومخبوزة في فرن الحطب الحجري، صلصة طماطم سان مارزانو الإيطالية، جبنة موزاريلا دي بوفالا الطازجة مع ريحان عطري وزيت زيتون بكر.',
    calories: '920 سعرة',
    prepTime: '18 دقيقة',
    isChefSpecial: true,
    badge: 'فرن الحطب',
    sizes: [
      { id: 'medium', name: 'وسط (28 سم - شخصين)', priceOffset: 0 },
      { id: 'large', name: 'كبير (35 سم - 3 أشخاص)', priceOffset: 500 },
      { id: 'family', name: 'عائلي جامبو (42 سم)', priceOffset: 900 }
    ]
  },
  {
    id: 'taco-supreme',
    name: 'تاكو مكسيكي مقرمش سوبريم',
    category: 'تاكو',
    categoryId: 'taco',
    price: 950,
    currency: 'دج',
    glb: '/models/taco.glb',
    poster: '/images/taco.jpg',
    arScale: '0.85 0.85 0.85', // حجم واقعي ~19 سم للتاكو
    realDimensions: 'طول ~19 سم',
    description: 'رقائق تورتيلا ذهبية مقرمشة محشوة بلحم متبل بخلطة البهارات اللاتينية الخاصة، غواكامولي الأفوكادو الطازج، صلصة بيكو دي غالو، ولمسة كريمة حامضة مع جبن مونتيري جاك ذائب.',
    calories: '610 سعرة',
    prepTime: '12 دقيقة',
    isChefSpecial: false,
    badge: 'نكهة مكسيكية حارة',
    sizes: [
      { id: 'standard', name: 'قطعتان كلاسيك (2 pcs)', priceOffset: 0 },
      { id: 'trio', name: 'ثلاث قطع شهية (3 pcs)', priceOffset: 350 },
      { id: 'box', name: 'بوكس الوليمة (4 قطع + صوصات)', priceOffset: 600 }
    ]
  },
  {
    id: 'drink-signature',
    name: 'موخيتو الرمان والمياه الفوارة',
    category: 'مشروبات',
    categoryId: 'drink',
    price: 450,
    currency: 'دج',
    glb: '/models/drink.glb',
    poster: '/images/drink.jpg',
    arScale: '0.85 0.85 0.85', // ارتفاع واقعي ~22 سم للقارورة
    realDimensions: 'ارتفاع ~22 سم',
    description: 'توليفة ملكية منعشة من حبوب الرمان البري، الليمون الأخضر المنعش، أوراق النعناع الطازجة المسحوقة مع مياه فوارة ومكعبات ثلج بلورية لأقصى درجات الانتعاش.',
    calories: '110 سعرة',
    prepTime: '5 دقائق',
    isChefSpecial: false,
    badge: 'طبيعي ومنعش',
    sizes: [
      { id: 'regular', name: 'عادي (350 مل)', priceOffset: 0 },
      { id: 'large', name: 'كبير مثلج (500 مل)', priceOffset: 150 },
      { id: 'pitcher', name: 'إبريق مشاركة (1 لتر)', priceOffset: 450 }
    ]
  }
];

export default function App() {
  // Navigation & Category states - 'list' is the DEFAULT landing view!
  const [activeCategoryId, setActiveCategoryId] = useState('burger');
  const [dishIndexInCat, setDishIndexInCat] = useState(0);
  const [viewMode, setViewMode] = useState('list'); // 'list' (Default) | '3d' (On-demand)

  // Filter items in current category
  const categoryItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => item.categoryId === activeCategoryId);
  }, [activeCategoryId]);

  // Current active dish in 3D view
  const currentDish = categoryItems[dishIndexInCat] || categoryItems[0] || MENU_ITEMS[0];

  // Customization: Selected Size
  const [selectedSize, setSelectedSize] = useState(currentDish.sizes[0]);

  // Sync size when current dish changes
  useEffect(() => {
    if (currentDish && currentDish.sizes && currentDish.sizes.length > 0) {
      setSelectedSize(currentDish.sizes[0]);
    }
  }, [currentDish.id]);

  // Cart state (persisted in localStorage)
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('royal_menu_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Persist cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('royal_menu_cart', JSON.stringify(cart));
    } catch (e) {
      console.warn("Storage notice:", e);
    }
  }, [cart]);

  // Price Calculation: Base Price + Size Price Offset
  const currentPrice = useMemo(() => {
    return currentDish.price + (selectedSize?.priceOffset || 0);
  }, [currentDish, selectedSize]);

  // Total items count and total cart price
  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  }, [cart]);

  // Handlers for switching category
  const handleSelectCategory = (catId) => {
    setActiveCategoryId(catId);
    setDishIndexInCat(0);
  };

  // Dish navigation inside category
  const handleNextDish = () => {
    if (categoryItems.length <= 1) {
      const globalIdx = MENU_ITEMS.findIndex(i => i.id === currentDish.id);
      const nextItem = MENU_ITEMS[(globalIdx + 1) % MENU_ITEMS.length];
      setActiveCategoryId(nextItem.categoryId);
      setDishIndexInCat(0);
    } else {
      setDishIndexInCat((prev) => (prev + 1) % categoryItems.length);
    }
  };

  const handlePrevDish = () => {
    if (categoryItems.length <= 1) {
      const globalIdx = MENU_ITEMS.findIndex(i => i.id === currentDish.id);
      const prevItem = MENU_ITEMS[(globalIdx - 1 + MENU_ITEMS.length) % MENU_ITEMS.length];
      setActiveCategoryId(prevItem.categoryId);
      setDishIndexInCat(0);
    } else {
      setDishIndexInCat((prev) => (prev - 1 + categoryItems.length) % categoryItems.length);
    }
  };

  // Add current 3D dish to cart
  const handleAddToCart = () => {
    const unitPrice = currentDish.price + (selectedSize.priceOffset || 0);
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (i) => i.id === currentDish.id && i.size.id === selectedSize.id
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex].quantity += 1;
        return next;
      }
      return [
        ...prev,
        {
          id: currentDish.id,
          name: currentDish.name,
          poster: currentDish.poster,
          size: selectedSize,
          unitPrice,
          quantity: 1
        }
      ];
    });

    setToastMessage(`تمت إضافة "${currentDish.name} (${selectedSize.name})" إلى السلة.`);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  // Quick add from List View
  const handleQuickAddToCart = (item) => {
    const defaultSize = item.sizes[0];
    const unitPrice = item.price + (defaultSize.priceOffset || 0);

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (i) => i.id === item.id && i.size.id === defaultSize.id
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex].quantity += 1;
        return next;
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          poster: item.poster,
          size: defaultSize,
          unitPrice,
          quantity: 1
        }
      ];
    });

    setToastMessage(`تمت إضافة "${item.name}" إلى السلة.`);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  // Switch to on-demand 3D view for specific item from List View
  const handleSelectAndSwitchTo3D = (item) => {
    setActiveCategoryId(item.categoryId);
    const inCatIndex = MENU_ITEMS.filter(i => i.categoryId === item.categoryId)
      .findIndex(i => i.id === item.id);
    setDishIndexInCat(Math.max(inCatIndex, 0));
    setViewMode('3d');
  };

  // Cart operations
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
    setToastMessage('تم حذف العنصر من السلة.');
  };

  const handleClearCart = () => {
    setCart([]);
    setToastMessage('تم تفريغ السلة.');
  };

  return (
    <div className="h-full h-[100dvh] w-full max-w-md mx-auto flex flex-col overflow-hidden bg-luxury-bg text-luxury-text relative shadow-2xl">
      {/* Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />

      {/* Top Header with Status & 3D/List Switcher */}
      <Header viewMode={viewMode} setViewMode={setViewMode} />

      {/* Horizontal Category Strip */}
      <CategoryBar
        categories={CATEGORIES}
        activeCategoryId={activeCategoryId}
        onSelectCategory={handleSelectCategory}
      />

      {/* Middle Scrollable Area: On-Demand 3D vs Default Fast Menu List */}
      <main className="flex-1 overflow-y-auto overscroll-y-contain relative pb-28">
        {viewMode === '3d' ? (
          /* 3D View: Mounted strictly on-demand when user clicks 3D */
          <div className="flex flex-col animate-in fade-in duration-200">
            {/* 3D Stage with locked AR real-world scale (ar-scale="fixed") */}
            <ModelStage
              item={currentDish}
              onNext={handleNextDish}
              onPrev={handlePrevDish}
              canNavigate={true}
              onShowToast={(msg) => setToastMessage(msg)}
              onBackToMenu={() => setViewMode('list')}
            />

            {/* Details Card with Live Customization */}
            <DetailsCard
              item={currentDish}
              selectedSize={selectedSize}
              onSelectSize={setSelectedSize}
              currentPrice={currentPrice}
            />
          </div>
        ) : (
          /* Default Fast Menu List View (Instant 4G load without preloading 3D models) */
          <ListView
            items={MENU_ITEMS}
            activeCategory={activeCategoryId}
            onSelectAndSwitchTo3D={handleSelectAndSwitchTo3D}
            onQuickAddToCart={handleQuickAddToCart}
          />
        )}
      </main>

      {/* Fixed Bottom Bar: Add to Cart & Cart Status */}
      <BottomBar
        currentPrice={currentPrice}
        currency={currentDish.currency}
        onAddToCart={handleAddToCart}
        cartCount={cartCount}
        cartTotal={cartTotal}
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
        currency={currentDish.currency}
      />
    </div>
  );
}
