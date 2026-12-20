import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

export function NotFoundPage() {
  const { t } = useTranslation();
  const [woodImgError, setWoodImgError] = useState(false);

  return (
    <section
      data-theme="light"
      className="relative min-h-screen w-full bg-[#F5F5F5] text-[#111111] px-4 sm:px-8 flex flex-col items-center justify-center text-center overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto flex flex-col items-center"
      >
        {/* Композиция 4 [белая капсула с INTERIO] 4 */}
        <div className="flex items-center justify-center gap-3 sm:gap-6 select-none mb-8 sm:mb-10">
          <span className="text-7xl sm:text-9xl lg:text-[176px] font-semibold tracking-tighter leading-none text-[#111111]">
            4
          </span>

          {/* Белая капсула-овал (ноль), внутри которой стоит INTERIO */}
          <div className="bg-white rounded-full px-6 sm:px-11 py-4 sm:py-7 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex items-center justify-center">
            {!woodImgError ? (
              <img
                src="/interio-wood.png"
                alt="INTERIO"
                onError={() => setWoodImgError(true)}
                className="h-9 sm:h-14 lg:h-16 w-auto object-contain mix-blend-multiply"
              />
            ) : (
              <span className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-amber-950/85">
                INTERIO
              </span>
            )}
          </div>

          <span className="text-7xl sm:text-9xl lg:text-[176px] font-semibold tracking-tighter leading-none text-[#111111]">
            4
          </span>
        </div>

        {/* Крупный заголовок OOPS! PAGE NOT FOUND */}
        <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.02em] text-[#141414] uppercase mb-3">
          {t("notFound.title")}
        </h1>

        {/* Подзаголовок */}
        <p className="text-xs sm:text-sm text-zinc-500 max-w-md mb-8">
          {t("notFound.subtitle")}
        </p>

        {/* Чёрная кнопка-пилюля BACK TO HOME */}
        <Link
          to="/"
          className="px-7 py-3.5 rounded-full bg-[#111111] text-white hover:bg-zinc-800 text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors"
        >
          {t("notFound.backHome")}
        </Link>
      </motion.div>
    </section>
  );
}
