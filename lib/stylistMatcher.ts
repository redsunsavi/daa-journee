import { LOOKS, type Look, type Vibe, type Occasion, type Season, type Palette, type BodyType } from "@/data/looks";

export type Answers = {
  occasion: Occasion;
  season: Season;
  vibe: Vibe;
  palette: Palette;
  bodyType: BodyType;
  wardrobeAffinity: string[];
  budget: number; // ₽; Number.POSITIVE_INFINITY = без ограничений
};

export type Contribution = {
  algo: string;
  label: string;
  score: number;
  max: number;
};

export type LookScore = {
  look: Look;
  total: number;
  maxTotal: number;
  contributions: Contribution[];
  excluded?: "budget" | "diversity";
};

export type MatchResult = {
  best: Look;
  alternatives: Look[]; // без победителя
  scores: LookScore[]; // отсортированы по убыванию total
  topBreakdown: Contribution[];
};

const PALETTE_TEMPERATURE: Record<Palette, "warm" | "cool" | "neutral"> = {
  warm: "warm",
  cool: "cool",
  neutral: "neutral",
  accent: "warm"
};

// Алгоритмы скоринга.
// 1. Occasion (×3) — повод важнее всего
// 2. Vibe (×2)
// 3. Season (×2)
// 4. Palette (×2)
// 5. BodyType (×1.5)
// 6. WardrobeAffinity (×1.5) — пропорционально пересечению
// 7. Budget — мягкий штраф + жёсткий потолок (×1.2)
// 8. ColorTemperature (×1) — совпадение тёплая/холодная/нейтральная
// 9. Versatility — тайбрейкер по универсальности
// 10. Newness — лёгкий буст за свежий релиз
// 11. Diversity — исключение недавно показанных образов

export function scoreLook(
  look: Look,
  a: Answers,
  recentShown: string[] = []
): LookScore {
  const contributions: Contribution[] = [];

  // 7. Budget — hard cap (look дороже бюджета на >20% — исключаем).
  const overBudget = a.budget !== Number.POSITIVE_INFINITY && look.totalPrice > a.budget * 1.2;

  // 11. Diversity — недавно показанный образ исключается из выдачи.
  const isRecent = recentShown.includes(look.id);

  if (overBudget) {
    return { look, total: -Infinity, maxTotal: 0, contributions: [], excluded: "budget" };
  }
  if (isRecent) {
    return { look, total: -Infinity, maxTotal: 0, contributions: [], excluded: "diversity" };
  }

  // 1. Occasion ×3
  contributions.push({
    algo: "occasion",
    label: "Повод",
    score: look.occasion.includes(a.occasion) ? 3 : 0,
    max: 3
  });

  // 2. Vibe ×2
  contributions.push({
    algo: "vibe",
    label: "Стиль",
    score: look.vibe.includes(a.vibe) ? 2 : 0,
    max: 2
  });

  // 3. Season ×2
  contributions.push({
    algo: "season",
    label: "Сезон",
    score: look.season.includes(a.season) ? 2 : 0,
    max: 2
  });

  // 4. Palette ×2
  contributions.push({
    algo: "palette",
    label: "Палитра",
    score: look.palette.includes(a.palette) ? 2 : 0,
    max: 2
  });

  // 5. BodyType ×1.5
  contributions.push({
    algo: "bodyType",
    label: "Силуэт",
    score: look.bodyType.includes(a.bodyType) ? 1.5 : 0,
    max: 1.5
  });

  // 6. Wardrobe affinity ×1.5 — пропорционально пересечению.
  const intersect = a.wardrobeAffinity.filter((w) => look.wardrobeAffinity.includes(w)).length;
  const affRatio = a.wardrobeAffinity.length > 0 ? intersect / a.wardrobeAffinity.length : 0;
  contributions.push({
    algo: "wardrobeAffinity",
    label: "Гардероб",
    score: +(affRatio * 1.5).toFixed(2),
    max: 1.5
  });

  // 7. Budget — мягкий бонус за «вписался в бюджет с запасом».
  let budgetScore = 0;
  if (a.budget === Number.POSITIVE_INFINITY) {
    budgetScore = 0.5;
  } else {
    const ratio = look.totalPrice / a.budget;
    if (ratio <= 0.7) budgetScore = 0.5;
    else if (ratio <= 1) budgetScore = 0.4;
    else budgetScore = 0.1; // 1..1.2 — впритык, штраф
  }
  contributions.push({ algo: "budget", label: "Бюджет", score: budgetScore, max: 0.5 });

  // 8. ColorTemperature — совпадение по теплоте палитры.
  const userTemp = PALETTE_TEMPERATURE[a.palette];
  const lookTemps = look.palette.map((p) => PALETTE_TEMPERATURE[p]);
  const tempMatch = lookTemps.includes(userTemp) ? 1 : 0;
  contributions.push({
    algo: "colorTemperature",
    label: "Темп. цвета",
    score: tempMatch,
    max: 1
  });

  // 9. Versatility — образы с большим количеством поводов получают тайбрейк-бонус.
  const versScore = +((look.versatility / 5) * 0.3).toFixed(2);
  contributions.push({
    algo: "versatility",
    label: "Универсальность",
    score: versScore,
    max: 0.3
  });

  // 10. Newness — свежий образ.
  const newScore = +((look.newness / 5) * 0.3).toFixed(2);
  contributions.push({ algo: "newness", label: "Новизна", score: newScore, max: 0.3 });

  const total = +contributions.reduce((s, c) => s + c.score, 0).toFixed(2);
  const maxTotal = contributions.reduce((s, c) => s + c.max, 0);
  return { look, total, maxTotal, contributions };
}

export function matchLook(answers: Answers, recentShown: string[] = []): MatchResult {
  let scores = LOOKS.map((l) => scoreLook(l, answers, recentShown));
  scores.sort((a, b) => b.total - a.total);

  const valid = scores.filter((s) => s.total > -Infinity);

  // Если все исключены diversity-фильтром, сбрасываем фильтр.
  if (valid.length === 0) {
    scores = LOOKS.map((l) => scoreLook(l, answers, []));
    scores.sort((a, b) => b.total - a.total);
  }

  const best = scores[0]?.look ?? LOOKS[0];
  const alternatives = scores
    .filter((s) => s.total > -Infinity && s.look.id !== best.id)
    .slice(0, 2)
    .map((s) => s.look);

  return {
    best,
    alternatives,
    scores,
    topBreakdown: scores[0]?.contributions ?? []
  };
}
