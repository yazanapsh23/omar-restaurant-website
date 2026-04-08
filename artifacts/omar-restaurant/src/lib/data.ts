export type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: string;
};

export const menuCategories = [
  { id: "shawarma", name: "شاورما" },
  { id: "snack", name: "سناك" },
  { id: "broasted", name: "بروستد" },
  { id: "sides", name: "أطباق جانبية" },
];

export const menuData: MenuItem[] = [
  // Shawarma
  { id: "sh-1", name: "ساندويش صغير", price: 0.60, category: "shawarma" },
  { id: "sh-2", name: "ساندويش كبير", price: 1.10, category: "shawarma" },
  { id: "sh-3", name: "ساندويش زواتي", price: 1.25, category: "shawarma" },
  { id: "sh-4", name: "ساندويش فرنسي", price: 1.35, category: "shawarma" },
  { id: "sh-5", name: "وجبة عادي", price: 2.00, category: "shawarma" },
  { id: "sh-6", name: "وجبة سوبر", price: 2.60, category: "shawarma" },
  { id: "sh-7", name: "وجبة دبل", price: 3.00, category: "shawarma" },
  { id: "sh-8", name: "وجبة إيطالي", price: 3.50, category: "shawarma" },
  { id: "sh-9", name: "وجبة تريل", price: 4.00, category: "shawarma" },
  { id: "sh-10", name: "وجبة اكسترا", price: 6.00, category: "shawarma" },
  { id: "sh-11", name: "وجبة عائلي", price: 9.00, category: "shawarma" },

  // Snack
  { id: "sn-1", name: "ساندويش زنجر", price: 1.40, category: "snack" },
  { id: "sn-2", name: "وجبة زنجر", price: 2.00, category: "snack" },
  { id: "sn-3", name: "ساندويش فاهيتا", price: 1.40, category: "snack" },
  { id: "sn-4", name: "وجبة فاهيتا", price: 2.00, category: "snack" },
  { id: "sn-5", name: "ساندويش برغر لحم", price: 1.00, category: "snack" },
  { id: "sn-6", name: "وجبة برغر لحم", price: 1.75, category: "snack" },

  // Broasted
  { id: "br-1", name: "بروستد 4 قطع", price: 2.75, category: "broasted" },
  { id: "br-2", name: "بروستد 8 قطع", price: 5.00, category: "broasted" },
  { id: "br-3", name: "بروستد 12 قطع", price: 7.75, category: "broasted" },
  { id: "br-4", name: "بروستد 16 قطع", price: 10.00, category: "broasted" },

  // Sides
  { id: "sd-1", name: "ساندويش فلافل", price: 0.40, category: "sides" },
  { id: "sd-2", name: "حمص", price: 0.75, category: "sides" },
  { id: "sd-3", name: "فول", price: 0.75, category: "sides" },
  { id: "sd-4", name: "كبدة", price: 1.50, category: "sides" },
];

export const restaurantInfo = {
  name: "مطاعم عمر الزواتي",
  tagline: "طعم ما بتنساه — شاورما أصيلة، وجبات شهية، وضيافة من القلب",
  whatsapp: "962781110900",
  mapsLink: "https://maps.app.goo.gl/rPd4ienYKW178LwQ7",
  mapsEmbed: "https://www.google.com/maps?q=32.5568,35.8500&z=16&output=embed",
  logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663395851429/XyJBZ9rgRWdn39C6PvawGW/omar-logo_fc0d63a4.jpg",
};
