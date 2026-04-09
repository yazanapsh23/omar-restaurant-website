export type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: string;
  description?: string;
};

export const menuCategories = [
  { id: "shawarma", name: "شاورما" },
  { id: "snack", name: "سناك" },
  { id: "zawati", name: "وجبات الزواتي المميزة" },
  { id: "broasted", name: "بروستد" },
  { id: "grilled", name: "دجاج مشوي" },
  { id: "falaayat", name: "قلايات" },
  { id: "hummus", name: "حمص وفول" },
  { id: "pastries", name: "معجنات" },
  { id: "drinks", name: "مشروبات" },
  { id: "extras", name: "إضافات" },
];

export const menuData: MenuItem[] = [
  // ── شاورما ──
  { id: "sh-1",  name: "ساندويش صغير",   price: 0.60, category: "shawarma" },
  { id: "sh-2",  name: "ساندويش كبير",   price: 1.10, category: "shawarma" },
  { id: "sh-3",  name: "ساندويش زواتي",  price: 1.25, category: "shawarma" },
  { id: "sh-4",  name: "ساندويش فرنسي",  price: 1.35, category: "shawarma" },
  { id: "sh-5",  name: "وجبة عادي",      price: 2.00, category: "shawarma" },
  { id: "sh-6",  name: "وجبة سوبر",      price: 2.60, category: "shawarma" },
  { id: "sh-7",  name: "وجبة دبل",       price: 3.00, category: "shawarma" },
  { id: "sh-8",  name: "وجبة حلبي",      price: 3.50, category: "shawarma" },
  { id: "sh-9",  name: "وجبة إيطالي",    price: 3.50, category: "shawarma" },
  { id: "sh-10", name: "وجبة تربل",      price: 4.00, category: "shawarma" },
  { id: "sh-11", name: "وجبة اكسترا",    price: 6.00, category: "shawarma" },
  { id: "sh-12", name: "وجبة عائلي",     price: 9.00, category: "shawarma" },

  // ── سناك ──
  { id: "sn-1", name: "ساندويش زنجر",     price: 1.40, category: "snack" },
  { id: "sn-2", name: "وجبة زنجر",        price: 2.00, category: "snack" },
  { id: "sn-3", name: "ساندويش فاهيتا",   price: 1.40, category: "snack" },
  { id: "sn-4", name: "وجبة فاهيتا",      price: 2.00, category: "snack" },
  { id: "sn-5", name: "ساندويش برغر لحم", price: 1.00, category: "snack" },
  { id: "sn-6", name: "وجبة برغر لحم",    price: 2.00, category: "snack" },
  { id: "sn-7", name: "ساندويش اسكالوب",  price: 1.00, category: "snack" },
  { id: "sn-8", name: "وجبة اسكالوب",     price: 1.75, category: "snack" },

  // ── وجبات الزواتي المميزة ──
  { id: "zw-1", name: "وجبة زواتي عادي", price: 2.25, category: "zawati" },
  { id: "zw-2", name: "وجبة زواتي دبل",  price: 3.50, category: "zawati" },

  // ── بروستد ──
  { id: "br-1", name: "4 قطع بروستد",    price: 2.75,  category: "broasted", description: "بروستد + بطاطا + مايونيز + سلطة الذرة + خبز" },
  { id: "br-2", name: "8 قطع بروستد",    price: 5.00,  category: "broasted", description: "بروستد + بطاطا + مايونيز + سلطة الذرة + خبز" },
  { id: "br-3", name: "12 قطعة بروستد",  price: 7.75,  category: "broasted", description: "بروستد + بطاطا + مايونيز + سلطة الذرة + خبز" },
  { id: "br-4", name: "16 قطعة بروستد",  price: 10.00, category: "broasted", description: "بروستد + بطاطا + مايونيز + سلطة الذرة + خبز" },
  { id: "br-5", name: "20 قطعة بروستد",  price: 12.75, category: "broasted", description: "بروستد + بطاطا + مايونيز + سلطة الذرة + خبز" },

  // ── دجاج مشوي ──
  { id: "gr-1", name: "نص دجاجة شواي",      price: 2.75, category: "grilled", description: "بطاطا + مايونيز + مخلل + خبز + كاتشب" },
  { id: "gr-2", name: "دجاجة شواي كاملة",   price: 5.00, category: "grilled", description: "بطاطا + مايونيز + مخلل + خبز + كاتشب" },

  // ── قلايات ──
  { id: "fl-1", name: "مفركة",                   price: 1.00, category: "falaayat" },
  { id: "fl-2", name: "متبل",                    price: 1.00, category: "falaayat" },
  { id: "fl-3", name: "كبده",                    price: 1.50, category: "falaayat" },
  { id: "fl-4", name: "بيض",                     price: 1.00, category: "falaayat" },
  { id: "fl-5", name: "قلاية بندورة",            price: 1.00, category: "falaayat" },
  { id: "fl-6", name: "قلاية بندورة مع لحمة",   price: 1.50, category: "falaayat" },
  { id: "fl-7", name: "حمص مع لحمة",            price: 1.50, category: "falaayat" },
  { id: "fl-8", name: "حمص مع شاورما",           price: 3.00, category: "falaayat" },

  // ── حمص وفول ──
  { id: "hm-1",  name: "علبة حمص صغيرة",   price: 0.50, category: "hummus" },
  { id: "hm-2",  name: "علبة حمص كبيرة",   price: 1.00, category: "hummus" },
  { id: "hm-3",  name: "علبة فول صغيرة",   price: 0.50, category: "hummus" },
  { id: "hm-4",  name: "علبة فول كبيرة",   price: 1.00, category: "hummus" },
  { id: "hm-5",  name: "علبة مسبحة صغيرة", price: 0.50, category: "hummus" },
  { id: "hm-6",  name: "علبة مسبحة كبيرة", price: 1.00, category: "hummus" },
  { id: "hm-7",  name: "علبة متبل صغيرة",  price: 0.50, category: "hummus" },
  { id: "hm-8",  name: "علبة متبل كبيرة",  price: 1.00, category: "hummus" },
  { id: "hm-9",  name: "حمص مع شاورما",    price: 3.00, category: "hummus" },
  { id: "hm-10", name: "ساندويش فلافل",    price: 0.40, category: "hummus" },
  { id: "hm-11", name: "ساندويش فلافل كعك", price: 0.60, category: "hummus" },

  // ── معجنات ──
  { id: "pg-1", name: "معجنات صغيرة (حبة)", price: 0.25, category: "pastries" },
  { id: "pg-2", name: "كبة",                price: 0.25, category: "pastries" },
  { id: "pg-3", name: "مسخن",               price: 0.35, category: "pastries" },
  { id: "pg-4", name: "مناقيش زعتر",        price: 0.30, category: "pastries" },
  { id: "pg-5", name: "مناقيش كبير",        price: 0.50, category: "pastries" },
  { id: "pg-6", name: "بيتزا صغيرة",        price: 0.60, category: "pastries" },
  { id: "pg-7", name: "عرايس لحمة",         price: 0.60, category: "pastries" },

  // ── مشروبات ──
  { id: "dr-1", name: "عصير ماتريكس",      price: 0.30, category: "drinks" },
  { id: "dr-2", name: "مياه معدنية صغيرة", price: 0.25, category: "drinks" },
  { id: "dr-3", name: "مياه معدنية كبيرة", price: 0.35, category: "drinks" },

  // ── إضافات ──
  { id: "ex-1", name: "علبة بطاطا صغيرة", price: 0.60, category: "extras" },
  { id: "ex-2", name: "علبة بطاطا كبيرة", price: 1.25, category: "extras" },
  { id: "ex-3", name: "ساندويش بطاطا",    price: 0.60, category: "extras" },
  { id: "ex-4", name: "علبة مايونيز",     price: 0.25, category: "extras" },
  { id: "ex-5", name: "علبة مخلل",        price: 0.50, category: "extras" },
  { id: "ex-6", name: "سلطة الذرة",       price: 0.25, category: "extras" },
];

