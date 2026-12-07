export type Language = 'en' | 'ar';

export type FarmId =
  | 'mazrouei'
  | 'mansoori'
  | 'hameli'
  | 'qubaisi'
  | 'muhairi'
  | 'dhaheri'
  | 'ketbi'
  | 'suwaidi'
  | 'neyadi'
  | 'marri';

export type ProductCategory = 'dates' | 'honey' | 'home-crafts' | 'coffee-spices';

export type ProductIllustrationKey =
  | 'khalas'
  | 'date-paste'
  | 'dibs'
  | 'stuffed-tin'
  | 'sidr'
  | 'honeycomb'
  | 'dabbas'
  | 'rutab'
  | 'gahwa'
  | 'khenaizi'
  | 'bezar'
  | 'almond-dates'
  | 'maamoul'
  | 'samar';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface Farmer {
  id: FarmId;
  farmerName: BilingualText;
  farmName: BilingualText;
  badge: BilingualText;
  heritage: BilingualText;
  specialty: BilingualText;
  quote: BilingualText;
  location: BilingualText;
  qrCodeSeed: string;
  whatsappPhone: string;
  gender: 'male' | 'female';
  accentTone: string;
}

export interface Product {
  id: string;
  farmId: FarmId;
  category: ProductCategory;
  name: BilingualText;
  weight: BilingualText;
  description: BilingualText;
  priceAed: number;
  originNote: BilingualText;
  illustrationKey: ProductIllustrationKey;
  inStock: boolean;
}

export interface EmirateSchedule {
  id: string;
  name: BilingualText;
  deliveryWeekday: number; // 0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu
  vanRunLabel: BilingualText;
  routeLabel: BilingualText;
}

export interface CartItem {
  key: string;
  type: 'product' | 'adoption';
  productId?: string;
  farmId: FarmId;
  title: BilingualText;
  subtitle: BilingualText;
  unitPriceAed: number;
  quantity: number;
  isSubscription?: boolean;
  adoptionDetails?: {
    sponsorName: string;
    cultivar: 'khalas' | 'dabbas';
    treeId: string;
  };
}

export interface IncomingFarmerOrder {
  orderId: string;
  customerName: string;
  customerPhone: string;
  emirateId: string;
  deliveryAddress: string;
  vanRunLabel: BilingualText;
  deliveryDateEn: string;
  deliveryDateAr: string;
  items: CartItem[];
  subtotalAed: number;
  shippingAed: number;
  totalAed: number;
  status: 'pending' | 'packed';
  isNew?: boolean;
}

