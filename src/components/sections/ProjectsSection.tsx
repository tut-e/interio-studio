import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

interface ProjectItem {
  location: string;
  year: string;
  title: string;
}

const PROJECT_IMAGES = [
  "/projects/project-1.jpg",
  "/projects/project-2.jpg",
  "/projects/project-3.jpg",
  "/projects/project-4.jpg",
];

export function ProjectsSection() {
  const { t } = useTranslation();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const items = t("projects.items", { returnObjects: true }) as ProjectItem[];
  const safeItems = Array.isArray(items) ? items : [];

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || safeItems.length <= 1) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const progress = el.scrollLeft / maxScroll;
    setActiveIndex(Math.round(progress * (safeItems.length - 1)));
  };

  const scrollByDirection = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.34;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section
      id="portfolio"
      data-theme="light"
      className="relative w-full bg-[#F5F5F5] text-[#111111] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* Верхняя шапка секции */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 mb-14 sm:mb-20">
        <div className="flex items-center justify-between mb-4 sm:mb-0">
          <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
            {t("projects.sectionTag")}
          </span>
          {/* Компактный переключатель слайдов только для десктопа */}
          <div className="hidden lg:flex items-center bg-zinc-200/80 p-1 rounded-[4px] border border-black/[0.06]">
            <button
              type="button"
              onClick={() => scrollByDirection(-1)}
              aria-label="Previous projects"
              className={`w-6 h-5 rounded-[3px] flex items-center justify-center transition-colors cursor-pointer ${
                activeIndex === 0
                  ? "bg-[#111111] text-white"
                  : "text-zinc-600 hover:text-black"
              }`}
            >
              <span className="sr-only">Prev</span>
              <svg
                className="w-3 h-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => scrollByDirection(1)}
              aria-label="Next projects"
              className={`w-6 h-5 rounded-[3px] flex items-center justify-center transition-colors cursor-pointer ${
                activeIndex > 0
                  ? "bg-[#111111] text-white"
                  : "text-zinc-600 hover:text-black"
              }`}
            >
              <span className="sr-only">Next</span>
              <svg
                className="w-3 h-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Крупный заголовок PROJECTS *(COMPLETED DESIGNS) */}
        <div className="flex flex-col sm:flex-row items-center justify-center sm:items-baseline gap-1 sm:gap-2">
          <h2 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.02em] leading-none uppercase text-[#111111]">
            {t("projects.title")}
          </h2>
          <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase">
            {t("projects.badge")}
          </span>
        </div>
      </div>

      {/* Горизонтальная лента проектов с вертикальными разделителями */}
      <div className="max-w-[1600px] mx-auto pl-4 sm:pl-8">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex items-start overflow-x-auto snap-x snap-mandatory scroll-smooth border-t border-black/[0.06] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {safeItems.map((project, idx) => {
            // Чередуем высоту карточек, как в макете (1-я и 3-я короче, 2-я и 4-я выше)
            const isTall = idx % 2 === 1;
            const imgSrc = PROJECT_IMAGES[idx % PROJECT_IMAGES.length];

            return (
              <motion.article
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="group shrink-0 w-[82%] sm:w-[46%] lg:w-[30.5%] snap-start border-r border-b border-black/[0.06] bg-white/40 hover:bg-white transition-colors duration-300 p-5 sm:p-6 flex flex-col justify-between"
              >
                {/* Верх карточки: Город и год */}
                <div className="flex items-center justify-between text-[11px] sm:text-xs font-medium text-zinc-400 mb-5">
                  <span>{project.location}</span>
                  <span>{project.year}</span>
                </div>

                {/* Фото интерьера с плавным зумом при наведении */}
                <div
                  className={`w-full overflow-hidden rounded-[4px] bg-zinc-200 mb-5 ${
                    isTall ? "aspect-[4/5.3]" : "aspect-[4/4.2]"
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Название проекта */}
                <h3 className="text-base sm:text-lg font-medium tracking-[-0.01em] text-[#111111] group-hover:text-black">
                  {project.title}
                </h3>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
