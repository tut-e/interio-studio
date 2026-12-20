import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { PageHero } from "../components/sections/PageHero";
import { BeforeAfterSlider } from "../components/ui/BeforeAfterSlider";
import { getProjectBySlug } from "../data/projectsData";
import type { ProjectCatalogItem } from "../components/sections/ProjectsGridSection";

const CATALOG_IMAGES = [
  "/projects/project-1.jpg",
  "/projects/project-4.jpg",
  "/projects/project-2.jpg",
  "/projects/project-5.jpg",
  "/projects/project-3.jpg",
  "/projects/project-6.jpg",
];

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, i18n } = useTranslation();
  const isRu = !i18n.language?.startsWith("en");

  const catalog = t("projectsPage.items", {
    returnObjects: true,
  }) as ProjectCatalogItem[];
  const safeCatalog = Array.isArray(catalog) ? catalog : [];

  const foundIndex = safeCatalog.findIndex((item) => item.slug === slug);
  const fallbackItem =
    foundIndex !== -1
      ? {
          ...safeCatalog[foundIndex],
          img: CATALOG_IMAGES[foundIndex % CATALOG_IMAGES.length],
        }
      : undefined;

  const projectEntry = getProjectBySlug(slug, fallbackItem);
  const content = isRu ? projectEntry.ru : projectEntry.en;

  // 3 других проекта для нижнего блока PROJECTS
  const relatedProjects = safeCatalog
    .map((item, idx) => ({
      ...item,
      img: CATALOG_IMAGES[idx % CATALOG_IMAGES.length],
    }))
    .filter((item) => item.slug !== projectEntry.slug)
    .slice(0, 3);

  return (
    <>
      {/* 1. Полноэкранный Hero с названием проекта */}
      <PageHero
        title={content.title}
        bgPoster={projectEntry.heroImg}
        stylizeO={false}
      />

      {/* 2. Основной контент кейса (OVERVIEW, CHALLENGE, SOLUTION, HIGHLIGHTS) */}
      <section
        data-theme="light"
        className="relative w-full bg-[#F5F5F5] text-[#111111] py-20 sm:py-28 px-4 sm:px-8 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto flex flex-col gap-24 sm:gap-32">
          {/* БЛОК 1: OVERVIEW */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            <div className="lg:col-span-4 pt-2">
              <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
                {isRu ? "ДЕТАЛИ ПРОЕКТА //" : "PROJECT DETAILS //"}
              </span>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 mb-8">
                <h2 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.02em] leading-none uppercase text-[#111111]">
                  {isRu ? "ОБЗОР" : "OVERVIEW"}
                </h2>
                <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase">
                  {isRu
                    ? "*(ВСЁ С ПЕРВОГО ВЗГЛЯДА)"
                    : "*(EVERYTHING AT A GLANCE)"}
                </span>
              </div>

              <p className="text-lg sm:text-xl lg:text-[22px] font-medium leading-[1.42] tracking-[-0.01em] text-[#141414] max-w-[740px] mb-10">
                {content.overviewText}
              </p>

              {/* Таблица характеристик */}
              <div className="max-w-[740px] border-t border-black/[0.08] mb-12">
                {content.specs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="py-3.5 border-b border-black/[0.08] flex items-center justify-between gap-4 text-[10px] sm:text-[11px] tracking-[0.08em] uppercase"
                  >
                    <span className="font-semibold text-[#111111]">
                      {spec.label}
                    </span>
                    <span className="text-zinc-500 text-right">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Широкое изображение проекта */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-[740px] aspect-[16/10] rounded-[6px] overflow-hidden bg-zinc-200 shadow-sm"
              >
                <img
                  src={projectEntry.overviewImg}
                  alt="Overview"
                  onError={(e) => {
                    e.currentTarget.src = projectEntry.heroImg;
                  }}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>

          {/* БЛОК 2: CHALLENGE */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            <div className="lg:col-span-4 pt-2">
              <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
                {isRu ? "АНАЛИЗ ПРОСТРАНСТВА //" : "SPACE ANALYSIS //"}
              </span>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 mb-8">
                <h2 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.02em] leading-none uppercase text-[#111111]">
                  {isRu ? "ЗАДАЧА" : "CHALLENGE"}
                </h2>
                <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase">
                  {isRu ? "*(ПОТРЕБНОСТИ КЛИЕНТА)" : "*(CLIENT NEEDS)"}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl lg:text-[22px] font-medium leading-[1.38] tracking-[-0.01em] text-[#141414] max-w-[740px] mb-4">
                {content.challengeSubtitle}
              </h3>

              <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-500 max-w-[740px] mb-10">
                {content.challengeText}
              </p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-[740px] aspect-[16/10] rounded-[6px] overflow-hidden bg-zinc-200 shadow-sm"
              >
                <img
                  src={projectEntry.challengeImg}
                  alt="Challenge"
                  onError={(e) => {
                    e.currentTarget.src = projectEntry.heroImg;
                  }}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>

          {/* БЛОК 3: SOLUTION + Слайдер BEFORE / AFTER */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            <div className="lg:col-span-4 pt-2">
              <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
                {isRu ? "ТРАНСФОРМАЦИЯ //" : "SPACE TRANSFORMATION //"}
              </span>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 mb-8">
                <h2 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.02em] leading-none uppercase text-[#111111]">
                  {isRu ? "РЕШЕНИЕ" : "SOLUTION"}
                </h2>
                <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase">
                  {isRu
                    ? "*(ПРОЕКТИРОВАНИЕ И РЕАЛИЗАЦИЯ)"
                    : "*(PLANNING & EXECUTION)"}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl lg:text-[22px] font-medium leading-[1.38] tracking-[-0.01em] text-[#141414] max-w-[740px] mb-4">
                {content.solutionSubtitle}
              </h3>

              <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-500 max-w-[740px] mb-10">
                {content.solutionText}
              </p>

              <div className="w-full max-w-[740px]">
                <BeforeAfterSlider
                  beforeImg={projectEntry.beforeImg}
                  afterImg={projectEntry.afterImg}
                  beforeLabel={isRu ? "ДО" : "BEFORE"}
                  afterLabel={isRu ? "ПОСЛЕ" : "AFTER"}
                />
              </div>
            </div>
          </div>

          {/* БЛОК 4: HIGHLIGHTS + Кнопка START PROJECT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            <div className="lg:col-span-4 pt-2">
              <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
                {isRu ? "КЛЮЧЕВЫЕ ДЕТАЛИ //" : "DESIGN HIGHLIGHTS //"}
              </span>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 mb-8">
                <h2 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.02em] leading-none uppercase text-[#111111]">
                  {isRu ? "ОСОБЕННОСТИ" : "HIGHLIGHTS"}
                </h2>
                <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase">
                  {isRu ? "*(ДЕТАЛИ ПРОЕКТА)" : "*(FEATURED DETAILS)"}
                </span>
              </div>

              <p className="text-lg sm:text-xl lg:text-[22px] font-medium leading-[1.42] tracking-[-0.01em] text-[#141414] max-w-[740px] mb-10">
                {content.highlightsSubtitle}
              </p>

              <div className="max-w-[740px] border-t border-black/[0.08] mb-10">
                {content.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="py-3.5 border-b border-black/[0.08] flex items-center justify-between gap-4 text-[10px] sm:text-[11px] tracking-[0.08em] uppercase"
                  >
                    <span className="font-semibold text-[#111111]">
                      {item.label}
                    </span>
                    <span className="text-zinc-500 text-right">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#111111] text-white hover:bg-zinc-800 text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors"
              >
                {isRu ? "НАЧАТЬ ПРОЕКТ" : "START PROJECT"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Нижний блок: 3 других проекта */}
      <section
        data-theme="light"
        className="relative w-full bg-[#F5F5F5] text-[#111111] py-20 sm:py-28 px-4 sm:px-8 border-t border-black/[0.06] overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-14 sm:mb-20">
            <div className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase mb-3 sm:mb-0">
              {t("projects.sectionTag")}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center sm:items-baseline gap-1 sm:gap-2">
              <h2 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.02em] leading-none uppercase text-[#111111]">
                {t("projects.title")}
              </h2>
              <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase">
                {t("projects.badge")}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-black/[0.06] items-start">
            {relatedProjects.map((proj, idx) => {
              const isTall = idx === 1;
              return (
                <article
                  key={proj.slug}
                  className="group border-r border-b border-black/[0.06] bg-white/40 hover:bg-white transition-colors duration-300"
                >
                  <Link
                    to={`/projects/${proj.slug}`}
                    className="block p-5 sm:p-6"
                  >
                    <div className="flex items-center justify-between text-[11px] sm:text-xs font-medium text-zinc-400 mb-5">
                      <span>{proj.location}</span>
                      <span>{proj.year}</span>
                    </div>

                    <div
                      className={`w-full overflow-hidden rounded-[4px] bg-zinc-200 mb-5 ${
                        isTall ? "aspect-[4/5.2]" : "aspect-[4/4.1]"
                      }`}
                    >
                      <img
                        src={proj.img}
                        alt={proj.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>

                    <h3 className="text-base sm:text-lg font-medium tracking-[-0.01em] text-[#111111]">
                      {proj.title}
                    </h3>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
