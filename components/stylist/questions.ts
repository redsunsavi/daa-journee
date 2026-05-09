import type { Answers } from "@/lib/stylistMatcher";

export type Option = { value: string; label: string; hint?: string };

export type Question =
  | {
      key: keyof Answers;
      type: "single";
      title: string;
      caption: string;
      options: Option[];
      transform?: (v: string) => Answers[keyof Answers];
    }
  | {
      key: keyof Answers;
      type: "multi";
      title: string;
      caption: string;
      options: Option[];
      min?: number;
    };

export const QUESTIONS: Question[] = [
  {
    key: "occasion",
    type: "single",
    title: "Какой повод?",
    caption: "Шаг 1 · повод",
    options: [
      { value: "everyday", label: "Повседневный", hint: "город, прогулка, дела" },
      { value: "office", label: "Работа", hint: "офис без формального дресс-кода" },
      { value: "date", label: "Свидание", hint: "ужин, прогулка вдвоём" },
      { value: "party", label: "Вечеринка", hint: "выход, светское событие" },
      { value: "sport", label: "Спорт", hint: "пробежка, тренировка" },
      { value: "home", label: "Дом", hint: "комфорт без потери стиля" }
    ]
  },
  {
    key: "season",
    type: "single",
    title: "Сезон?",
    caption: "Шаг 2 · сезон",
    options: [
      { value: "spring", label: "Весна" },
      { value: "summer", label: "Лето" },
      { value: "autumn", label: "Осень" },
      { value: "winter", label: "Зима" }
    ]
  },
  {
    key: "vibe",
    type: "single",
    title: "Стиль, который ближе?",
    caption: "Шаг 3 · стиль",
    options: [
      { value: "minimal", label: "Минимализм", hint: "чистые линии, мало деталей" },
      { value: "streetwear", label: "Streetwear", hint: "оверсайз, спорт-кэжуал" },
      { value: "romantic", label: "Романтика", hint: "мягкие силуэты, шёлк" },
      { value: "sport-chic", label: "Sport-chic", hint: "техничный комфорт" },
      { value: "oversize", label: "Oversize", hint: "объём, многослойность" },
      { value: "office-casual", label: "Office-casual", hint: "сдержанно, но не строго" },
      { value: "evening", label: "Вечерний", hint: "выход в город" },
      { value: "cozy", label: "Cozy", hint: "тёплая база, уют" }
    ]
  },
  {
    key: "palette",
    type: "single",
    title: "Цветовая гамма?",
    caption: "Шаг 4 · палитра",
    options: [
      { value: "neutral", label: "Нейтральная", hint: "чёрный, белый, серый" },
      { value: "warm", label: "Тёплая", hint: "беж, карамель, какао" },
      { value: "cool", label: "Холодная", hint: "сталь, графит, синий" },
      { value: "accent", label: "Акценты", hint: "яркий цвет в одной вещи" }
    ]
  },
  {
    key: "bodyType",
    type: "single",
    title: "Тип фигуры?",
    caption: "Шаг 5 · силуэт",
    options: [
      { value: "rectangle", label: "Прямой", hint: "плечи ≈ бёдра, талия не выражена" },
      { value: "hourglass", label: "Песочные часы", hint: "талия ярко выражена" },
      { value: "pear", label: "Груша", hint: "бёдра шире плеч" },
      { value: "inverted-triangle", label: "Перевёрнутый треугольник", hint: "плечи шире бёдер" },
      { value: "unknown", label: "Не знаю", hint: "это нормально, подскажем" }
    ]
  },
  {
    key: "wardrobeAffinity",
    type: "multi",
    title: "Любимые вещи в гардеробе?",
    caption: "Шаг 6 · гардероб (можно несколько)",
    min: 1,
    options: [
      { value: "jeans", label: "Джинсы" },
      { value: "dress", label: "Платья" },
      { value: "knit", label: "Свитеры" },
      { value: "suit", label: "Костюмы" },
      { value: "hoodie", label: "Худи" },
      { value: "skirt", label: "Юбки" }
    ]
  },
  {
    key: "budget",
    type: "single",
    title: "Бюджет на образ?",
    caption: "Шаг 7 · бюджет",
    options: [
      { value: "5000", label: "До 5 000 ₽" },
      { value: "15000", label: "5 000 — 15 000 ₽" },
      { value: "30000", label: "15 000 — 30 000 ₽" },
      { value: "Infinity", label: "Без ограничений" }
    ]
  }
];
