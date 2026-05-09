# SHOP1 — Fashion Brand Website

Сайт fashion-бренда SHOP1: главная с кинематографичным hero, капсульная секция с pinned-горизонтальным скроллом, лукбук, видео, превью AI-стилиста.

## Стек

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion + Lenis (smooth scroll)
- Zustand (корзина, избранное, состояние UI)
- Шрифты: Fraunces (display) + Inter (body) — через `next/font/google`, кириллица

## Запуск

```bash
pnpm install   # или npm install / yarn
pnpm dev       # http://localhost:3000
```

Сборка:

```bash
pnpm build && pnpm start
```

## Готово в этом коммите (Модуль 1+2)

- Дизайн-система: палитра, типографика, easing, утилитарные классы
- Smooth scroll, кастомный курсор (с состояниями `link / view / drag`), preloader
- Header (sticky + fullscreen-меню), Footer (с маркизой и подпиской)
- Drawer-корзина с количествами и persist в localStorage
- **Главная**: Hero с параллаксом → Manifest → Categories → Capsule (pinned) → AI-preview → Lookbook → Videos → Marquee
- **Каталог**: `/catalog` + `/catalog/[category]` (4 категории, 24 товара)
- **Карточка товара**: `/product/[slug]` — галерея, выбор размера и цвета, корзина, избранное
- **Лукбук**: `/lookbook` — масонри-сетка
- **Видео**: `/stylist/videos` — модальный плеер
- **Избранное**: `/favorites`
- Стабы для `/stylist/ai`, `/stylist/base`, `/about`, `/delivery`, `/payment`, `/refund`, `/contacts`, `/checkout`, `404`

## Дальше (Модуль 3 — AI-стилист)

`/stylist/ai` получит:
- 7-шаговый full-screen тест с прогресс-баром
- 11 алгоритмов скоринга (occasion / vibe / season / palette / body type / wardrobe affinity / budget / color temperature / versatility / newness / diversity)
- Экран результата с обоснованием выбора и кнопкой «Добавить весь образ в корзину»

## Файловая структура

```
app/                       — App Router маршруты
components/
  layout/                  — Header, Footer, CartDrawer, StubPage
  sections/                — секции главной
  ui/                      — Cursor, Preloader, Marquee, MagneticButton, RotatingSticker, Reveal
  product/                 — ProductCard
  providers/               — SmoothScroll (Lenis)
data/                      — products, looks, lookbook, videos, categories, images
hooks/                     — useMagnetic, useMediaQuery, useScrollReveal
store/                     — cart, favorites, ui (Zustand + persist)
```

## Изображения

Сейчас стоят placeholder-картинки `picsum.photos` с детерминированным seed-ом. Заменить на брендовые ассеты:

1. Сложить файлы в `public/images/...`
2. В `data/images.ts` поменять `img()` на чтение из `public/images/`

## Деплой

Vercel: подключить репозиторий → Deploy. Никаких env-переменных не требуется — сайт полностью статичен (кроме клиентского state в Zustand).
