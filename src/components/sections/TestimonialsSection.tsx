import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "motion/react";

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

const CLIENT_PHOTOS = [
  "/testimonials/client-1.jpg",
  "/testimonials/client-2.jpg",
  "/testimonials/client-3.jpg",
];

export function TestimonialsSection() {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [quoteImgError, setQuoteImgError] = useState(false);

  const items = t("testimonials.items", {
    returnObjects: true,
  }) as TestimonialItem[];
  const safeItems = Array.isArray(items) ? items : [];
  const total = safeItems.length;
  const current = safeItems[activeIndex] || safeItems[0];
  const currentPhoto = CLIENT_PHOTOS[activeIndex % CLIENT_PHOTOS.length];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  if (!current) return null;

  return (
    <section
      id="testimonials"
      data-theme="light"
      className="relative w-full bg-[#F5F5F5] text-[#111111] py-20 sm:py-28 lg:py-32 px-4 sm:px-8 border-t border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Верхняя шапка: WHAT CLIENTS SAY // слева и TESTIMONIALS *(WORDS OF TRUST) по центру */}
        <div className="mb-14 sm:mb-20">
          <div className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase mb-3 sm:mb-0">
            {t("testimonials.sectionTag")}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center sm:items-baseline gap-1 sm:gap-2">
            <h2 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.02em] leading-none uppercase text-[#111111]">
              {t("testimonials.title")}
            </h2>
            <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase">
              {t("testimonials.badge")}
            </span>
          </div>
        </div>

        {/* Основная сетка: слева портрет, справа кавычки, текст с отступом и навигация */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Левая колонка (4 из 12): Портрет клиента */}
          <div className="lg:col-span-4">
            <div className="w-full max-w-[400px] mx-auto lg:mx-0 aspect-[4/4.6] rounded-[4px] overflow-hidden bg-zinc-200 shadow-sm">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentPhoto}
                  src={currentPhoto}
                  alt={current.author}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="w-full h-full object-cover object-top"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Правая колонка (8 из 12): Деревянные кавычки + цитата + подпись и кнопки */}
          <div className="lg:col-span-8 lg:pl-8 flex flex-col justify-between">
            {/* Верхняя зона с 3D-кавычками и цитатой с красной строкой */}
            <div className="pt-2 sm:pt-4">
              {/* Кавычки из макета */}
              <div className="mb-2 sm:mb-0">
                {!quoteImgError ? (
                  <img
                    src="/testimonials/quote-wood.png"
                    alt="“"
                    onError={() => setQuoteImgError(true)}
                    className="h-14 sm:h-16 lg:h-20 w-auto object-contain mix-blend-multiply select-none"
                  />
                ) : (
                  <span
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg, #9C6638 0%, #6E411E 50%, #472710 100%)",
                    }}
                    className="inline-block bg-clip-text text-transparent font-serif font-bold text-7xl sm:text-8xl leading-none select-none drop-shadow-[0_6px_10px_rgba(38,18,5,0.22)]"
                  >
                    “
                  </span>
                )}
              </div>

              {/* Текст отзыва с фирменным отступом первой строки как в макете */}
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={activeIndex}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4 }}
                  className="text-xl sm:text-2xl lg:text-[30px] font-medium leading-[1.32] tracking-[-0.015em] text-[#141414] max-w-[680px] sm:indent-28 lg:indent-36 sm:-mt-5"
                >
                  {current.quote}
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Нижняя панель: Автор слева + кнопки-пилюли ← и → справа */}
            <div className="pt-10 sm:pt-14 sm:pl-28 lg:pl-36 max-w-[680px] flex items-end justify-between gap-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`author-${activeIndex}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-sm sm:text-[15px] font-semibold text-[#111111]">
                    {current.author}
                  </div>
                  <div className="text-xs text-zinc-400 mt-0.5">
                    {current.role}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Две кнопки навигации: светлая пилюля ← и черная пилюля → */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-11 h-7 rounded-full bg-white border border-black/[0.08] text-[#111111] hover:bg-zinc-100 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-11 h-7 rounded-full bg-[#111111] text-white hover:bg-zinc-800 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
