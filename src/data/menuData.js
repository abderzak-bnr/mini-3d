/**
 * =========================================================================
 * قائمة طعام الوجبات السريعة التفاعلية | Red & White Fast-Food Menu
 * =========================================================================
 * - 4 تصنيفات رئيسية (برغر | بيتزا | تاكو | مشروبات) مع 3 إلى 4 أطباق واقعية لكل تصنيف.
 * - كل طبق يحتوي على مرجع مجسم 3D (.glb) ومقياس AR حقيقي (arScale) ثابت لمنع تغيير الحجم باللمس (ar-scale="fixed").
 */

export const CATEGORIES = [
  { id: 'burger', name: 'برغر', icon: 'Beef' },
  { id: 'pizza', name: 'بيتزا', icon: 'Pizza' },
  { id: 'taco', name: 'تاكو', icon: 'UtensilsCrossed' },
  { id: 'drink', name: 'مشروبات', icon: 'CupSoda' }
];

export const MENU_ITEMS = [
  // =================== برغر (4 أطباق) ===================
  {
    id: 'burger-royal',
    name: 'برغر رويال أنجوس الذهبي',
    category: 'برغر',
    categoryId: 'burger',
    price: 1200,
    currency: 'دج',
    glb: '/models/burger.glb',
    poster: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
    arScale: '0.14 0.14 0.14',
    realDimensions: 'قطر 14 سم',
    description: 'شريحة لحم بقري أنجوس مشوية على اللهب مع جبن الشيدر الإنجليزي المعتق، صوص الترافل الفاخر، وبصل مكرمل في خبز بريوش طازج.',
    calories: '790 سعرة',
    prepTime: '15 دقيقة',
    badge: 'الأكثر طلباً',
    sizes: [
      { id: 'single', name: 'شريحة واحدة (كلاسيك)', priceOffset: 0 },
      { id: 'double', name: 'شريحتان دبل (+ شيدر إضافي)', priceOffset: 450 },
      { id: 'combo', name: 'وجبة كاملة (+ بطاطس ومشروب)', priceOffset: 650 }
    ]
  },
  {
    id: 'burger-double-cheese',
    name: 'دبل تشيز برغر كلاسيك',
    category: 'برغر',
    categoryId: 'burger',
    price: 1100,
    currency: 'دج',
    glb: '/models/burger.glb',
    poster: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=80',
    arScale: '0.14 0.14 0.14',
    realDimensions: 'قطر 14 سم',
    description: 'شريحتان من اللحم البقري المشوي مع طبقتين جبن شيدر ذائب، مخلل مقرمش، صوص البرغر الخاص، وخس طازج.',
    calories: '820 سعرة',
    prepTime: '12 دقيقة',
    badge: 'كلاسيك',
    sizes: [
      { id: 'standard', name: 'حجم عادي', priceOffset: 0 },
      { id: 'combo', name: 'وجبة متكاملة (+ بطاطس)', priceOffset: 400 }
    ]
  },
  {
    id: 'burger-crispy-chicken',
    name: 'كريسبي تشيكن برغر مقرمش',
    category: 'برغر',
    categoryId: 'burger',
    price: 850,
    currency: 'دج',
    glb: '/models/burger.glb',
    poster: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=600&auto=format&fit=crop&q=80',
    arScale: '0.14 0.14 0.14',
    realDimensions: 'قطر 14 سم',
    description: 'صدر دجاج مقرمش متبل بخلطة البهارات السرية، سلطة كولسلو طازجة، صوص المايونيز بالثوم المدخن، وجبن سويسري.',
    calories: '650 سعرة',
    prepTime: '10 دقائق',
    badge: 'مقرمش',
    sizes: [
      { id: 'regular', name: 'ساندويتش فردي', priceOffset: 0 },
      { id: 'spicy', name: 'حار سبايسي (+ بطاطس)', priceOffset: 350 }
    ]
  },
  {
    id: 'burger-jalapeno',
    name: 'سبايسي هالابينو سموك برغر',
    category: 'برغر',
    categoryId: 'burger',
    price: 950,
    currency: 'دج',
    glb: '/models/burger.glb',
    poster: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&auto=format&fit=crop&q=80',
    arScale: '0.14 0.14 0.14',
    realDimensions: 'قطر 14 سم',
    description: 'لحم بقري مشوي مع شرائح فلفل هالابينو حارة، صوص الباربيكيو المدخن، جبن بيبر جاك، وبصل مقلي مقرمش.',
    calories: '710 سعرة',
    prepTime: '12 دقيقة',
    badge: 'حار',
    sizes: [
      { id: 'regular', name: 'عادي', priceOffset: 0 },
      { id: 'double', name: 'دبل لحم حار', priceOffset: 400 }
    ]
  },

  // =================== بيتزا (4 أطباق) ===================
  {
    id: 'pizza-artisan',
    name: 'بيتزا مارغريتا دي بوفالا',
    category: 'بيتزا',
    categoryId: 'pizza',
    price: 1100,
    currency: 'دج',
    glb: '/models/pizza.glb',
    poster: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=80',
    arScale: '0.0065 0.0065 0.0065',
    realDimensions: 'قطر 30 سم',
    description: 'عجينة مخمرة ببطء لمدة 48 ساعة ومخبوزة في فرن الحطب، صلصة طماطم سان مارزانو، جبنة موزاريلا طازجة، وريحان عطري.',
    calories: '860 سعرة',
    prepTime: '15 دقيقة',
    badge: 'فرن حطب',
    sizes: [
      { id: 'medium', name: 'متوسطة (28 سم)', priceOffset: 0 },
      { id: 'large', name: 'كبيرة (35 سم)', priceOffset: 450 }
    ]
  },
  {
    id: 'pizza-pepperoni',
    name: 'بيتزا ببروني إيطالية مقرمشة',
    category: 'بيتزا',
    categoryId: 'pizza',
    price: 1350,
    currency: 'دج',
    glb: '/models/pizza.glb',
    poster: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&auto=format&fit=crop&q=80',
    arScale: '0.0065 0.0065 0.0065',
    realDimensions: 'قطر 30 سم',
    description: 'شرائح ببروني بقري غنية ومتبلة بالبهارات الإيطالية، طبقة وفيرة من الموزاريلا الذائبة، وصلصة الطماطم الغنية بالأعشاب.',
    calories: '980 سعرة',
    prepTime: '15 دقيقة',
    badge: 'الأكثر طلباً',
    sizes: [
      { id: 'medium', name: 'متوسطة (28 سم)', priceOffset: 0 },
      { id: 'large', name: 'عائلية (35 سم)', priceOffset: 500 }
    ]
  },
  {
    id: 'pizza-four-cheese',
    name: 'بيتزا أربعة أجبان فاخرة',
    category: 'بيتزا',
    categoryId: 'pizza',
    price: 1450,
    currency: 'دج',
    glb: '/models/pizza.glb',
    poster: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80',
    arScale: '0.0065 0.0065 0.0065',
    realDimensions: 'قطر 30 سم',
    description: 'مزيج شهي من جبن الموزاريلا الإيطالي، البارميزان المعتق، الشيدر الذهبي، والجبن الأزرق مع صلصة بيضاء خفيفة.',
    calories: '1020 سعرة',
    prepTime: '16 دقيقة',
    badge: 'مميز',
    sizes: [
      { id: 'medium', name: 'وسط (28 سم)', priceOffset: 0 },
      { id: 'large', name: 'كبيرة (35 سم)', priceOffset: 500 }
    ]
  },
  {
    id: 'pizza-bbq-chicken',
    name: 'بيتزا باربيكيو دجاج مدخن',
    category: 'بيتزا',
    categoryId: 'pizza',
    price: 1400,
    currency: 'دج',
    glb: '/models/pizza.glb',
    poster: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&auto=format&fit=crop&q=80',
    arScale: '0.0065 0.0065 0.0065',
    realDimensions: 'قطر 30 سم',
    description: 'قطع صدر دجاج مشوية ومغمورة بصلصة الباربيكيو المدخنة، بصل أحمر مكرمل، وجبنة موزاريلا ذائبة.',
    calories: '920 سعرة',
    prepTime: '15 دقيقة',
    badge: 'مدخن',
    sizes: [
      { id: 'medium', name: 'وسط (28 سم)', priceOffset: 0 },
      { id: 'large', name: 'كبيرة (35 سم)', priceOffset: 450 }
    ]
  },

  // =================== تاكو (3 أطباق) ===================
  {
    id: 'taco-supreme',
    name: 'تاكو مكسيكي سوبريم مقرمش',
    category: 'تاكو',
    categoryId: 'taco',
    price: 950,
    currency: 'دج',
    glb: '/models/taco.glb',
    poster: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&auto=format&fit=crop&q=80',
    arScale: '0.85 0.85 0.85',
    realDimensions: 'طول 19 سم',
    description: 'رقائق تورتيلا ذهبية مقرمشة محشوة بلحم متبل بالبهارات اللاتينية، غواكامولي طازج، بيكو دي غالو، وكريمة حامضة.',
    calories: '610 سعرة',
    prepTime: '10 دقائق',
    badge: 'الأكثر طلباً',
    sizes: [
      { id: 'standard', name: 'قطعتان (2 pcs)', priceOffset: 0 },
      { id: 'trio', name: '3 قطع مشبعة', priceOffset: 350 }
    ]
  },
  {
    id: 'taco-chicken',
    name: 'تاكو دجاج فاهيتا كرانشي',
    category: 'تاكو',
    categoryId: 'taco',
    price: 850,
    currency: 'دج',
    glb: '/models/taco.glb',
    poster: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&auto=format&fit=crop&q=80',
    arScale: '0.85 0.85 0.85',
    realDimensions: 'طول 19 سم',
    description: 'شرائح صدر دجاج متبلة بفلفل الشيبوتلي، خس مفروم، جبن مونتيري جاك ذائب، وصوص رانش الثوم المنعش.',
    calories: '540 سعرة',
    prepTime: '8 دقائق',
    badge: 'مقرمش',
    sizes: [
      { id: 'standard', name: 'قطعتان', priceOffset: 0 },
      { id: 'trio', name: '3 قطع', priceOffset: 300 }
    ]
  },
  {
    id: 'taco-beef',
    name: 'تاكو لحم بقري مفروم بالجبن',
    category: 'تاكو',
    categoryId: 'taco',
    price: 900,
    currency: 'دج',
    glb: '/models/taco.glb',
    poster: 'https://images.unsplash.com/photo-1584536286788-78ae83c2c54c?w=600&auto=format&fit=crop&q=80',
    arScale: '0.85 0.85 0.85',
    realDimensions: 'طول 19 سم',
    description: 'خبز تورتيلا محمص محشو بلحم بقري متبل، صلصة فلفل أحمر مكسيكية، هلابينو، وطبقة سخية من صوص الجبن الذائب.',
    calories: '580 سعرة',
    prepTime: '9 دقائق',
    badge: 'حار',
    sizes: [
      { id: 'standard', name: 'قطعتان', priceOffset: 0 },
      { id: 'trio', name: '3 قطع', priceOffset: 320 }
    ]
  },

  // =================== مشروبات (3 أطباق) ===================
  {
    id: 'drink-signature',
    name: 'موخيتو الرمان والمياه الفوارة',
    category: 'مشروبات',
    categoryId: 'drink',
    price: 450,
    currency: 'دج',
    glb: '/models/drink.glb',
    poster: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=80',
    arScale: '0.85 0.85 0.85',
    realDimensions: 'ارتفاع 22 سم',
    description: 'توليفة ملكية منعشة من حبوب الرمان البري، الليمون الأخضر، أوراق النعناع الطازجة، ومياه فوارة ومكعبات ثلج بلورية.',
    calories: '110 سعرة',
    prepTime: '4 دقائق',
    badge: 'طبيعي ومنعش',
    sizes: [
      { id: 'regular', name: 'عادي (350 مل)', priceOffset: 0 },
      { id: 'large', name: 'كبير مثلج (500 مل)', priceOffset: 150 }
    ]
  },
  {
    id: 'drink-lemonade',
    name: 'عصير ليموناضة طازج بالنعناع',
    category: 'مشروبات',
    categoryId: 'drink',
    price: 350,
    currency: 'دج',
    glb: '/models/drink.glb',
    poster: 'https://images.unsplash.com/photo-1523677068641-45646193ff47?w=600&auto=format&fit=crop&q=80',
    arScale: '0.85 0.85 0.85',
    realDimensions: 'ارتفاع 22 سم',
    description: 'عصير ليمون أصفر طازج معصور على البارد ممزوج بأوراق النعناع الأخضر المنعش وقليل من السكر الطبيعي.',
    calories: '120 سعرة',
    prepTime: '3 دقائق',
    badge: 'الأكثر طلباً',
    sizes: [
      { id: 'regular', name: 'كوب (350 مل)', priceOffset: 0 },
      { id: 'large', name: 'كوب كبير (500 مل)', priceOffset: 100 }
    ]
  },
  {
    id: 'drink-peach-tea',
    name: 'شاي مثلج بالخوخ الطبيعي',
    category: 'مشروبات',
    categoryId: 'drink',
    price: 380,
    currency: 'دج',
    glb: '/models/drink.glb',
    poster: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=80',
    arScale: '0.85 0.85 0.85',
    realDimensions: 'ارتفاع 22 سم',
    description: 'شاي أسود مثلج منقوع بعناية ممزوج بنكهة الخوخ الطبيعي اللذيذ، يقدم بارداً مع شرائح الليمون ومكعبات الثلج.',
    calories: '95 سعرة',
    prepTime: '3 دقائق',
    badge: 'جديد',
    sizes: [
      { id: 'regular', name: 'كوب مثلج (400 مل)', priceOffset: 0 },
      { id: 'large', name: 'حجم كبير (600 مل)', priceOffset: 120 }
    ]
  }
];
