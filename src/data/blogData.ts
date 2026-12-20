export interface ArticleParagraph {
  heading: string;
  body: string;
}

export interface ArticleLocaleContent {
  title: string;
  date: string;
  category: string;
  authorName: string;
  sections: ArticleParagraph[];
}

export interface BlogPostEntry {
  slug: string;
  coverImg: string;
  authorAvatar: string;
  en: ArticleLocaleContent;
  ru: ArticleLocaleContent;
}

const DEFAULT_SECTIONS_EN: ArticleParagraph[] = [
  {
    heading: "Introduction",
    body: "Luxury interior design has evolved into a refined balance of timeless elegance, exceptional craftsmanship, and purposeful functionality. Today's modern homes are designed to deliver more than visual appeal—they create meaningful living experiences through thoughtful layouts, premium materials, and personalized details. As design trends continue to evolve, homeowners are embracing sophisticated interiors that combine comfort, innovation, and enduring style.",
  },
  {
    heading: "Embracing Warm Minimalism",
    body: "Modern luxury is shifting away from excessive ornamentation toward a warmer, more inviting form of minimalism. Clean architectural lines, soft neutral palettes, and carefully curated furnishings create interiors that feel calm, elegant, and effortlessly sophisticated. Every element is intentionally selected to maximize both beauty and functionality without overwhelming the space.",
  },
  {
    heading: "Natural Materials That Stand the Test of Time",
    body: "Authentic materials remain at the heart of luxury interiors. Marble, natural stone, oak, walnut, linen, and handcrafted finishes introduce texture, warmth, and lasting character. These premium materials not only enhance visual appeal but also contribute to timeless spaces that age gracefully for years to come.",
  },
  {
    heading: "Statement Lighting as Architectural Art",
    body: "Lighting has become one of the most influential design features in contemporary interiors. Sculptural chandeliers, designer pendant lights, concealed LED details, and layered ambient lighting elevate every room while emphasizing architectural forms and premium finishes. Well-planned lighting transforms ordinary spaces into extraordinary living environments.",
  },
  {
    heading: "Seamless Indoor-Outdoor Living",
    body: "Luxury homes increasingly blur the boundaries between interior and exterior spaces. Expansive glazing, open-plan layouts, landscaped courtyards, and elegant outdoor living areas allow natural light to flow throughout the home while creating a seamless connection with nature and enhancing everyday living.",
  },
  {
    heading: "Smart Technology with Invisible Integration",
    body: "Technology is now an essential part of luxury living. Intelligent lighting systems, automated climate control, integrated security, motorized window treatments, and voice-controlled home automation deliver exceptional convenience while remaining discreetly integrated into the overall design aesthetic.",
  },
  {
    heading: "Sustainable Luxury for the Future",
    body: "Contemporary luxury embraces sustainability without compromising sophistication. Responsibly sourced materials, energy-efficient lighting, eco-conscious finishes, and durable craftsmanship allow homeowners to create beautiful interiors that prioritize both environmental responsibility and long-term value.",
  },
  {
    heading: "Creating Timeless Living Spaces",
    body: "Rather than following short-lived trends, luxury interior design focuses on creating spaces that remain elegant through changing lifestyles and design movements. Thoughtful space planning, premium materials, exceptional aesthetics ensure every home continues to deliver comfort, beauty, and lasting value for generations.",
  },
  {
    heading: "Conclusion",
    body: "Luxury interior design is ultimately about creating homes that are beautiful, functional, and deeply personal. By embracing timeless materials, bespoke craftsmanship, innovative technology, and thoughtful design principles, modern homes become enduring expressions of refined living.",
  },
];

const DEFAULT_SECTIONS_RU: ArticleParagraph[] = [
  {
    heading: "Введение",
    body: "Современный премиальный дизайн интерьеров стал тонким балансом вневременной элегантности, ремесленного мастерства и продуманной функциональности. Сегодня частные резиденции проектируются не ради внешнего эффекта, а ради глубокого тактильного комфорта, естественного света и долговечности каждой детали.",
  },
  {
    heading: "Эстетика теплого минимализма",
    body: "Роскошь уходит от избыточного декора в сторону спокойного, обволакивающего минимализма. Чистая геометрия архитектуры, мягкая природная палитра и индивидуально спроектированная мебель формируют пространство, в котором легко дышать и отдыхать.",
  },
  {
    heading: "Натуральные материалы вне времени",
    body: "Подлинные природные фактуры остаются основой статусного интерьера. Травертин, мрамор, брашированный дуб, орех и фактурный лен наполняют дом глубиной и с годами приобретают благородную патину.",
  },
  {
    heading: "Архитектурный свет как искусство",
    body: "Световые сценарии определяют настроение пространства в разное время суток. Скульптурные светильники, скрытая линейная подсветка и мягкий отраженный свет подчеркивают пластику стен и фактуру натурального камня.",
  },
  {
    heading: "Плавный переход между домом и природой",
    body: "Панорамное остекление, открытые планировки и внутренние дворики стирают границу между интерьером и ландшафтом, впуская внутрь максимум дневного света и воздуха.",
  },
  {
    heading: "Заключение",
    body: "Вневременной интерьер создается на стыке честных материалов, точной эргономики и индивидуального характера владельцев. Инвестиции в продуманную архитектуру пространства обеспечивают комфорт и актуальность дома на десятилетия вперед.",
  },
];

