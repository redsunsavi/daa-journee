import { img } from "./images";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: "women-bottom" | "women-top" | "kids-top" | "accessories";
  sizes: string[];
  colors: { name: string; hex: string }[];
  images: string[];
  description: string;
  composition: string;
  isNew?: boolean;
  vibe?: string[];
};

const sizes = ["XS", "S", "M", "L", "XL"];
const kidsSizes = ["104", "110", "116", "122", "128"];
const accSizes = ["one size"];

const palettes = {
  neutral: [
    { name: "Молочный", hex: "#F1ECDF" },
    { name: "Графит", hex: "#2D2D2D" }
  ],
  warm: [
    { name: "Карамель", hex: "#C4A580" },
    { name: "Шоколад", hex: "#5A3A22" }
  ],
  cool: [
    { name: "Сталь", hex: "#7A8B95" },
    { name: "Чёрный", hex: "#0F0F0F" }
  ]
};

export const PRODUCTS: Product[] = [
  // women-bottom
  {
    id: "p01",
    slug: "wide-trousers-cream",
    name: "Свободные брюки палаццо",
    price: 8900,
    category: "women-bottom",
    sizes,
    colors: palettes.neutral,
    images: [img("p01a", 900, 1200), img("p01b", 900, 1200)],
    description: "Брюки прямого силуэта из плотной вискозной ткани. Высокая посадка.",
    composition: "Вискоза 78%, лён 22%",
    isNew: true,
    vibe: ["minimal", "office-casual"]
  },
  {
    id: "p02",
    slug: "denim-straight",
    name: "Джинсы прямого кроя",
    price: 6700,
    category: "women-bottom",
    sizes,
    colors: palettes.cool,
    images: [img("p02a", 900, 1200), img("p02b", 900, 1200)],
    description: "Классические джинсы из плотного денима. Несезонная база гардероба.",
    composition: "Хлопок 99%, эластан 1%",
    vibe: ["casual", "everyday"]
  },
  {
    id: "p03",
    slug: "midi-skirt-wool",
    name: "Юбка-миди шерстяная",
    price: 7400,
    category: "women-bottom",
    sizes,
    colors: palettes.warm,
    images: [img("p03a", 900, 1200), img("p03b", 900, 1200)],
    description: "Юбка миди А-силуэта из шерсти мериноса. Подкладка вискоза.",
    composition: "Шерсть 90%, полиамид 10%",
    isNew: true,
    vibe: ["romantic", "office-casual"]
  },
  {
    id: "p04",
    slug: "shorts-tailored",
    name: "Шорты бермуды",
    price: 5400,
    category: "women-bottom",
    sizes,
    colors: palettes.neutral,
    images: [img("p04a", 900, 1200), img("p04b", 900, 1200)],
    description: "Удлинённые шорты с защипами и стрелками. Костюмная ткань.",
    composition: "Вискоза 65%, полиэстер 35%",
    vibe: ["minimal", "summer"]
  },
  {
    id: "p05",
    slug: "trousers-cargo",
    name: "Брюки-карго",
    price: 7900,
    category: "women-bottom",
    sizes,
    colors: palettes.cool,
    images: [img("p05a", 900, 1200), img("p05b", 900, 1200)],
    description: "Карго с накладными карманами. Хлопковый твил.",
    composition: "Хлопок 100%",
    vibe: ["streetwear", "casual"]
  },
  {
    id: "p06",
    slug: "leggings-rib",
    name: "Леггинсы рубчик",
    price: 3900,
    category: "women-bottom",
    sizes,
    colors: palettes.cool,
    images: [img("p06a", 900, 1200), img("p06b", 900, 1200)],
    description: "Леггинсы из хлопка в широкий рубчик. Высокая посадка.",
    composition: "Хлопок 92%, эластан 8%",
    vibe: ["sport-chic", "casual"]
  },

  // women-top
  {
    id: "p07",
    slug: "shirt-poplin-white",
    name: "Рубашка из поплина",
    price: 6200,
    category: "women-top",
    sizes,
    colors: palettes.neutral,
    images: [img("p07a", 900, 1200), img("p07b", 900, 1200)],
    description: "Свободная рубашка прямого кроя. База капсульного гардероба.",
    composition: "Хлопок 100%",
    isNew: true,
    vibe: ["minimal", "office-casual"]
  },
  {
    id: "p08",
    slug: "knit-oversize",
    name: "Свитер oversize",
    price: 8400,
    category: "women-top",
    sizes,
    colors: palettes.warm,
    images: [img("p08a", 900, 1200), img("p08b", 900, 1200)],
    description: "Объёмный свитер крупной вязки. Шерсть с альпакой.",
    composition: "Шерсть 60%, альпака 30%, полиамид 10%",
    vibe: ["cozy", "winter"]
  },
  {
    id: "p09",
    slug: "tee-cotton-heavy",
    name: "Футболка плотный хлопок",
    price: 2900,
    category: "women-top",
    sizes,
    colors: palettes.neutral,
    images: [img("p09a", 900, 1200), img("p09b", 900, 1200)],
    description: "Футболка из плотного хлопка 240 г/м². Прямой крой.",
    composition: "Хлопок 100%",
    vibe: ["minimal", "everyday"]
  },
  {
    id: "p10",
    slug: "blouse-silk",
    name: "Блуза шёлковая",
    price: 11200,
    category: "women-top",
    sizes,
    colors: palettes.warm,
    images: [img("p10a", 900, 1200), img("p10b", 900, 1200)],
    description: "Блуза с завязкой на горловине. Шёлк-сатин.",
    composition: "Шёлк 100%",
    isNew: true,
    vibe: ["romantic", "evening"]
  },
  {
    id: "p11",
    slug: "hoodie-essential",
    name: "Худи Essential",
    price: 5900,
    category: "women-top",
    sizes,
    colors: palettes.cool,
    images: [img("p11a", 900, 1200), img("p11b", 900, 1200)],
    description: "Худи из хлопкового футера с начёсом.",
    composition: "Хлопок 87%, полиэстер 13%",
    vibe: ["streetwear", "cozy"]
  },
  {
    id: "p12",
    slug: "cardigan-wool",
    name: "Кардиган шерстяной",
    price: 9400,
    category: "women-top",
    sizes,
    colors: palettes.warm,
    images: [img("p12a", 900, 1200), img("p12b", 900, 1200)],
    description: "Удлинённый кардиган на пуговицах. Мягкая шерсть.",
    composition: "Шерсть 70%, вискоза 30%",
    vibe: ["cozy", "office-casual"]
  },

  // kids-top
  {
    id: "p13",
    slug: "kids-tee-stripes",
    name: "Футболка детская в полоску",
    price: 1900,
    category: "kids-top",
    sizes: kidsSizes,
    colors: palettes.cool,
    images: [img("p13a", 900, 1200), img("p13b", 900, 1200)],
    description: "Хлопковая футболка для детей. Морская полоска.",
    composition: "Хлопок 100%",
    vibe: ["kids", "everyday"]
  },
  {
    id: "p14",
    slug: "kids-sweatshirt",
    name: "Свитшот детский",
    price: 2900,
    category: "kids-top",
    sizes: kidsSizes,
    colors: palettes.neutral,
    images: [img("p14a", 900, 1200), img("p14b", 900, 1200)],
    description: "Тёплый свитшот для детей из футера-петля.",
    composition: "Хлопок 95%, эластан 5%",
    isNew: true,
    vibe: ["kids", "cozy"]
  },
  {
    id: "p15",
    slug: "kids-shirt-poplin",
    name: "Рубашка детская поплин",
    price: 2400,
    category: "kids-top",
    sizes: kidsSizes,
    colors: palettes.neutral,
    images: [img("p15a", 900, 1200), img("p15b", 900, 1200)],
    description: "Лёгкая рубашка прямого кроя для детей.",
    composition: "Хлопок 100%",
    vibe: ["kids", "minimal"]
  },
  {
    id: "p16",
    slug: "kids-knit",
    name: "Джемпер детский",
    price: 3600,
    category: "kids-top",
    sizes: kidsSizes,
    colors: palettes.warm,
    images: [img("p16a", 900, 1200), img("p16b", 900, 1200)],
    description: "Тёплый джемпер мелкой вязки. Шерсть с акрилом.",
    composition: "Шерсть 50%, акрил 50%",
    vibe: ["kids", "winter"]
  },
  {
    id: "p17",
    slug: "kids-tee-print",
    name: "Футболка с принтом",
    price: 2100,
    category: "kids-top",
    sizes: kidsSizes,
    colors: palettes.neutral,
    images: [img("p17a", 900, 1200), img("p17b", 900, 1200)],
    description: "Футболка с авторским принтом.",
    composition: "Хлопок 100%",
    vibe: ["kids", "everyday"]
  },
  {
    id: "p18",
    slug: "kids-hoodie",
    name: "Худи детское",
    price: 3200,
    category: "kids-top",
    sizes: kidsSizes,
    colors: palettes.cool,
    images: [img("p18a", 900, 1200), img("p18b", 900, 1200)],
    description: "Мягкое худи на капюшоне для детей.",
    composition: "Хлопок 80%, полиэстер 20%",
    vibe: ["kids", "streetwear"]
  },

  // accessories
  {
    id: "p19",
    slug: "leather-bag-mini",
    name: "Сумка кросс-боди",
    price: 12400,
    category: "accessories",
    sizes: accSizes,
    colors: palettes.warm,
    images: [img("p19a", 900, 1200), img("p19b", 900, 1200)],
    description: "Компактная кожаная сумка с регулируемым ремнём.",
    composition: "Кожа КРС 100%",
    isNew: true,
    vibe: ["minimal", "everyday"]
  },
  {
    id: "p20",
    slug: "scarf-wool",
    name: "Шарф шерстяной",
    price: 4900,
    category: "accessories",
    sizes: accSizes,
    colors: palettes.warm,
    images: [img("p20a", 900, 1200), img("p20b", 900, 1200)],
    description: "Большой шарф из шерсти. Мягкий и тёплый.",
    composition: "Шерсть 100%",
    vibe: ["cozy", "winter"]
  },
  {
    id: "p21",
    slug: "belt-leather",
    name: "Ремень кожаный",
    price: 3900,
    category: "accessories",
    sizes: ["80", "85", "90", "95", "100"],
    colors: palettes.warm,
    images: [img("p21a", 900, 1200), img("p21b", 900, 1200)],
    description: "Классический ремень с матовой пряжкой.",
    composition: "Кожа КРС 100%",
    vibe: ["minimal", "office-casual"]
  },
  {
    id: "p22",
    slug: "earrings-gold",
    name: "Серьги-кольца",
    price: 2900,
    category: "accessories",
    sizes: accSizes,
    colors: [{ name: "Золотистый", hex: "#C9A66B" }],
    images: [img("p22a", 900, 1200), img("p22b", 900, 1200)],
    description: "Лаконичные серьги-кольца. Латунь с позолотой.",
    composition: "Латунь, позолота 18к",
    vibe: ["minimal", "evening"]
  },
  {
    id: "p23",
    slug: "cap-canvas",
    name: "Кепка хлопковая",
    price: 2200,
    category: "accessories",
    sizes: accSizes,
    colors: palettes.cool,
    images: [img("p23a", 900, 1200), img("p23b", 900, 1200)],
    description: "Кепка из плотного хлопкового канваса.",
    composition: "Хлопок 100%",
    vibe: ["streetwear", "casual"]
  },
  {
    id: "p24",
    slug: "tote-canvas",
    name: "Шопер канвас",
    price: 2400,
    category: "accessories",
    sizes: accSizes,
    colors: palettes.neutral,
    images: [img("p24a", 900, 1200), img("p24b", 900, 1200)],
    description: "Большой шопер из плотного канваса.",
    composition: "Хлопок 100%",
    isNew: true,
    vibe: ["everyday", "minimal"]
  }
];

export function productById(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function productsByCategory(slug: string) {
  return PRODUCTS.filter((p) => p.category === slug);
}
