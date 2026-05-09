// Бренд-фото daa.journée. Локальные ассеты под `public/brand/`.
// Хедерные / категорийные / нарративные слоты захардкожены.
// Остальные seed-ы циклически перебирают пул.

const POOL: string[] = [
  "/brand/01-stripes-cargo.jpg",
  "/brand/02-tank-plaid.jpg",
  "/brand/03-blazer-plaid.jpg",
  "/brand/04-family-knits.jpg",
  "/brand/05-red-blazer.jpg",
  "/brand/06-blue-brown.jpg",
  "/brand/07-stripes-dots.jpg",
  "/brand/08-jump.jpg",
  "/brand/09-dots-bermuda.jpg",
  "/brand/mom-kid-walk.jpg",
  "/brand/mom-kid-elevator.jpg",
  "/brand/hero-mom-kid-brown.jpg"
];

const OVERRIDES: Record<string, string> = {
  // Hero — флагманский нарратив «для тебя сегодняшней / маленькой»
  "hero-main": "/brand/hero-mom-kid-brown.jpg",

  // Категории
  "cat-bottom": "/brand/02-tank-plaid.jpg",
  "cat-top": "/brand/06-blue-brown.jpg",
  "cat-kids": "/brand/mom-kid-walk.jpg",
  "cat-acc": "/brand/01-stripes-cargo.jpg",

  // Образы для AI-стилиста
  "look-01-hero": "/brand/01-stripes-cargo.jpg",
  "look-02-hero": "/brand/06-blue-brown.jpg",
  "look-03-hero": "/brand/02-tank-plaid.jpg",
  "look-04-hero": "/brand/03-blazer-plaid.jpg",
  "look-05-hero": "/brand/07-stripes-dots.jpg",
  "look-06-hero": "/brand/08-jump.jpg",
  "look-07-hero": "/brand/09-dots-bermuda.jpg",
  "look-08-hero": "/brand/04-family-knits.jpg",

  // Видео-обложки
  "vid-01": "/brand/mom-kid-elevator.jpg",
  "vid-02": "/brand/mom-kid-walk.jpg",
  "vid-03": "/brand/04-family-knits.jpg",
  "vid-04": "/brand/05-red-blazer.jpg",

  // Лукбук
  "lb-01": "/brand/01-stripes-cargo.jpg",
  "lb-02": "/brand/02-tank-plaid.jpg",
  "lb-03": "/brand/03-blazer-plaid.jpg",
  "lb-04": "/brand/04-family-knits.jpg",
  "lb-05": "/brand/05-red-blazer.jpg",
  "lb-06": "/brand/06-blue-brown.jpg",
  "lb-07": "/brand/07-stripes-dots.jpg",
  "lb-08": "/brand/08-jump.jpg",
  "lb-09": "/brand/09-dots-bermuda.jpg",
  "lb-10": "/brand/mom-kid-walk.jpg",
  "lb-11": "/brand/mom-kid-elevator.jpg",
  "lb-12": "/brand/hero-mom-kid-brown.jpg"
};

function hash(s: string) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h;
}

function pickPath(seed: string) {
  if (OVERRIDES[seed]) return OVERRIDES[seed];
  return POOL[hash(seed) % POOL.length];
}

export function img(seed: string, _w = 800, _h = 1000) {
  return pickPath(seed);
}

export function imgGray(seed: string, _w = 800, _h = 1000) {
  return pickPath(seed);
}