export const restaurantInfo = {
  name: "مطاعم عمر الزواتي",
  tagline: "طعم ما بتنساه — شاورما أصيلة، وجبات شهية، وضيافة من القلب",
  whatsapp: "962781110900",
  address: "الزرقاء - دوار الجيش، بجانب محامص أبو طافش",
  workingHours: "5:00 صباحاً — 2:00 فجراً (يومياً)",
  mapsLink: "https://maps.app.goo.gl/rPd4ienYKW178LwQ7",
  mapsEmbed: "https://www.google.com/maps?q=32.5568,35.8500&z=16&output=embed",
  logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663395851429/XyJBZ9rgRWdn39C6PvawGW/omar-logo_fc0d63a4.jpg",
};

export type DeliveryZone = {
  id: string;
  areas: string[];
  fee: number;
};

export const deliveryZones: DeliveryZone[] = [
  {
    id: "z1",
    fee: 1.00,
    areas: [
      "حي الحسين",
      "مستشفى قصر شبيب",
      "الوسط التجاري",
      "مثلث الوفا",
      "مستشفى الحكمة",
      "النزهة لغاية مسجد جعفر",
      "شارع الجيش",
      "مخابز جواد",
      "دوار الحاووز",
      "حي رمزي لغاية مسجد يونس",
      "حي معصوم نبع الفوار",
      "حي معصوم لغاية المقبرة",
      "المجمع الجديد",
      "المجمع القديم",
    ],
  },
  {
    id: "z2",
    fee: 1.50,
    areas: [
      "النزهة بعد مسجد جعفر",
      "حي رمزي لغاية مدرسة زينب",
      "الغويرية",
      "حي شاكر",
      "جناعة",
      "حي الإسكان",
      "حي الأمير محمد",
      "دوار الدلة",
      "دوار أبو راتب",
      "حي معصوم بعد الدوار",
      "نادي الضباط",
      "ضاحية الأميرة سلمى",
      "حي معصوم الجبل الأول والثاني",
      "مدينة الشرق 1+2+3",
      "الزرقاء الجديدة - ش 16",
      "الزرقاء الجديدة - ش 26",
      "الزرقاء الجديدة - ش 36",
    ],
  },
  {
    id: "z3",
    fee: 2.00,
    areas: [
      "البتراوي",
      "شارع المصفاة",
      "وادي الحجر",
      "جبل طارق",
      "دوار خميس",
      "جبل الأميرة رحمة",
      "الجبل الأبيض",
      "جبل الأمير حمزة",
      "الأوتوستراد لغاية مرايا",
    ],
  },
  {
    id: "z4",
    fee: 2.50,
    areas: [
      "شارع الكرامة",
      "جبل المغير",
      "دوار بادي",
      "المار يوسف",
      "المسامير",
      "حي رسالن",
      "حي المصفاة",
      "حي الجندي",
      "سجن بيرين",
      "جبل الأمير حسن",
      "ضاحية الأميرة هيا",
      "مستشفى الحكومي",
      "حي الجبر",
      "شومر",
      "حي الجنينة",
      "حي القمر",
      "كلية قرطبة",
      "ضاحية مكة",
      "إنارة الشرطة العسكرية",
    ],
  },
  {
    id: "z5",
    fee: 3.00,
    areas: [
      "ضاحية الأميرة إيمان (الإسكان العسكري - مركز)",
      "تدريب المرأة",
      "ضاحية المدينة المنورة",
      "مدينة المجد",
      "معامل الطوب",
      "حي الأحمد",
      "عوجان",
      "حي الظاهرية",
      "شارع 30",
    ],
  },
  {
    id: "z6",
    fee: 3.50,
    areas: [
      "التطوير الحضري",
      "إسكان الأمير طالل",
      "حي المصانع",
      "حي نصار",
      "جامعة الزرقاء الخاصة",
      "كازية شريم",
    ],
  },
  {
    id: "z7",
    fee: 4.00,
    areas: [
      "الرصيفة",
      "مستشفى الأمير فيصل",
      "الهاشمية",
      "أبو الزيغان",
      "السخنة",
      "حي القادسية",
      "الجبل الشمالي",
      "الجامعة الهاشمية",
    ],
  },
  {
    id: "z8",
    fee: 5.00,
    areas: [
      "المنطقة الحرة",
      "وادي العش",
      "القنيوي",
      "دوقرا (حسب الموقع)",
      "الرحيل (حسب الموقع)",
      "وادي الحجر (حسب الموقع)",
      "مناطق أخرى حسب الموقع",
    ],
  },
];

export type Offer = {
  id: string;
  title: string;
  description: string;
  originalPrice?: number;
  offerPrice: number;
  badge?: string;
  emoji: string;
};

export const offersData: Offer[] = [
  {
    id: "of-3",
    title: "عرض البروستد",
    description: "6 قطع بروستد + علبة بطاطا كبيرة + صلصة",
    originalPrice: 5.5,
    offerPrice: 4.5,
    badge: "عرض خاص",
    emoji: "🍗",
  },
];
