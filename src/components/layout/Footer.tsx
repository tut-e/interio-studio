import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { InterioWordmark } from "../ui/InterioWordmark";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="relative w-full bg-[#070709] text-white px-4 sm:px-8 overflow-hidden border-t border-white/10">
      {/* Затемненный фоновый интерьер с камином как в Hero */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-poster.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070709] via-transparent to-black/90" />
      </div>

      {/* Внешняя рамка контейнера */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 px-4 sm:px-8"
      >
        <div className="max-w-[1600px] h-full mx-auto border-x border-white/10" />
      </div>

      <div className="relative z-20 max-w-[1600px] mx-auto">
        {/* Верхний архитектурный отступ с вертикальными линиями 4 колонок */}
        <div className="grid grid-cols-2 lg:grid-cols-4 h-20 sm:h-28 lg:h-36">
          <div className="lg:border-r border-white/10" />
          <div className="hidden lg:block border-r border-white/10" />
          <div className="hidden lg:block border-r border-white/10" />
          <div />
        </div>

        {/* Шахматная навигационная сетка: границы есть ТОЛЬКО у ячеек со ссылками */}
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {/* Ячейка 1: ABOUT */}
          <Link
            to="/about"
            className="group relative border-y lg:border-r border-white/10 py-6 px-4 sm:px-6 flex items-center justify-between hover:bg-white/[0.03] transition-colors"
          >
            <span className="absolute top-1.5 left-4 sm:left-6 text-[6px] leading-none text-white/30">
              ▪▪
            </span>
            <span className="text-[11px] sm:text-xs font-medium tracking-[0.14em] text-white/85 group-hover:text-white uppercase pt-1">
              {t("footer.about")}
            </span>
            <span className="text-[6px] leading-none text-white/30 group-hover:text-white/70 self-end">
              ▪▪
            </span>
          </Link>

          {/* Ячейка 2: Пустая */}
          <div className="hidden lg:block border-r border-white/10" />

          {/* Ячейка 3: BLOG / JOURNAL */}
          <Link
            to="/blog"
            className="group relative border-y lg:border-r border-white/10 py-6 px-4 sm:px-6 flex items-center justify-between hover:bg-white/[0.03] transition-colors"
          >
            <span className="absolute top-1.5 left-4 sm:left-6 text-[6px] leading-none text-white/30">
              ▪▪
            </span>
            <span className="text-[11px] sm:text-xs font-medium tracking-[0.14em] text-white/85 group-hover:text-white uppercase pt-1">
              {t("footer.blog")}
            </span>
            <span className="text-[6px] leading-none text-white/30 group-hover:text-white/70 self-end">
              ▪▪
            </span>
          </Link>

          {/* Ячейка 4: Пустая */}
          <div className="hidden lg:block" />

          {/* Второй ряд шахматки: Ячейка 5 пустая */}
          <div className="hidden lg:block border-r border-white/10" />

          {/* Ячейка 6: PROJECT */}
          <Link
            to="/projects"
            className="group relative border-b lg:border-y lg:border-r border-white/10 py-6 px-4 sm:px-6 flex items-center justify-between hover:bg-white/[0.03] transition-colors"
          >
            <span className="absolute top-1.5 left-4 sm:left-6 text-[6px] leading-none text-white/30">
              ▪▪
            </span>
            <span className="text-[11px] sm:text-xs font-medium tracking-[0.14em] text-white/85 group-hover:text-white uppercase pt-1">
              {t("footer.project")}
            </span>
            <span className="text-[6px] leading-none text-white/30 group-hover:text-white/70 self-end">
              ▪▪
            </span>
          </Link>

          {/* Ячейка 7: Пустая */}
          <div className="hidden lg:block border-r border-white/10" />

          {/* Ячейка 8: CONTACT */}
          <Link
            to="/contact"
            className="group relative border-b lg:border-y border-white/10 py-6 px-4 sm:px-6 flex items-center justify-between hover:bg-white/[0.03] transition-colors"
          >
            <span className="absolute top-1.5 left-4 sm:left-6 text-[6px] leading-none text-white/30">
              ▪▪
            </span>
            <span className="text-[11px] sm:text-xs font-medium tracking-[0.14em] text-white/85 group-hover:text-white uppercase pt-1">
              {t("footer.contact")}
            </span>
            <span className="text-[6px] leading-none text-white/30 group-hover:text-white/70 self-end">
              ▪▪
            </span>
          </Link>
        </div>

        {/* Центральный полупрозрачный логотип INTERIO® STUDIO с единой прозрачностью */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.22, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="px-4 sm:px-6 py-16 sm:py-24 lg:py-28"
        >
          <InterioWordmark size="hero" variant="watermark" />
        </motion.div>

        {/* Нижняя 4-колоночная строка копирайта, политик и соцсетей */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/10 text-[10px] tracking-[0.14em] text-white/45 uppercase">
          <div className="py-5 px-4 sm:px-6 lg:border-r border-white/10 flex items-center justify-between border-b sm:border-b-0">
            <span>{t("footer.rights")}</span>
            <span className="text-[6px] text-white/30">▪</span>
          </div>

          <div className="py-5 px-4 sm:px-6 lg:border-r border-white/10 flex items-center justify-between border-b sm:border-b-0">
            <Link to="/terms" className="hover:text-white transition-colors">
              {t("footer.terms")}
            </Link>
            <span className="text-[6px] text-white/30">▪▪</span>
          </div>

          <div className="py-5 px-4 sm:px-6 lg:border-r border-white/10 flex items-center justify-between border-b sm:border-b-0">
            <Link to="/privacy" className="hover:text-white transition-colors">
              {t("footer.privacy")}
            </Link>
            <span className="text-[6px] text-white/30">▪▪▪</span>
          </div>

          <div className="py-5 px-4 sm:px-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                INSTAGRAM
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                FACEBOOK
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                X
              </a>
            </div>
            <span className="text-[6px] text-white/30">▪▪▪▪</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
