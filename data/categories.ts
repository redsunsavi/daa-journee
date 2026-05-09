import { img } from "./images";

export type Category = {
  slug: string;
  title: string;
  subtitle: string;
  count: number;
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    slug: "women-bottom",
    title: "низ",
    subtitle: "для тебя сегодняшней",
    count: 6,
    image: img("cat-bottom", 1200, 1500)
  },
  {
    slug: "women-top",
    title: "верх",
    subtitle: "для тебя сегодняшней",
    count: 6,
    image: img("cat-top", 1200, 1500)
  },
  {
    slug: "kids-top",
    title: "детям",
    subtitle: "для тебя маленькой",
    count: 6,
    image: img("cat-kids", 1200, 1500)
  },
  {
    slug: "accessories",
    title: "аксессуары",
    subtitle: "сумки и украшения",
    count: 6,
    image: img("cat-acc", 1200, 1500)
  }
];
