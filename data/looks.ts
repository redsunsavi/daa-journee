import { img } from "./images";
import { PRODUCTS } from "./products";

export type Vibe =
  | "minimal"
  | "streetwear"
  | "romantic"
  | "sport-chic"
  | "oversize"
  | "office-casual"
  | "evening"
  | "cozy";

export type Occasion =
  | "everyday"
  | "office"
  | "date"
  | "party"
  | "sport"
  | "home";

export type Season = "spring" | "summer" | "autumn" | "winter";

export type Palette = "neutral" | "warm" | "cool" | "accent";

export type BodyType =
  | "rectangle"
  | "hourglass"
  | "pear"
  | "inverted-triangle"
  | "unknown";

export type Look = {
  id: string;
  title: string;
  description: string;
  rationale: string;
  heroImage: string;
  vibe: Vibe[];
  occasion: Occasion[];
  season: Season[];
  palette: Palette[];
  bodyType: BodyType[];
  wardrobeAffinity: string[]; // jeans | dress | knit | suit | hoodie | skirt
  itemIds: string[];
  totalPrice: number;
  versatility: number; // 1..5 — для разрешения ничьих
  newness: number; // 1..5 — насколько свежий релиз
};

const item = (id: string) => PRODUCTS.find((p) => p.id === id)!;