export const FARMERS: Farmer[] = [
  {
    id: 'mazrouei',
    farmerName: { en: 'Rashid Al Mazrouei', ar: 'راشد المزروعي' },
    farmName: { en: 'Al Mazrouei Oasis Farm', ar: 'مزرعة واحة المزروعي' },
    badge: {
      en: 'Liwa Date Festival 1st Place Mazayna',
      ar: 'المركز الأول في مزاينة ليوا للرطب',
    },
    heritage: { en: '45+ Years Heritage', ar: 'خبرة تتجاوز 45 عاماً' },
    specialty: {
      en: 'Award-Winning Khalas Dates & Organic Date Paste',
      ar: 'تمور خلاص فاخرة ومعجون تمر عضوي',
    },
    quote: {
      en: 'Our palms drink from deep Liwa aquifers tended by three generations, bringing Al Dhafra’s finest Khalas to your table.',
      ar: 'نخيلنا يرتوي من آبار ليوا العريقة التي رعتها ثلاثة أجيال، ليصل أجود الخلاص إلى مائدتكم.',
    },
    location: { en: 'Mezaira’a Oasis, Liwa', ar: 'واحة مزيرعة، ليوا' },
    qrCodeSeed: 'LIWA-MAZROUEI-1979',
    whatsappPhone: '+971 50 412 8891',
    gender: 'male',
    accentTone: '#1E4620',
  },
  {
    id: 'mansoori',
    farmerName: { en: 'Mariam Al Mansoori', ar: 'مريم المنصوري' },
    farmName: { en: 'Liwa Heritage Home Crafts', ar: 'حرف تراث ليوا' },
    badge: {
      en: "Women's Heritage Craft Leader",
      ar: 'رائدة الحرف التراثية النسائية',
    },
    heritage: { en: '25+ Years Heritage', ar: 'خبرة تتجاوز 25 عاماً' },
    specialty: {
      en: 'Artisanal Date Dibs Syrup & Cardamom Stuffed Dates',
      ar: 'دبس التمر الحرفي وتمور محشوة بالهيل',
    },
    quote: {
      en: 'We slow-press sun-ripened dates in woven Madbasa rooms using family recipes with zero added sugar.',
      ar: 'نعصر التمور الناضجة في المدبسة التراثية بوصفات جداتنا دون أي سكر مضاف.',
    },
    location: { en: 'Arada Oasis, Al Dhafra', ar: 'واحة عرادة، الظفرة' },
    qrCodeSeed: 'LIWA-MANSOORI-2001',
    whatsappPhone: '+971 50 739 4412',
    gender: 'female',
    accentTone: '#B45309',
  },
  {
    id: 'hameli',
    farmerName: { en: 'Saeed Al Hameli', ar: 'سعيد الهاملي' },
    farmName: { en: 'Al Dhafra Wild Sidr Apiary', ar: 'مناحل سدر الظفرة' },
    badge: {
      en: 'Top Rated Wild Sidr Producer',
      ar: 'أفضل منتج لعسل السدر البري',
    },
    heritage: { en: '30+ Years Heritage', ar: 'خبرة تتجاوز 30 عاماً' },
    specialty: {
      en: 'Pure Raw Liwa Sidr Honey & Honeycomb Jars',
      ar: 'عسل سدر ليوا البري الخام وأقراص الشمع',
    },
    quote: {
      en: 'When desert Sidr trees bloom after autumn breezes, our hives gather rare golden nectar bottled straight from the comb.',
      ar: 'حين تزهر أشجار السدر الصحراوية، تجمع خلايانا رحيقاً ذهبياً نادراً يُعبأ خاماً من الشمع.',
    },
    location: { en: 'Hameem Dunes, Liwa', ar: 'كثبان حميم، ليوا' },
    qrCodeSeed: 'LIWA-HAMELI-1996',
    whatsappPhone: '+971 50 918 3304',
    gender: 'male',
    accentTone: '#D97706',
  },
  {
    id: 'qubaisi',
    farmerName: { en: 'Sultan Al Qubaisi', ar: 'سلطان القبيسي' },
    farmName: { en: "Mezaira'a Family Groves", ar: 'بساتين عائلة مزيرعة' },
    badge: {
      en: 'Best Dabbas Harvest Recognition',
      ar: 'تكريم أفضل محصول دباس ليوا',
    },
    heritage: { en: '38+ Years Heritage', ar: 'خبرة تتجاوز 38 عاماً' },
    specialty: {
      en: 'Dabbas & Fard Assortment & Sun-Dried Rutab',
      ar: 'تشكيلة الدباس والفرض والرطب المجفف',
    },
    quote: {
      en: 'Dabbas is the pride of Liwa—sun-cured on palm-frond mats for natural amber sweetness.',
      ar: 'الدباس فخر ليوا، نُجففه طبيعياً على حصير الخوص ليحتفظ بنكهته الأصيلة.',
    },
    location: { en: 'Mezaira’a Central, Liwa', ar: 'قلب مزيرعة، ليوا' },
    qrCodeSeed: 'LIWA-QUBAISI-1988',
    whatsappPhone: '+971 50 284 7710',
    gender: 'male',
    accentTone: '#78350F',
  },
  {
    id: 'muhairi',
    farmerName: { en: 'Fatima Al Muhairi', ar: 'فاطمة المهيري' },
    farmName: { en: 'Qasr Al Sarab Desert Roastery', ar: 'محمصة قصر السراب' },
    badge: {
      en: 'Al Dhafra Gahwa Hospitality Artisan',
      ar: 'حرفية القهوة الإماراتية في الظفرة',
    },
    heritage: { en: '18+ Years Heritage', ar: 'خبرة تتجاوز 18 عاماً' },
    specialty: {
      en: 'Arabic Gahwa Blend with Liwa Cardamom',
      ar: 'خلطة القهوة العربية مع هيل ليوا',
    },
    quote: {
      en: 'Lightly golden-roasted beans ground fresh with fragrant green cardamom for true Emirati Majlis warmth.',
      ar: 'نحمص حبوب القهوة تحميصاً شقراء خفيفاً مع الهيل الأخضر العطري لضيافة المجلس الأصيل.',
    },
    location: { en: 'Qasr Al Sarab Road, Liwa', ar: 'طريق قصر السراب، ليوا' },
    qrCodeSeed: 'LIWA-MUHAIRI-2008',
    whatsappPhone: '+971 55 391 6640',
    gender: 'female',
    accentTone: '#92400E',
  },
  {
    id: 'dhaheri',
    farmerName: { en: 'Khalifa Al Dhaheri', ar: 'خليفة الظاهري' },
    farmName: { en: 'Arada Palm Sanctuary', ar: 'محمية نخيل عرادة' },
    badge: {
      en: 'Certified Organic Oasis Grower',
      ar: 'مزرعة واحة عضوية معتمدة',
    },
    heritage: { en: '32+ Years Heritage', ar: 'خبرة تتجاوز 32 عاماً' },
    specialty: {
      en: 'Organic Khenaizi & Lulu Dates',
      ar: 'تمور خنيزي ولولو عضوية',
    },
    quote: {
      en: 'Zero synthetic sprays—just desert sun, sweet oasis water, and hand-pollinated Khenaizi and Lulu palms.',
      ar: 'زراعة عضوية خالصة تعتمد على شمس الصحراء ومياه الواحة وتلقيح النخيل يدوياً.',
    },
    location: { en: 'Arada West, Al Dhafra', ar: 'عرادة الغربية، الظفرة' },
    qrCodeSeed: 'LIWA-DHAHERI-1994',
    whatsappPhone: '+971 50 612 9045',
    gender: 'male',
    accentTone: '#1E4620',
  },
  {
    id: 'ketbi',
    farmerName: { en: 'Aisha Al Ketbi', ar: 'عائشة الكتبي' },
    farmName: { en: "Al Dhafra Women's Spice Collective", ar: 'تجمع بهارات الظفرة النسائي' },
    badge: {
      en: 'Emirati Culinary Heritage Guild',
      ar: 'تجمع الموروث الغذائي الإماراتي',
    },
    heritage: { en: '22+ Years Heritage', ar: 'خبرة تتجاوز 22 عاماً' },
    specialty: {
      en: 'Homemade Emirati Bezars & Date Chutney',
      ar: 'بزار إماراتي منزلي وصلصة التمر',
    },
    quote: {
      en: 'Twelve mothers in Al Dhafra roast, sun-dry, and stone-grind authentic Emirati Bezar spices every season.',
      ar: 'تتعاون أمهات الظفرة في تحميص وطحن البزار الإماراتي الأصيل يدوياً في كل موسم.',
    },
    location: { en: 'Madinat Zayed & Liwa', ar: 'مدينة زايد وليوا' },
    qrCodeSeed: 'LIWA-KETBI-2004',
    whatsappPhone: '+971 52 841 1903',
    gender: 'female',
    accentTone: '#B45309',
  },
  {
    id: 'suwaidi',
    farmerName: { en: 'Hamad Al Suwaidi', ar: 'حمد السويدي' },
    farmName: { en: 'Hameem Golden Dunes Farm', ar: 'مزرعة كثبان حميم' },
    badge: {
      en: 'Liwa International Festival Showcase',
      ar: 'مشارك متميز في مهرجان ليوا الدولي',
    },
    heritage: { en: '28+ Years Heritage', ar: 'خبرة تتجاوز 28 عاماً' },
    specialty: {
      en: 'Luxury Almond & Pistachio Stuffed Dates',
      ar: 'تمور فاخرة محشوة باللوز والفستق',
    },
    quote: {
      en: 'We pair plump Moreeb-grown dates with roasted Mediterranean almonds and Iranian pistachios for gifting.',
      ar: 'نمزج تمور حميم الفاخرة مع اللوز المحمص والفستق الحلبي لتقديم هدايا تليق بضيوفكم.',
    },
    location: { en: 'Hameem Oasis, Liwa', ar: 'واحة حميم، ليوا' },
    qrCodeSeed: 'LIWA-SUWAIDI-1998',
    whatsappPhone: '+971 50 773 5129',
    gender: 'male',
    accentTone: '#D97706',
  },
  {
    id: 'neyadi',
    farmerName: { en: 'Noura Al Neyadi', ar: 'نورة النيادي' },
    farmName: { en: 'Liwa Traditional Bakery & Treats', ar: 'مخبز وحلويات ليوا التراثية' },
    badge: {
      en: 'Artisanal Desert Pastry Award',
      ar: 'جائزة الحلويات التراثية الصحراوية',
    },
    heritage: { en: '15+ Years Heritage', ar: 'خبرة تتجاوز 15 عاماً' },
    specialty: {
      en: 'Traditional Date Maamoul & Rangina Box',
      ar: 'معمول التمر التقليدي وعلبة الرنجينة',
    },
    quote: {
      en: 'Baked daily with Liwa date filling, ghee, and saffron—bringing the aroma of Eid mornings all year.',
      ar: 'نخبز المعمول والرنجينة يومياً بحشوة تمر ليوا والسمن والزعفران لتعيشوا أجواء العيد طوال العام.',
    },
    location: { en: 'Al Mariyah, Al Dhafra', ar: 'المارية، الظفرة' },
    qrCodeSeed: 'LIWA-NEYADI-2011',
    whatsappPhone: '+971 56 490 2281',
    gender: 'female',
    accentTone: '#78350F',
  },
  {
    id: 'marri',
    farmerName: { en: 'Obaid Al Marri', ar: 'عبيد المرّي' },
    farmName: { en: 'Al Dhafra Samar & Ghaf Honey', ar: 'عسل السمر والغاف - الظفرة' },
    badge: {
      en: 'Desert Apiary Conservationist',
      ar: 'حافظ سلالات النحل الصحراوي',
    },
    heritage: { en: '35+ Years Heritage', ar: 'خبرة تتجاوز 35 عاماً' },
    specialty: {
      en: 'Wild Samar Blossom Honey',
      ar: 'عسل زهر السمر البري',
    },
    quote: {
      en: 'Our mobile hives follow desert Samar and Ghaf blooms deep in Al Dhafra for rich, dark medicinal honey.',
      ar: 'تتنقل مناحلنا بين أزهار السمر والغاف في أعماق الظفرة لإنتاج عسل بري داكن غني بالفوائد.',
    },
    location: { en: 'Ghaf Reserve Belt, Al Dhafra', ar: 'حزام الغاف، الظفرة' },
    qrCodeSeed: 'LIWA-MARRI-1991',
    whatsappPhone: '+971 50 930 4418',
    gender: 'male',
    accentTone: '#1E4620',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'khalas-2kg',
    farmId: 'mazrouei',
    category: 'dates',
    name: { en: 'Award-Winning Khalas Dates', ar: 'تمر خلاص ليوا الفاخر' },
    weight: { en: '2kg Box', ar: 'صندوق 2 كجم' },
    description: {
      en: 'Hand-selected golden-amber Khalas dates with soft caramel notes from Mezaira’a.',
      ar: 'تمور خلاص مختارة يدوياً بلون كهرماني ومذاق الكراميل الطبيعي من مزيرعة.',
    },
    priceAed: 85,
    originNote: { en: 'Mazayna 1st Place · Hand-Sorted', ar: 'المركز الأول مزاينة · فرز يدوي' },
    illustrationKey: 'khalas',
    inStock: true,
  },
  {
    id: 'date-paste-1kg',
    farmId: 'mazrouei',
    category: 'dates',
    name: { en: 'Organic Date Paste', ar: 'معجون التمر العضوي' },
    weight: { en: '1kg Pack', ar: 'عبوة 1 كجم' },
    description: {
      en: 'Smooth pitted Khalas date paste ideal for Emirati pastries, smoothies, and healthy baking.',
      ar: 'معجون تمر خلاص منزوع النوى ناعم مثالي للحلويات الإماراتية والمخبوزات الصحية.',
    },
    priceAed: 45,
    originNote: { en: '100% Pure Dates · No Preservatives', ar: 'تمر صافي 100% · دون مواد حافظة' },
    illustrationKey: 'date-paste',
    inStock: true,
  },
  {
    id: 'dibs-syrup-500ml',
    farmId: 'mansoori',
    category: 'home-crafts',
    name: { en: 'Artisanal Date Dibs Syrup', ar: 'دبس التمر الحرفي التقليدي' },
    weight: { en: '500ml Bottle', ar: 'قنينة 500 مل' },
    description: {
      en: 'Gravity-pressed Madbasa date syrup with deep molasses richness and zero refined sugar.',
      ar: 'دبس مدبسة تقليدي معصور طبيعياً بقوام غني وخالٍ تماماً من السكر المكرر.',
    },
    priceAed: 60,
    originNote: { en: 'Madbasa Pressed · Small Batch', ar: 'عصر المدبسة · إنتاج محدود' },
    illustrationKey: 'dibs',
    inStock: true,
  },
  {
    id: 'stuffed-dates-tin',
    farmId: 'mansoori',
    category: 'home-crafts',
    name: { en: 'Cardamom Stuffed Dates Tin', ar: 'علبة التمور المحشوة بالهيل' },
    weight: { en: 'Gift Tin', ar: 'علبة هدايا تراثية' },
    description: {
      en: 'Soft Liwa dates hand-stuffed with roasted walnuts, pistachio, and aromatic green cardamom.',
      ar: 'تمور ليوا الطرية محشوة يدوياً بالجوز والفستق المحمص والهيل الأخضر العطري.',
    },
    priceAed: 95,
    originNote: { en: 'Artisan Gift Tin · Al Sadu Motif', ar: 'علبة هدايا · نقشة السدو' },
    illustrationKey: 'stuffed-tin',
    inStock: true,
  },
  {
    id: 'sidr-honey-500g',
    farmId: 'hameli',
    category: 'honey',
    name: { en: 'Pure Raw Liwa Sidr Honey', ar: 'عسل سدر ليوا البري الخام' },
    weight: { en: '500g Jar', ar: 'عبوة 500 جم' },
    description: {
      en: 'Unfiltered monofloral desert Sidr honey prized for warm spiced aroma and natural enzymes.',
      ar: 'عسل سدر صحراوي نقي غير مفلتر غني بالإنزيمات الطبيعية والنكهة الدافئة.',
    },
    priceAed: 180,
    originNote: { en: 'Cold-Extracted · Lab Verified', ar: 'استخلاص على البارد · مفحوص مخبرياً' },
    illustrationKey: 'sidr',
    inStock: true,
  },
  {
    id: 'honeycomb-jar',
    farmId: 'hameli',
    category: 'honey',
    name: { en: 'Raw Wild Sidr Honeycomb Jar', ar: 'عسل السدر البري بالشمع الطبيعي' },
    weight: { en: '450g Comb Jar', ar: 'عبوة بالشمع 450 جم' },
    description: {
      en: 'Hand-cut golden beeswax comb submerged in raw Hameem Sidr honey straight from the hive.',
      ar: 'أقراص شمع العسل الذهبية المقطوعة يدوياً والمغمورة بعسل سدر حميم الخام.',
    },
    priceAed: 140,
    originNote: { en: 'Unheated Hive Cut · Single Apiary', ar: 'شمع طبيعي خام · منحل واحد' },
    illustrationKey: 'honeycomb',
    inStock: true,
  },
  {
    id: 'dabbas-fard-3kg',
    farmId: 'qubaisi',
    category: 'dates',
    name: { en: 'Dabbas & Fard Heritage Assortment', ar: 'تشكيلة تمور الدباس والفرض' },
    weight: { en: '3kg Crate', ar: 'صندوق 3 كجم' },
    description: {
      en: 'Liwa’s signature honey-toned Dabbas paired with firm mahogany Fard dates for Majlis hospitality.',
      ar: 'تمور الدباس الذهبية المشهورة في ليوا مع تمر الفرض الداكن الأصيل لضيافة المجلس.',
    },
    priceAed: 110,
    originNote: { en: 'Sun-Cured · Family Crate', ar: 'تجفيف شمسي · صندوق عائلي' },
    illustrationKey: 'dabbas',
    inStock: true,
  },
  {
    id: 'sun-dried-rutab-2kg',
    farmId: 'qubaisi',
    category: 'dates',
    name: { en: 'Sun-Dried Liwa Rutab', ar: 'رطب ليوا المجفف تحت الشمس' },
    weight: { en: '2kg Box', ar: 'صندوق 2 كجم' },
    description: {
      en: 'Delicate half-ripe Rutab carefully sun-dried to lock in juicy honey texture year-round.',
      ar: 'رطب طازج مجفف بعناية تحت شمس ليوا ليحافظ على قوامه الطري طوال العام.',
    },
    priceAed: 75,
    originNote: { en: 'Chilled Pack · Oasis Harvest', ar: 'تغليف مبرد · حصاد الواحة' },
    illustrationKey: 'rutab',
    inStock: true,
  },
  {
    id: 'arabic-gahwa-500g',
    farmId: 'muhairi',
    category: 'coffee-spices',
    name: { en: 'Arabic Gahwa Blend with Liwa Cardamom', ar: 'قهوة عربية فاخرة بهيل ليوا' },
    weight: { en: '500g Pouch', ar: 'عبوة 500 جم' },
    description: {
      en: 'Traditional light-amber Emirati roast freshly blended with crushed green cardamom and saffron hint.',
      ar: 'قهوة إماراتية شقراء محمصة طازجاً ومخلوطة بالهيل الأخضر ورشة زعفران.',
    },
    priceAed: 65,
    originNote: { en: 'Freshly Roasted · Majlis Grade', ar: 'تحميص طازج · درجة المجلس' },
    illustrationKey: 'gahwa',
    inStock: true,
  },
  {
    id: 'khenaizi-lulu-2kg',
    farmId: 'dhaheri',
    category: 'dates',
    name: { en: 'Organic Khenaizi & Lulu Dates', ar: 'تمور خنيزي ولولو عضوية' },
    weight: { en: '2kg Box', ar: 'صندوق 2 كجم' },
    description: {
      en: 'Certified organic deep-ruby Khenaizi paired with round caramel-sweet Lulu dates from Arada.',
      ar: 'تمور خنيزي حمراء داكنة مع تمور لولو الدائرية الحلوة من مزارع عرادة العضوية.',
    },
    priceAed: 90,
    originNote: { en: 'Certified Organic · Zero Sprays', ar: 'عضوي معتمد · بدون مبيدات' },
    illustrationKey: 'khenaizi',
    inStock: true,
  },
  {
    id: 'bezar-chutney-set',
    farmId: 'ketbi',
    category: 'coffee-spices',
    name: { en: 'Homemade Emirati Bezars & Date Chutney Set', ar: 'مجموعة البزار الإماراتي وصلصة التمر' },
    weight: { en: '2-Jar Gift Set', ar: 'طقم عبوتين' },
    description: {
      en: 'Stone-ground traditional Emirati Bezar spice blend paired with tangy spiced Liwa date chutney.',
      ar: 'بزار إماراتي مطحون منزلياً مع صلصة التمر المتبلة لإثراء أطباقكم التراثية.',
    },
    priceAed: 70,
    originNote: { en: "Women's Collective · Handmade", ar: 'تجمع نسائي · صنع يدوي' },
    illustrationKey: 'bezar',
    inStock: true,
  },
  {
    id: 'almond-pistachio-dates',
    farmId: 'suwaidi',
    category: 'dates',
    name: { en: 'Luxury Almond & Pistachio Stuffed Dates', ar: 'تمور فاخرة محشوة باللوز والفستق' },
    weight: { en: '1.5kg Presentation Box', ar: 'علبة فاخرة 1.5 كجم' },
    description: {
      en: 'Plump Hameem dates filled with crunchy roasted almonds and whole emerald pistachios.',
      ar: 'تمور حميم الفاخرة محشوة بحبات اللوز المحمص والفستق الحلبي الكامل.',
    },
    priceAed: 120,
    originNote: { en: 'Luxury Gifting · Roasted Nuts', ar: 'هدايا فاخرة · مكسرات محمصة' },
    illustrationKey: 'almond-dates',
    inStock: true,
  },
  {
    id: 'maamoul-rangina-box',
    farmId: 'neyadi',
    category: 'home-crafts',
    name: { en: 'Traditional Date Maamoul & Rangina Box', ar: 'علبة معمول التمر والرنجينة التراثية' },
    weight: { en: 'Assorted Pastry Box', ar: 'صندوق حلويات مشكّل' },
    description: {
      en: 'Melt-in-mouth Liwa date Maamoul biscuits paired with warm spiced-flour Rangina.',
      ar: 'معمول التمر الهش مع حلوى الرنجينة الإماراتية الدافئة بالهيل والقرفة.',
    },
    priceAed: 80,
    originNote: { en: 'Freshly Baked · Pure Ghee', ar: 'مخبوز طازجاً · سمن بلدي' },
    illustrationKey: 'maamoul',
    inStock: true,
  },
  {
    id: 'samar-honey-500g',
    farmId: 'marri',
    category: 'honey',
    name: { en: 'Wild Samar Blossom Honey', ar: 'عسل زهر السمر البري' },
    weight: { en: '500g Jar', ar: 'عبوة 500 جم' },
    description: {
      en: 'Dark, mineral-rich wild Samar blossom honey harvested from Al Dhafra desert acacia groves.',
      ar: 'عسل سمر بري داكن غني بالمعادن يُجنى من أشجار السمر والغاف في صحراء الظفرة.',
    },
    priceAed: 160,
    originNote: { en: 'Raw Desert Harvest · Unfiltered', ar: 'حصاد صحراوي خام · غير مفلتر' },
    illustrationKey: 'samar',
    inStock: true,
  },
];

