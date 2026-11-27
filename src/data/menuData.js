/**
 * =========================================================================
 * 🌟 قائمة الطعام ثلاثية الأبعاد | 3D Luxury Restaurant Menu Dataset
 * =========================================================================
 * - arScale: مقياس الحجم الحقيقي في الواقع المعزز (متر).
 *   يضمن ظهور الأطباق بأبعاد واقعية على الطاولة (ar-scale="fixed").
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
