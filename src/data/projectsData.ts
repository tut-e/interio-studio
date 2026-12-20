export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectDetailLocale {
  title: string;
  location: string;
  year: string;
  overviewText: string;
  specs: ProjectSpec[];
  challengeSubtitle: string;
  challengeText: string;
  solutionSubtitle: string;
  solutionText: string;
  highlightsSubtitle: string;
  highlights: ProjectSpec[];
}

export interface ProjectEntry {
  slug: string;
  heroImg: string;
  overviewImg: string;
  challengeImg: string;
  beforeImg: string;
  afterImg: string;
  en: ProjectDetailLocale;
  ru: ProjectDetailLocale;
}

export const PROJECTS_DATA: ProjectEntry[] = [
  {
    slug: "modern-luxury-residence",
    heroImg: "/projects/project-1.jpg",
    overviewImg: "/projects/detail-overview-1.jpg",
    challengeImg: "/projects/detail-challenge-1.jpg",
    beforeImg: "/projects/detail-before-1.jpg",
    afterImg: "/projects/detail-after-1.jpg",
    en: {
      title: "MODERN LUXURY RESIDENCE",
      location: "New York, USA",
      year: "(2026)",
      overviewText:
        "Modern Luxury Residence is a bespoke residential interior designed to combine timeless elegance with everyday functionality. Featuring premium materials, custom furnishings, and thoughtfully planned spaces, the project delivers a refined living experience tailored to the client's lifestyle.",
      specs: [
        { label: "CATEGORY:", value: "RESIDENTIAL INTERIOR" },
        { label: "LOCATION:", value: "BEVERLY HILLS, CALIFORNIA" },
        { label: "STYLE:", value: "MODERN LUXURY" },
        { label: "AREA:", value: "4,850 SQ FT" },
        { label: "DURATION:", value: "18 WEEKS" },
        { label: "COMPLETED:", value: "MARCH 2026" },
      ],
      challengeSubtitle:
        "Balancing Luxury Interior Design with Everyday Comfort and Practical Living Through Timeless Elegance",
      challengeText:
        "The primary goal was to create a timeless interior environment that seamlessly balanced elegance, comfort, and functionality while reflecting the client's modern lifestyle and long-term vision. The design focused on maximizing natural light, optimizing spatial flow, enhancing everyday usability, and incorporating premium materials with bespoke details to deliver a sophisticated living experience that remains beautiful, practical, and enduring for years to come.",
      solutionSubtitle:
        "Thoughtfully Designed, Beautifully Executed Through Timeless Design, Bespoke Craftsmanship, and Lasting Elegance",
      solutionText:
        "Through intelligent space planning, bespoke furnishings, premium materials, refined architectural detailing, layered lighting, and meticulously selected finishes, we transformed the residence into a sophisticated and highly functional living environment. Every design decision was carefully considered to enhance natural light, improve spatial flow, maximize everyday comfort, and create a seamless balance between timeless elegance and modern practicality.",
      highlightsSubtitle:
        "Crafted with Exceptional Detail, Timeless Craftsmanship, and Refined Luxury to Deliver Bespoke Interiors That Celebrate Elegant Living, Enduring Quality, and Modern Sophistication",
      highlights: [
        { label: "LAYOUT:", value: "OPEN-PLAN LIVING SPACES" },
        { label: "FURNITURE:", value: "BESPOKE FURNITURE DESIGN" },
        { label: "MATERIALS:", value: "CURATED MATERIAL PALETTE" },
        { label: "LIGHTING:", value: "LAYERED LIGHTING DESIGN" },
        { label: "KITCHEN:", value: "DESIGNER KITCHEN" },
        { label: "STYLING:", value: "TAILORED INTERIOR STYLING" },
      ],
    },
    ru: {
      title: "СОВРЕМЕННАЯ РЕЗИДЕНЦИЯ",
      location: "Нью-Йорк, США",
      year: "(2026)",
      overviewText:
        "Современная резиденция — это индивидуальный жилой интерьер, объединяющий вневременную элегантность и повседневную функциональность. Натуральные материалы, авторская мебель и продуманная геометрия пространства создают утонченную атмосферу под образ жизни владельцев.",
      specs: [
        { label: "КАТЕГОРИЯ:", value: "ЖИЛОЙ ИНТЕРЬЕР" },
        { label: "ЛОКАЦИЯ:", value: "БЕВЕРЛИ-ХИЛЛЗ, КАЛИФОРНИЯ" },
        { label: "СТИЛЬ:", value: "СОВРЕМЕННЫЙ МИНИМАЛИЗМ" },
        { label: "ПЛОЩАДЬ:", value: "450 М²" },
        { label: "СРОК:", value: "18 НЕДЕЛЬ" },
        { label: "РЕАЛИЗАЦИЯ:", value: "МАРТ 2026" },
      ],
      challengeSubtitle:
        "Баланс премиальной эстетики, естественного света и ежедневного комфорта",
      challengeText:
        "Основной задачей было создать вневременное жилое пространство, в котором архитектурная выразительность сочетается с тактильным уютом. Особое внимание уделено панорамному освещению, плавным переходам между зонами и долговечным натуральным фактурам.",
      solutionSubtitle:
        "Индивидуальное проектирование, авторская мебель и многоуровневые сценарии света",
      solutionText:
        "Благодаря точной планировке, мебели на заказ и выверенной палитре камня и теплого дерева мы превратили резиденцию в гармоничную среду для жизни, где каждая деталь работает на комфорт и визуальную тишину.",
      highlightsSubtitle:
        "Исключительное внимание к деталям, ремесленное качество и современный архитектурный характер",
      highlights: [
        { label: "ПЛАНИРОВКА:", value: "ОТКРЫТОЕ ЖИЛОЕ ПРОСТРАНСТВО" },
        { label: "МЕБЕЛЬ:", value: "АВТОРСКИЕ ИЗДЕЛИЯ НА ЗАКАЗ" },
        { label: "МАТЕРИАЛЫ:", value: "НАТУРАЛЬНЫЙ КАМЕНЬ И ДЕРЕВО" },
        { label: "ОСВЕЩЕНИЕ:", value: "МНОГОУРОВНЕВЫЕ СЦЕНАРИИ СВЕТА" },
        { label: "КУХНЯ:", value: "ДИЗАЙНЕРСКИЙ ОСТРОВ И ТЕХНИКА" },
        { label: "ДЕКОР:", value: "ИНДИВИДУАЛЬНЫЙ СТАЙЛИНГ" },
      ],
    },
  },
];