export const EMIRATES: EmirateSchedule[] = [
  {
    id: 'abu-dhabi',
    name: { en: 'Abu Dhabi', ar: 'أبوظبي' },
    deliveryWeekday: 2,
    vanRunLabel: {
      en: 'Tuesday Weekly Van – Flat 25 AED',
      ar: 'شاحنة الثلاثاء الأسبوعية – 25 د.إ ثابتة',
    },
    routeLabel: { en: 'Al Dhafra Direct Express', ar: 'خط الظفرة المباشر' },
  },
  {
    id: 'dubai',
    name: { en: 'Dubai', ar: 'دبي' },
    deliveryWeekday: 3,
    vanRunLabel: {
      en: 'Wednesday Weekly Van – Flat 25 AED',
      ar: 'شاحنة الأربعاء الأسبوعية – 25 د.إ ثابتة',
    },
    routeLabel: { en: 'Mid-Week Cold-Chain Pool', ar: 'رحلة منتصف الأسبوع المبردة' },
  },
  {
    id: 'sharjah',
    name: { en: 'Sharjah', ar: 'الشارقة' },
    deliveryWeekday: 3,
    vanRunLabel: {
      en: 'Wednesday Weekly Van – Flat 25 AED',
      ar: 'شاحنة الأربعاء الأسبوعية – 25 د.إ ثابتة',
    },
    routeLabel: { en: 'Mid-Week Cold-Chain Pool', ar: 'رحلة منتصف الأسبوع المبردة' },
  },
  {
    id: 'ajman',
    name: { en: 'Ajman', ar: 'عجمان' },
    deliveryWeekday: 3,
    vanRunLabel: {
      en: 'Wednesday Weekly Van – Flat 25 AED',
      ar: 'شاحنة الأربعاء الأسبوعية – 25 د.إ ثابتة',
    },
    routeLabel: { en: 'Mid-Week Cold-Chain Pool', ar: 'رحلة منتصف الأسبوع المبردة' },
  },
  {
    id: 'uaq',
    name: { en: 'Umm Al Quwain', ar: 'أم القيوين' },
    deliveryWeekday: 4,
    vanRunLabel: {
      en: 'Thursday Weekly Van – Flat 25 AED',
      ar: 'شاحنة الخميس الأسبوعية – 25 د.إ ثابتة',
    },
    routeLabel: { en: 'Northern Emirates Pool', ar: 'رحلة الإمارات الشمالية المجمعة' },
  },
  {
    id: 'rak',
    name: { en: 'Ras Al Khaimah', ar: 'رأس الخيمة' },
    deliveryWeekday: 4,
    vanRunLabel: {
      en: 'Thursday Weekly Van – Flat 25 AED',
      ar: 'شاحنة الخميس الأسبوعية – 25 د.إ ثابتة',
    },
    routeLabel: { en: 'Northern Emirates Pool', ar: 'رحلة الإمارات الشمالية المجمعة' },
  },
  {
    id: 'fujairah',
    name: { en: 'Fujairah', ar: 'الفجيرة' },
    deliveryWeekday: 4,
    vanRunLabel: {
      en: 'Thursday Weekly Van – Flat 25 AED',
      ar: 'شاحنة الخميس الأسبوعية – 25 د.إ ثابتة',
    },
    routeLabel: { en: 'East Coast & Northern Pool', ar: 'رحلة الساحل الشرقي المجمعة' },
  },
];

