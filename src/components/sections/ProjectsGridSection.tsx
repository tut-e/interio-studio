import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";

export interface ProjectCatalogItem {
  slug: string;
  location: string;
  year: string;
  title: string;
}

const GRID_IMAGES = [
  "/projects/project-1.jpg",
  "/projects/project-4.jpg",
  "/projects/project-2.jpg",
  "/projects/project-5.jpg",
  "/projects/project-3.jpg",
  "/projects/project-6.jpg",
];

export function ProjectsGridSection() {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<{
    item: ProjectCatalogItem;
    img: string;
  } | null>(null);

  const items = t("projectsPage.items", {
    returnObjects: true,
  }) as ProjectCatalogItem[];
  const safeItems = Array.isArray(items) ? items : [];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };

    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected]);

  const columns = [
    [
      { item: safeItems[0], img: GRID_IMAGES[0], tall: false, idx: 0 },
      { item: safeItems[1], img: GRID_IMAGES[1], tall: true, idx: 1 },
    ],
    [
      { item: safeItems[2], img: GRID_IMAGES[2], tall: true, idx: 2 },
      { item: safeItems[3], img: GRID_IMAGES[3], tall: false, idx: 3 },
    ],
    [
      { item: safeItems[4], img: GRID_IMAGES[4], tall: false, idx: 4 },
      { item: safeItems[5], img: GRID_IMAGES[5], tall: true, idx: 5 },
    ],
  ];

  return (
    <section
      data-theme="light"
      className="relative w-full bg-[#F5F5F5] text-[#111111] py-16 sm:py-24 lg:py-28 px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-black/[0.06]">
          {columns.map((col, colIdx) => (
            <div
              key={colIdx}
              className="flex flex-col border-r border-black/[0.06]"
            >
              {col.map(({ item, img, tall, idx }) => {
                if (!item) return null;

                return (
                  <motion.article
                    key={item.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.55, delay: idx * 0.06 }}
                    onClick={() => setSelected({ item, img })}
                    className="group border-b border-black/[0.06] bg-white/40 hover:bg-white transition-colors duration-300 cursor-pointer"
                  >
                    <div className="block p-5 sm:p-6">
                      {/* Верх карточки: Локация и год */}
                      <div className="flex items-center justify-between text-[11px] sm:text-xs font-medium text-zinc-400 mb-5">
                        <span>{item.location}</span>
                        <span>{item.year}</span>
                      </div>

                      {/* Фото интерьера */}
                      <div
                        className={`w-full overflow-hidden rounded-[4px] bg-zinc-200 mb-5 ${
                          tall ? "aspect-[4/5.2]" : "aspect-[4/4.1]"
                        }`}
                      >
                        <img
                          src={img}
                          alt={item.title}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      </div>

                      {/* Название проекта */}
                      <h3 className="text-base sm:text-lg font-medium tracking-[-0.01em] text-[#111111] group-hover:text-black">
                        {item.title}
                      </h3>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Лайтбокс для просмотра фото без серых полей по бокам */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex flex-col max-w-[92vw]"
            >
              {/* Верхняя панель над фото */}
              <div className="w-full flex items-center justify-between gap-4 text-white mb-3">
                <div className="truncate">
                  <span className="text-sm sm:text-base font-medium">
                    {selected.item.title}
                  </span>
                  <span className="text-xs text-white/50 ml-3">
                    {selected.item.location} {selected.item.year}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <Link
                    to={`/projects/${selected.item.slug}`}
                    onClick={() => setSelected(null)}
                    className="px-4 py-1.5 rounded-full bg-white text-[#111111] hover:bg-zinc-200 text-[10px] sm:text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors"
                  >
                    {t("projectsPage.viewCase", "Подробнее →")}
                  </Link>

                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close preview"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Полноразмерное изображение */}
              <img
                src={selected.img}
                alt={selected.item.title}
                className="max-h-[82vh] max-w-[92vw] w-auto h-auto rounded-[6px] shadow-2xl block"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
