import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "motion/react";

interface ArticleItem {
  date: string;
  title: string;
  excerpt: string;
}

const ARTICLE_IMAGES = [
  "/journal/article-1.jpg",
  "/journal/article-2.jpg",
  "/journal/article-3.jpg",
];

// Разные пропорции картинок, повторяющие ступенчатый ритм макета (1-я средняя, 2-я высокая, 3-я широкая)
const CARD_ASPECTS = ["aspect-[4/3.8]", "aspect-[4/4.9]", "aspect-[4/2.75]"];

export function JournalSection() {
  const { t } = useTranslation();
  const [selectedArticle, setSelectedArticle] = useState<number | null>(null);

  const articles = t("journal.articles", {
    returnObjects: true,
  }) as ArticleItem[];
  const safeArticles = Array.isArray(articles) ? articles : [];

  return (
    <section
      id="journal"
      data-theme="light"
      className="relative w-full bg-[#F5F5F5] text-[#111111] py-20 sm:py-28 lg:py-32 px-4 sm:px-8 border-t border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Верхняя шапка: EXPERT INSIGHTS // слева и JOURNAL *(DESIGN CONVERSATIONS) по центру */}
        <div className="mb-14 sm:mb-20">
          <div className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase mb-3 sm:mb-0">
            {t("journal.sectionTag")}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center sm:items-baseline gap-1 sm:gap-2">
            <h2 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.02em] leading-none uppercase text-[#111111]">
              {t("journal.title")}
            </h2>
            <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase">
              {t("journal.badge")}
            </span>
          </div>
        </div>

        {/* Сетка из 3 карточек разной высоты (выровнены по верхнему краю) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-start">
          {safeArticles.map((article, idx) => {
            const imgSrc = ARTICLE_IMAGES[idx % ARTICLE_IMAGES.length];
            const aspectClass = CARD_ASPECTS[idx % CARD_ASPECTS.length];

            return (
              <motion.article
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                onClick={() => setSelectedArticle(idx)}
                className="group bg-white rounded-[6px] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-md transition-all duration-300 cursor-pointer"
              >
                {/* Изображение статьи */}
                <div
                  className={`w-full overflow-hidden bg-zinc-200 ${aspectClass}`}
                >
                  <img
                    src={imgSrc}
                    alt={article.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Нижняя белая плашка с датой и заголовком */}
                <div className="p-5 sm:p-6">
                  <div className="text-[10px] font-medium tracking-[0.08em] text-zinc-400 uppercase mb-2">
                    {article.date}
                  </div>
                  <h3 className="text-sm sm:text-base font-medium leading-snug tracking-[-0.01em] text-[#141414] group-hover:text-black">
                    {article.title}
                  </h3>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Модальное окно быстрого чтения статьи при клике */}
      <AnimatePresence>
        {selectedArticle !== null && safeArticles[selectedArticle] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#111111] max-w-xl w-full rounded-[8px] overflow-hidden shadow-2xl"
            >
              <div className="aspect-[16/9] w-full bg-zinc-200 overflow-hidden">
                <img
                  src={ARTICLE_IMAGES[selectedArticle % ARTICLE_IMAGES.length]}
                  alt={safeArticles[selectedArticle].title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-medium tracking-[0.1em] text-zinc-400 uppercase">
                    {safeArticles[selectedArticle].date}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(null)}
                    className="text-xs uppercase tracking-wider text-zinc-400 hover:text-black cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111111] mb-3">
                  {safeArticles[selectedArticle].title}
                </h3>

                <p className="text-sm leading-relaxed text-zinc-600">
                  {safeArticles[selectedArticle].excerpt}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