export const FLAT_SHIPPING_AED = 25;
export const PALM_ADOPTION_PRICE_AED = 350;

export function getNextConsolidatedDeliveryDate(
  weekday: number,
  lang: Language
): string {
  const now = new Date();
  const currentDay = now.getDay();
  let daysAhead = (weekday - currentDay + 7) % 7;
  if (daysAhead <= 1) {
    daysAhead += 7;
  }
  const target = new Date(now);
  target.setDate(now.getDate() + daysAhead);
  return target.toLocaleDateString(lang === 'ar' ? 'ar-AE' : 'en-AE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export const SEED_INCOMING_ORDERS: IncomingFarmerOrder[] = [
  {
    orderId: 'LHL-1039',
    customerName: 'Noura Al Dhaheri',
    customerPhone: '+971 50 618 2241',
    emirateId: 'abu-dhabi',
    deliveryAddress: 'Al Mushrif, Street 14, Villa 22',
    vanRunLabel: {
      en: 'Tuesday Weekly Van – Flat 25 AED',
      ar: 'شاحنة الثلاثاء الأسبوعية – 25 د.إ ثابتة',
    },
    deliveryDateEn: getNextConsolidatedDeliveryDate(2, 'en'),
    deliveryDateAr: getNextConsolidatedDeliveryDate(2, 'ar'),
    items: [
      {
        key: 'khalas-2kg__once',
        type: 'product',
        productId: 'khalas-2kg',
        farmId: 'mazrouei',
        title: { en: 'Award-Winning Khalas Dates', ar: 'تمر خلاص ليوا الفاخر' },
        subtitle: {
          en: 'Al Mazrouei Oasis Farm · 2kg Box',
          ar: 'مزرعة واحة المزروعي · صندوق 2 كجم',
        },
        unitPriceAed: 85,
        quantity: 2,
      },
    ],
    subtotalAed: 170,
    shippingAed: 25,
    totalAed: 195,
    status: 'pending',
  },
  {
    orderId: 'LHL-1038',
    customerName: 'Hamad Al Ketbi',
    customerPhone: '+971 55 894 1107',
    emirateId: 'dubai',
    deliveryAddress: 'Jumeirah 2, Al Wasl Road, Villa 9',
    vanRunLabel: {
      en: 'Wednesday Weekly Van – Flat 25 AED',
      ar: 'شاحنة الأربعاء الأسبوعية – 25 د.إ ثابتة',
    },
    deliveryDateEn: getNextConsolidatedDeliveryDate(3, 'en'),
    deliveryDateAr: getNextConsolidatedDeliveryDate(3, 'ar'),
    items: [
      {
        key: 'sidr-honey-500g__once',
        type: 'product',
        productId: 'sidr-honey-500g',
        farmId: 'hameli',
        title: { en: 'Pure Raw Liwa Sidr Honey', ar: 'عسل سدر ليوا البري الخام' },
        subtitle: {
          en: 'Al Dhafra Wild Sidr Apiary · 500g Jar',
          ar: 'مناحل سدر الظفرة · عبوة 500 جم',
        },
        unitPriceAed: 180,
        quantity: 1,
      },
      {
        key: 'arabic-gahwa-500g__once',
        type: 'product',
        productId: 'arabic-gahwa-500g',
        farmId: 'muhairi',
        title: {
          en: 'Arabic Gahwa Blend with Liwa Cardamom',
          ar: 'قهوة عربية فاخرة بهيل ليوا',
        },
        subtitle: {
          en: 'Qasr Al Sarab Desert Roastery · 500g Pouch',
          ar: 'محمصة قصر السراب · عبوة 500 جم',
        },
        unitPriceAed: 65,
        quantity: 1,
      },
    ],
    subtotalAed: 245,
    shippingAed: 25,
    totalAed: 270,
    status: 'packed',
  },
];

export function generateTreeId(sponsorName: string, farmId: FarmId): string {
  const clean = (sponsorName || 'LIWA').trim().toUpperCase();
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) % 90;
  }
  const farmOffset = farmId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 70;
  const num = ((hash + farmOffset) % 89) + 10;
  return `#LIWA-2026-${num}`;
}

