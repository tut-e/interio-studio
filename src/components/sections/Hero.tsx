import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { InterioWordmark } from "../ui/InterioWordmark";

export function Hero() {
  const { t } = useTranslation();

  const bottomColumns = [
    { label: t("hero.cols.col1"), dots: "▪", href: "#portfolio" },
    { label: t("hero.cols.col2"), dots: "▪▪", href: "#portfolio" },
    { label: t("hero.cols.col3"), dots: "▪▪▪", href: "#services" },
    { label: t("hero.cols.col4"), dots: "▪▪▪▪", href: "#calculator" },
  ];

  return (
    <section className="relative min-h-screen w-full bg-[#09090B] text-white px-4 sm:px-8 flex flex-col justify-between overflow-hidden">
      {/* Фоновое изображение интерьера */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.72 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        {/* Фоновое видео интерьера (бесконечный бумеранг) */}
        <motion.div
          initial={{ scale: 1.06, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.72 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <video
            src="/hero-interior.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/25 to-black/80" />
        </motion.div>
        {/* Мягкие градиенты для читаемости тонких линий и белого текста */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/25 to-black/80" />
      </motion.div>

      {/* Сквозные вертикальные линии 4-колоночной сетки на всю высоту экрана */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 px-4 sm:px-8"
      >
        <div className="max-w-[1600px] h-full mx-auto grid grid-cols-2 lg:grid-cols-4 border-x border-white/10">
          <div className="lg:border-r border-white/10 h-full" />
          <div className="hidden lg:block border-r border-white/10 h-full" />
          <div className="hidden lg:block border-r border-white/10 h-full" />
          <div className="h-full" />
        </div>
      </div>

      {/* Пустой отступ сверху под фиксированный Header */}
      <div className="h-24 shrink-0" />

      {/* Центральная зона: Блок рейтинга в 1-й колонке + Крупный логотип во всю ширину */}
      <div className="relative z-20 max-w-[1600px] w-full mx-auto mt-auto pb-8 sm:pb-12">
        {/* Блок с аватарами и рейтингом 4.9/5 (вписывается в 1-ю колонку сетки) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-4"
        >
          <div className="border-t border-white/15 pt-4 pb-6 px-4 sm:px-6 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {/* Мини-стек аватаров клиентов */}
              <div className="flex -space-x-2 shrink-0">
                {[1, 2, 3, 4].map((num) => (
                  <div
                    key={num}
                    className="w-6 h-6 rounded-full border border-black/80 bg-zinc-700 overflow-hidden flex items-center justify-center text-[9px] text-white/80"
                  >
                    <span className="font-medium">{num}</span>
                  </div>
                ))}
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-white">
                  <span className="tracking-tighter text-white">★★★★★</span>
                  <span>{t("hero.rating")}</span>
                </div>
                <p className="text-[9px] tracking-[0.08em] text-white/65 uppercase mt-0.5">
                  {t("hero.ratingCaption")}
                </p>
              </div>
            </div>

            <span className="text-[7px] text-white/35 self-end">▪▪</span>
          </div>
        </motion.div>

        {/* Гигантская типографика INTERIO® STUDIO */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="px-4 sm:px-6 pt-2"
        >
          <InterioWordmark size="hero" />
        </motion.div>
      </div>

      {/* Нижняя 4-колоночная панель с горизонтальной линией */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.55 }}
        className="relative z-20 max-w-[1600px] w-full mx-auto border-t border-white/15"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {bottomColumns.map((col, idx) => (
            <a
              key={idx}
              href={col.href}
              className="group py-6 px-4 sm:px-6 flex items-center justify-between text-[11px] tracking-[0.14em] text-white/75 hover:text-white hover:bg-white/[0.03] transition-colors uppercase border-b sm:border-b-0 border-white/10"
            >
              <span>{col.label}</span>
              <span className="text-[7px] text-white/35 group-hover:text-white/80 transition-colors">
                {col.dots}
              </span>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