export const LOOKS: Look[] = [
  {
    id: "look-01",
    title: "Базовый кэжуал",
    description: "Капсульная связка для повседневной носки.",
    rationale:
      "Прямые джинсы и плотная футболка — фундамент, к которому подключается всё остальное в гардеробе.",
    heroImage: img("look-01-hero", 1400, 1750),
    vibe: ["minimal", "office-casual"],
    occasion: ["everyday", "office"],
    season: ["spring", "autumn"],
    palette: ["neutral", "cool"],
    bodyType: ["rectangle", "hourglass", "pear", "inverted-triangle", "unknown"],
    wardrobeAffinity: ["jeans"],
    itemIds: ["p02", "p09", "p24"],
    totalPrice: ["p02", "p09", "p24"].reduce((s, i) => s + item(i).price, 0),
    versatility: 5,
    newness: 3
  },
  {
    id: "look-02",
    title: "Тёплый минимализм",
    description: "Сдержанный осенний образ с акцентом на текстуры.",
    rationale:
      "Свободные брюки и крупный свитер создают объёмный силуэт без визуального шума.",
    heroImage: img("look-02-hero", 1400, 1750),
    vibe: ["minimal", "cozy", "oversize"],
    occasion: ["everyday", "office"],
    season: ["autumn", "winter"],
    palette: ["neutral", "warm"],
    bodyType: ["rectangle", "pear", "unknown"],
    wardrobeAffinity: ["knit"],
    itemIds: ["p01", "p08", "p20"],
    totalPrice: ["p01", "p08", "p20"].reduce((s, i) => s + item(i).price, 0),
    versatility: 4,
    newness: 4
  },
  {
    id: "look-03",
    title: "Офис-кэжуал",
    description: "Силуэт для работы без формального дресс-кода.",
    rationale:
      "Поплин и шерстяная юбка-миди — ансамбль для дня, в котором есть и встречи, и ужин.",
    heroImage: img("look-03-hero", 1400, 1750),
    vibe: ["office-casual", "minimal"],
    occasion: ["office", "date"],
    season: ["spring", "autumn"],
    palette: ["neutral", "warm"],
    bodyType: ["hourglass", "pear", "inverted-triangle"],
    wardrobeAffinity: ["skirt", "suit"],
    itemIds: ["p07", "p03", "p21"],
    totalPrice: ["p07", "p03", "p21"].reduce((s, i) => s + item(i).price, 0),
    versatility: 4,
    newness: 5
  },
  {
    id: "look-04",
    title: "Streetwear",
    description: "Городской объёмный образ.",
    rationale: "Карго и худи — техничный комфорт для длинного дня в городе.",
    heroImage: img("look-04-hero", 1400, 1750),
    vibe: ["streetwear", "oversize"],
    occasion: ["everyday", "party"],
    season: ["spring", "autumn"],
    palette: ["cool", "neutral"],
    bodyType: ["rectangle", "inverted-triangle", "unknown"],
    wardrobeAffinity: ["hoodie", "jeans"],
    itemIds: ["p05", "p11", "p23"],
    totalPrice: ["p05", "p11", "p23"].reduce((s, i) => s + item(i).price, 0),
    versatility: 3,
    newness: 4
  },
  {
    id: "look-05",
    title: "Романтичный вечер",
    description: "Шёлк и юбка миди — мягкий вечерний силуэт.",
    rationale:
      "Шёлковая блуза и юбка А-силуэта работают на пропорции, серьги-кольца завершают линию.",
    heroImage: img("look-05-hero", 1400, 1750),
    vibe: ["romantic", "evening"],
    occasion: ["date", "party"],
    season: ["spring", "summer"],
    palette: ["warm", "accent"],
    bodyType: ["hourglass", "pear"],
    wardrobeAffinity: ["dress", "skirt"],
    itemIds: ["p10", "p03", "p22"],
    totalPrice: ["p10", "p03", "p22"].reduce((s, i) => s + item(i).price, 0),
    versatility: 3,
    newness: 5
  },
  {
    id: "look-06",
    title: "Sport-chic",
    description: "Активный образ для спорта и города.",
    rationale:
      "Леггинсы рубчик и плотная футболка — эстетичная замена «спортивке», шопер вместо рюкзака.",
    heroImage: img("look-06-hero", 1400, 1750),
    vibe: ["sport-chic", "minimal"],
    occasion: ["sport", "everyday"],
    season: ["spring", "summer", "autumn"],
    palette: ["cool", "neutral"],
    bodyType: ["rectangle", "hourglass", "inverted-triangle"],
    wardrobeAffinity: ["hoodie"],
    itemIds: ["p06", "p09", "p24"],
    totalPrice: ["p06", "p09", "p24"].reduce((s, i) => s + item(i).price, 0),
    versatility: 4,
    newness: 3
  },
  {
    id: "look-07",
    title: "Лето-минимализм",
    description: "Лёгкие текстуры и нейтральная палитра.",
    rationale:
      "Костюмные шорты и поплиновая рубашка — комплект, в котором не жарко и при этом собранно.",
    heroImage: img("look-07-hero", 1400, 1750),
    vibe: ["minimal", "office-casual"],
    occasion: ["office", "everyday", "date"],
    season: ["summer"],
    palette: ["neutral", "warm"],
    bodyType: ["hourglass", "rectangle", "inverted-triangle"],
    wardrobeAffinity: ["suit"],
    itemIds: ["p04", "p07", "p19"],
    totalPrice: ["p04", "p07", "p19"].reduce((s, i) => s + item(i).price, 0),
    versatility: 4,
    newness: 4
  },
  {
    id: "look-08",
    title: "Зимний кокон",
    description: "Многослойный образ для холода.",
    rationale:
      "Кардиган поверх футболки и тёплый шарф — мягкий тёплый кокон, в котором приятно гулять.",
    heroImage: img("look-08-hero", 1400, 1750),
    vibe: ["cozy", "minimal", "romantic"],
    occasion: ["everyday", "date"],
    season: ["autumn", "winter"],
    palette: ["warm", "neutral"],
    bodyType: ["pear", "rectangle", "hourglass", "unknown"],
    wardrobeAffinity: ["knit", "skirt"],
    itemIds: ["p12", "p09", "p20"],
    totalPrice: ["p12", "p09", "p20"].reduce((s, i) => s + item(i).price, 0),
    versatility: 4,
    newness: 3
  }
];

export function lookById(id: string) {
  return LOOKS.find((l) => l.id === id);
}
