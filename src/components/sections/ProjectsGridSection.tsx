import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

export interface ProjectCatalogItem {
  slug: string;
  location: string;
  year: string;
  title: string;
}

const GRID_IMAGES = [
  "/projects/project-1.jpg", // Колонка 1, верх (стандарт)
  "/projects/project-4.jpg", // Колонка 1, низ (высокая)
  "/projects/project-2.jpg", // Колонка 2, верх (высокая)
  "/projects/project-5.jpg", // Колонка 2, низ (стандарт)
  "/projects/project-3.jpg", // Колонка 3, верх (стандарт)
  "/projects/project-6.jpg", // Колонка 3, низ (высокая)
];

export function ProjectsGridSection() {
  const { t } = useTranslation();

  const items = t("projectsPage.items", {
    returnObjects: true,
  }) as ProjectCatalogItem[];
  const safeItems = Array.isArray(items) ? items : [];

  // Группируем по 2 карточки в 3 колонки для идеального masonry-выравнивания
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
                    className="group border-b border-black/[0.06] bg-white/40 hover:bg-white transition-colors duration-300"
                  >
                    <Link
                      to={`/projects/${item.slug}`}
                      className="block p-5 sm:p-6"
                    >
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
                    </Link>
                  </motion.article>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