export const BLOG_POSTS: BlogPostEntry[] = [
  {
    slug: "luxury-interior-design-trends",
    coverImg: "/journal/article-1.jpg",
    authorAvatar: "/avatars/client-2.jpg",
    en: {
      title: "LUXURY INTERIOR DESIGN TRENDS FOR MODERN HOMES",
      date: "JUN 25, 2026",
      category: "INTERIOR DESIGN",
      authorName: "DANIEL HARRINGTON",
      sections: DEFAULT_SECTIONS_EN,
    },
    ru: {
      title: "ТРЕНДЫ ПРЕМИАЛЬНОГО ДИЗАЙНА ИНТЕРЬЕРОВ ДЛЯ СОВРЕМЕННЫХ ДОМОВ",
      date: "25 ИЮНЯ, 2026",
      category: "ДИЗАЙН ИНТЕРЬЕРОВ",
      authorName: "ДЭНИЕЛ ХАРРИНГТОН",
      sections: DEFAULT_SECTIONS_RU,
    },
  },
  {
    slug: "functional-living-spaces-style",
    coverImg: "/journal/article-2.jpg",
    authorAvatar: "/avatars/client-1.jpg",
    en: {
      title: "HOW TO CREATE FUNCTIONAL LIVING SPACES STYLE",
      date: "JUN 22, 2026",
      category: "SPACE PLANNING",
      authorName: "ETHAN BROOKS",
      sections: DEFAULT_SECTIONS_EN,
    },
    ru: {
      title: "КАК СОЗДАТЬ ФУНКЦИОНАЛЬНОЕ ЖИЛОЕ ПРОСТРАНСТВО С ХАРАКТЕРОМ",
      date: "22 ИЮНЯ, 2026",
      category: "ПЛАНИРОВКА",
      authorName: "ИТАН БРУКС",
      sections: DEFAULT_SECTIONS_RU,
    },
  },
  {
    slug: "choosing-perfect-materials",
    coverImg: "/journal/article-3.jpg",
    authorAvatar: "/avatars/client-3.jpg",
    en: {
      title: "CHOOSING PERFECT MATERIALS FOR A TIMELESS INTERIOR",
      date: "MAY 18, 2026",
      category: "MATERIALS",
      authorName: "OLIVER HAYES",
      sections: DEFAULT_SECTIONS_EN,
    },
    ru: {
      title: "ВЫБОР ИДЕАЛЬНЫХ МАТЕРИАЛОВ ДЛЯ ВНЕВРЕМЕННОГО ИНТЕРЬЕРА",
      date: "18 МАЯ, 2026",
      category: "МАТЕРИАЛЫ",
      authorName: "ОЛИВЕР ХЕЙС",
      sections: DEFAULT_SECTIONS_RU,
    },
  },
  {
    slug: "designing-timeless-spaces",
    coverImg: "/journal/article-4.jpg",
    authorAvatar: "/avatars/client-4.jpg",
    en: {
      title: "DESIGNING TIMELESS SPACES FOR MODERN LIVING",
      date: "APRIL 12, 2026",
      category: "ARCHITECTURE",
      authorName: "LUCAS BENNETT",
      sections: DEFAULT_SECTIONS_EN,
    },
    ru: {
      title: "ПРОЕКТИРОВАНИЕ ВНЕВРЕМЕННЫХ ПРОСТРАНСТВ ДЛЯ СОВРЕМЕННОЙ ЖИЗНИ",
      date: "12 АПРЕЛЯ, 2026",
      category: "АРХИТЕКТУРА",
      authorName: "ЛУКАС БЕННЕТТ",
      sections: DEFAULT_SECTIONS_RU,
    },
  },
  {
    slug: "interiors-stand-test-of-time",
    coverImg: "/journal/article-5.jpg",
    authorAvatar: "/avatars/client-5.jpg",
    en: {
      title: "CREATING INTERIORS THAT STAND THE TEST OF TIME",
      date: "MARCH 17, 2026",
      category: "RESIDENTIAL",
      authorName: "NATHAN FOSTER",
      sections: DEFAULT_SECTIONS_EN,
    },
    ru: {
      title: "СОЗДАНИЕ ИНТЕРЬЕРОВ, ВЫДЕРЖИВАЮЩИХ ИСПЫТАНИЕ ВРЕМЕНЕМ",
      date: "17 МАРТА, 2026",
      category: "ЖИЛЫЕ ИНТЕРЬЕРЫ",
      authorName: "НЕЙТАН ФОСТЕР",
      sections: DEFAULT_SECTIONS_RU,
    },
  },
  {
    slug: "crafting-interiors-design-character",
    coverImg: "/journal/article-6.jpg",
    authorAvatar: "/avatars/client-2.jpg",
    en: {
      title: "CRAFTING INTERIORS WITH TIMELESS DESIGN CHARACTER",
      date: "FEBRUARY 12, 2026",
      category: "STYLING",
      authorName: "DANIEL CARTER",
      sections: DEFAULT_SECTIONS_EN,
    },
    ru: {
      title: "ФОРМИРОВАНИЕ ИНТЕРЬЕРОВ С ИНДИВИДУАЛЬНЫМ ХАРАКТЕРОМ",
      date: "12 ФЕВРАЛЯ, 2026",
      category: "СТАЙЛИНГ",
      authorName: "ДЭНИЕЛ КАРТЕР",
      sections: DEFAULT_SECTIONS_RU,
    },
  },
];

export function getBlogPostBySlug(slug: string | undefined): BlogPostEntry {
  return BLOG_POSTS.find((post) => post.slug === slug) || BLOG_POSTS[0];
}