// Функция получения проекта по slug с фолбэком на базовый шаблон для остальных 5 проектов из каталога
// Сопоставление slug каждого из 6 проектов с номером его файлов (1..6)
const SLUG_TO_INDEX: Record<string, number> = {
  "modern-luxury-residence": 1,
  "luxury-penthouse-design": 2,
  "executive-office-workspace": 3,
  "modern-retail-showroom": 4,
  "boutique-cafe-interior": 5,
  "contemporary-villa-interior": 6,
};

export function getProjectBySlug(
  slug: string | undefined,
  catalogFallback?: {
    slug: string;
    title: string;
    location: string;
    year: string;
    img: string;
  },
): ProjectEntry {
  const base = PROJECTS_DATA[0];
  const currentSlug = slug || base.slug;
  const num = SLUG_TO_INDEX[currentSlug] || 1;

  // Автоматически формируем пути под номер кейса (detail-overview-1..6.jpg и т.д.)
  const mediaPaths = {
    heroImg: catalogFallback?.img || `/projects/project-${num}.jpg`,
    overviewImg: `/projects/detail-overview-${num}.jpg`,
    challengeImg: `/projects/detail-challenge-${num}.jpg`,
    beforeImg: `/projects/detail-before-${num}.jpg`,
    afterImg: `/projects/detail-after-${num}.jpg`,
  };

  const exact = PROJECTS_DATA.find((p) => p.slug === currentSlug);
  if (exact) {
    return { ...exact, ...mediaPaths };
  }

  if (!catalogFallback) {
    return { ...base, ...mediaPaths };
  }

  return {
    ...base,
    slug: catalogFallback.slug,
    ...mediaPaths,
    en: {
      ...base.en,
      title: catalogFallback.title.toUpperCase(),
      location: catalogFallback.location,
      year: catalogFallback.year,
      specs: base.en.specs.map((s) =>
        s.label === "LOCATION:"
          ? { ...s, value: catalogFallback.location.toUpperCase() }
          : s,
      ),
    },
    ru: {
      ...base.ru,
      title: catalogFallback.title.toUpperCase(),
      location: catalogFallback.location,
      year: catalogFallback.year,
      specs: base.ru.specs.map((s) =>
        s.label === "ЛОКАЦИЯ:"
          ? { ...s, value: catalogFallback.location.toUpperCase() }
          : s,
      ),
    },
  };
}