export function formatAed(amount: number, lang: Language): string {
  const rounded = Math.round(amount * 100) / 100;
  const numStr = Number.isInteger(rounded) ? rounded.toString() : rounded.toFixed(2);
  return lang === 'ar' ? `${numStr} د.إ` : `${numStr} AED`;
}

export const STORE_CATEGORIES: { id: 'all' | ProductCategory; label: BilingualText }[] = [
  { id: 'all', label: { en: 'All', ar: 'الكل' } },
  { id: 'dates', label: { en: 'Dates', ar: 'التمور' } },
  { id: 'honey', label: { en: 'Honey', ar: 'العسل' } },
  { id: 'home-crafts', label: { en: 'Home Crafts', ar: 'الحرف المنزلية' } },
  { id: 'coffee-spices', label: { en: 'Coffee & Spices', ar: 'القهوة والبهارات' } },
];

export const UI_COPY = {
  brandTitle: {
    en: 'Liwa Harvest Link',
    ar: 'رابط حصاد ليوا',
  },
  nav: {
    farmers: { en: 'Leading Farmers', ar: 'أبرز المزارعين' },
    store: { en: 'Harvest Store', ar: 'متجر الحصاد' },
    adopt: { en: 'Adopt-a-Palm', ar: 'تبنَّ نخلة' },
    corporate: { en: 'Corporate Gifts', ar: 'هدايا الشركات' },
    qr: { en: 'Festival QR Card', ar: 'بطاقة المهرجان' },
  },
  bottomNav: {
    farms: { en: 'Farms', ar: 'المزارع' },
    store: { en: 'Store', ar: 'المتجر' },
    adopt: { en: 'Adopt', ar: 'تبنّي' },
    gifts: { en: 'Gifts', ar: 'الهدايا' },
    qr: { en: 'QR', ar: 'الرمز' },
  },
  cartLabel: {
    en: 'Basket',
    ar: 'السلة',
  },
  hero: {
    kicker: {
      en: 'Al Dhafra · Liwa Date Festival & Liwa International Festival',
      ar: 'الظفرة · مهرجان ليوا للرطب ومهرجان ليوا الدولي',
    },
    headline: {
      en: 'From Liwa’s Summer Dunes to Your Table All Year Round',
      ar: 'من واحات ليوا وكثبان الظفرة إلى مائدتكم طوال العام',
    },
    subheadline: {
      en: 'Order directly from 10 award-winning Al Dhafra family farms and crafters with pooled weekly UAE delivery and instant Arabic WhatsApp farm dispatch.',
      ar: 'اطلب مباشرة من 10 مزارع وحرفيين من عائلات الظفرة مع توصيل أسبوعي مجمّع لجميع الإمارات وإشعار فوري للمزارع بالواتساب.',
    },
    primaryCta: {
      en: 'Explore Harvest Store',
      ar: 'تصفح متجر الحصاد',
    },
    secondaryCta: {
      en: 'Meet the 10 Farms',
      ar: 'تعرّف على المزارع العشر',
    },
    provenanceItems: [
      {
        en: '10 Verified Al Dhafra Farms & Crafters',
        ar: '10 مزارع وحرفيين معتمدين بالظفرة',
      },
      {
        en: 'Flat 25 AED Weekly UAE Cold-Chain',
        ar: 'توصيل أسبوعي مجمّع بـ 25 د.إ فقط',
      },
      {
        en: 'Zero-App Farmer WhatsApp Dispatch',
        ar: 'تذاكر طلب بالعربية لواتساب المزارع',
      },
    ],
  },
  farmersSection: {
    kicker: {
      en: 'Al Dhafra Heritage Growers & Crafters',
      ar: 'رواد الزراعة والحرف في الظفرة',
    },
    title: {
      en: 'Meet Our 10 Leading Liwa Farms',
      ar: 'تعرّف على أبرز 10 مزارع وحرفيين في ليوا',
    },
    subtitle: {
      en: 'Swipe or browse our family oases, wild Sidr apiaries, spice collectives, and traditional bakeries across Al Dhafra.',
      ar: 'اسحب للتنقل أو استعرض واحات العائلات ومناحل السدر وتجمعات البهارات والمخابز التراثية في الظفرة.',
    },
    specialtyLabel: {
      en: 'Specialty',
      ar: 'التخصص',
    },
    shopBtn: {
      en: "Shop Farmer's Harvest",
      ar: 'تسوق حصاد المزرعة',
    },
    viewAllBtn: {
      en: 'View All 10 Farms',
      ar: 'عرض جميع المزارع العشر',
    },
    carouselViewBtn: {
      en: 'Swipe View',
      ar: 'عرض السحب',
    },
  },
  storeSection: {
    kicker: {
      en: 'Direct Oasis Marketplace',
      ar: 'سوق الواحات المباشر',
    },
    title: {
      en: 'Harvest Store & Subscriptions',
      ar: 'متجر الحصاد والاشتراكات الموسمية',
    },
    subtitle: {
      en: 'Freshly packed in Al Dhafra. Search by item or farm, filter by category, or subscribe seasonally to save 15%.',
      ar: 'يُعبأ طازجاً في الظفرة. ابحث عن المنتج أو المزرعة، صفِّ حسب الفئة، أو اشترك موسمياً ووفر 15%.',
    },
    searchPlaceholder: {
      en: 'Search Khalas, Sidr honey, Gahwa, farms...',
      ar: 'ابحث عن الخلاص، عسل السدر، القهوة، المزارع...',
    },
    allFilter: {
      en: 'All Farms',
      ar: 'جميع المزارع',
    },
    oneTime: {
      en: 'One-Time Order',
      ar: 'طلب لمرة واحدة',
    },
    subscription: {
      en: 'Seasonal Subscription (Save 15%)',
      ar: 'اشتراك موسمي (وفر 15%)',
    },
    addToBasket: {
      en: 'Add to Basket',
      ar: 'أضف إلى السلة',
    },
    addedFeedback: {
      en: 'Added to Basket',
      ar: 'تمت الإضافة للسلة',
    },
    outOfStock: {
      en: 'Sold Out · Next Harvest Soon',
      ar: 'نفذت الكمية · يتوفر قريباً',
    },
  },
  adoptSection: {
    kicker: {
      en: 'Annual Oasis Patronage',
      ar: 'رعاية النخيل السنوية',
    },
    title: {
      en: 'Adopt-a-Palm in Liwa',
      ar: 'تبنَّ نخلة في ليوا',
    },
    subtitle: {
      en: 'Sponsor a living Khalas or Dabbas palm tree at any of our 10 Al Dhafra family farms for 350 AED/year and receive its summer harvest.',
      ar: 'اكفل نخلة خلاص أو دباس حقيقية في أي من مزارع الظفرة العشر مقابل 350 د.إ سنوياً واحصل على حصادها الصيفي.',
    },
    sponsorLabel: {
      en: 'Sponsor / Family Name',
      ar: 'اسم الراعي أو العائلة',
    },
    sponsorPlaceholder: {
      en: 'e.g., Al Nahyan Family or Sara Ahmed',
      ar: 'مثال: عائلة المزروعي أو سارة أحمد',
    },
    farmLabel: {
      en: 'Select Liwa Host Farm (10 Farms)',
      ar: 'اختر المزرعة المضيفة في ليوا (10 مزارع)',
    },
    cultivarLabel: {
      en: 'Choose Palm Cultivar',
      ar: 'اختر صنف النخلة',
    },
    khalasOption: {
      en: 'Khalas Palm (Amber Caramel)',
      ar: 'نخلة خلاص (كهرمانية فاخرة)',
    },
    dabbasOption: {
      en: 'Dabbas Palm (Liwa Heritage)',
      ar: 'نخلة دباس (تراث ليوا الأصيل)',
    },
    adoptBtn: {
      en: 'Adopt Tree & Add to Basket · 350 AED/yr',
      ar: 'تبنَّ النخلة وأضف للسلة · 350 د.إ/سنوياً',
    },
    certHeader: {
      en: 'Official Oasis Sponsorship Certificate',
      ar: 'شهادة رعاية نخلة رسمية من واحات ليوا',
    },
    certSub: {
      en: 'Al Dhafra Agricultural Heritage Registry',
      ar: 'سجل التراث الزراعي في الظفرة',
    },
    certPresentedTo: {
      en: 'Proudly Sponsored By',
      ar: 'برعاية كريمة من',
    },
    certDefaultName: {
      en: 'Your Name / Family Name',
      ar: 'اسمك أو اسم العائلة',
    },
    certTreeId: {
      en: 'Registered Tree ID',
      ar: 'رقم النخلة المسجّل',
    },
    certHostFarm: {
      en: 'Host Family Farm',
      ar: 'المزرعة المضيفة',
    },
    certPerk: {
      en: 'Includes 5kg fresh harvest delivery from your tree every summer.',
      ar: 'يشمل توصيل 5 كجم من الحصاد الطازج من نخلتك كل صيف.',
    },
  },
  qrSection: {
    kicker: {
      en: 'Zero-Friction Festival Onboarding',
      ar: 'ربط فوري لزوار المهرجانات',
    },
    title: {
      en: 'Festival QR Stall Card Generator',
      ar: 'مولّد بطاقة رمز المهرجان للمزارع',
    },
    subtitle: {
      en: 'Any of our 10 Al Dhafra farms at the Liwa Date Festival or Liwa International Festival can generate a ready-to-print booth card.',
      ar: 'يمكن لأي من المزارع العشر في مهرجان ليوا للرطب ومهرجان ليوا الدولي إنشاء بطاقة منصة جاهزة للطباعة.',
    },
    selectFarm: {
      en: 'Select Farm to Generate Stall Card',
      ar: 'اختر المزرعة لإنشاء بطاقة المنصة',
    },
    printBtn: {
      en: 'Print Booth Card',
      ar: 'طباعة بطاقة المنصة',
    },
    testScanBtn: {
      en: 'Simulate Customer Scan',
      ar: 'معاينة مسح العميل للرمز',
    },
    boothLabel: {
      en: 'Official Festival Booth Card',
      ar: 'بطاقة منصة المهرجان الرسمية',
    },
    ctaEn: 'Scan to Reorder Our Liwa Harvest All Year',
    ctaAr: 'امسح الرمز لطلب حصادنا طوال العام',
  },
  corporateSection: {
    kicker: {
      en: 'B2B Emirates Concierge',
      ar: 'خدمات الشركات والمؤسسات',
    },
    title: {
      en: 'Corporate & Diplomatic Gifting Portal',
      ar: 'بوابة هدايا الشركات والمناسبات الوطنية',
    },
    subtitle: {
      en: 'Reserve bespoke Al Dhafra date, Sidr honey & Arabic Gahwa hampers for Ramadan, Eid, and UAE National Day.',
      ar: 'احجز سلال التمور الفاخرة وعسل السدر والقهوة العربية لرمضان والعيد واليوم الوطني بتغليف مخصص بشعاركم.',
    },
    companyLabel: {
      en: 'Company / Organization Name',
      ar: 'اسم الشركة أو الجهة',
    },
    companyPlaceholder: {
      en: 'e.g., Abu Dhabi Cultural Foundation',
      ar: 'مثال: مؤسسة أبوظبي الثقافية',
    },
    quantityLabel: {
      en: 'Box Quantity Tier',
      ar: 'فئة الكمية المطلوبة',
    },
    occasionLabel: {
      en: 'Gifting Occasion',
      ar: 'المناسبة',
    },
    emirateLabel: {
      en: 'Delivery Emirate',
      ar: 'إمارة التوصيل',
    },
    submitBtn: {
      en: 'Request Corporate Quote & Reserve',
      ar: 'طلب عرض سعر وحجز مبدئي',
    },
    estimateLabel: {
      en: 'Estimated Corporate Total',
      ar: 'التكلفة التقديرية للشركات',
    },
  },
  cart: {
    title: { en: 'Your Liwa Harvest Basket', ar: 'سلة حصاد ليوا' },
    emptyTitle: { en: 'Your basket is empty', ar: 'سلتك فارغة حالياً' },
    emptyBody: {
      en: 'Add fresh Liwa dates, wild Sidr honey, Arabic Gahwa, or adopt a heritage palm tree.',
      ar: 'أضف تمور ليوا الطازجة أو عسل السدر البري أو القهوة العربية أو تبنَّ نخلة تراثية.',
    },
    checkoutHeading: {
      en: 'UAE Delivery & Checkout Details',
      ar: 'بيانات التوصيل وإتمام الطلب',
    },
    emirateSelect: { en: 'Emirate', ar: 'الإمارة' },
    pooledTitle: {
      en: 'Next Pooled Delivery Run',
      ar: 'رحلة التوصيل المجمّعة القادمة',
    },
    pooledExplain: {
      en: 'Pooled cold-chain vans depart Liwa weekly per Emirate corridor, keeping shipping at a flat 25 AED.',
      ar: 'تنطلق شاحنات التبريد المجمّعة أسبوعياً من ليوا لكل إمارة مما يثبّت رسوم التوصيل عند 25 د.إ.',
    },
    customerName: { en: 'Customer Full Name', ar: 'الاسم الكامل للعميل' },
    customerPhone: { en: 'UAE Phone Number (+971...)', ar: 'رقم الهاتف الإماراتي (+971...)' },
    deliveryAddress: {
      en: 'Street / Area Delivery Address',
      ar: 'عنوان التوصيل (الشارع / المنطقة)',
    },
    subtotal: { en: 'Harvest Subtotal', ar: 'مجموع الحصاد' },
    shipping: { en: 'Pooled UAE Courier', ar: 'الشحن المجمّع للإمارات' },
    total: { en: 'Total Due', ar: 'الإجمالي المستحق' },
    placeOrder: { en: 'Confirm Order', ar: 'تأكيد الطلب' },
  },
  farmerView: {
    kicker: {
      en: 'Al Dhafra Grower Dispatch Board',
      ar: 'لوحة تجهيز مزارعي الظفرة',
    },
    title: {
      en: 'Incoming Orders for Weekly Pickup',
      ar: 'الطلبات الواردة للاستلام والتوصيل الأسبوعي',
    },
    subtitle: {
      en: 'Manage your harvest stock, add new items to the storefront, and pack live customer orders for the weekly van.',
      ar: 'أدر توفر منتجاتك، أضف منتجات جديدة للمتجر، وجهّز طلبات العملاء الحية لشاحنة التوصيل الأسبوعية.',
    },
    markPacked: { en: 'Mark as Packed', ar: 'تأكيد التجهيز للشحن' },
    packedReady: { en: 'Packed & Ready for Van', ar: 'تم التجهيز وجاهز للشاحنة' },
    pendingStatus: { en: 'Awaiting Packing', ar: 'بانتظار التجهيز' },
  },
  confirmation: {
    title: {
      en: 'Order Confirmed · Sent to Al Dhafra Farm',
      ar: 'تم تأكيد الطلب · أُرسل إلى مزرعة الظفرة',
    },
    subtitle: {
      en: 'Your order receipt is ready alongside the live Arabic WhatsApp ticket sent to the grower for weekly pickup.',
      ar: 'إيصال طلبك جاهز بجانب تذكرة الواتساب العربية المرسلة تلقائياً للمزارع للتجهيز الأسبوعي.',
    },
    receiptTitle: {
      en: 'Order Confirmation Receipt',
      ar: 'إيصال تأكيد الطلب',
    },
    whatsappTitle: {
      en: 'Live Farmer WhatsApp Alert Preview',
      ar: 'معاينة رسالة واتساب المزارع المباشرة',
    },
    closeBtn: {
      en: 'Continue Browsing Harvests',
      ar: 'مواصلة تصفح الحصاد',
    },
  },
};
