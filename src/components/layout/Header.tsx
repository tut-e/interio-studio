import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "motion/react";
import { InterioWordmark } from "../ui/InterioWordmark";

export function Header() {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const currentLang = i18n.language?.startsWith("en") ? "en" : "ru";

  const toggleLanguage = () => {
    i18n.changeLanguage(currentLang === "ru" ? "en" : "ru");
  };

  // Блокируем скролл страницы при открытом меню
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const menuLinks = [
    { label: t("nav.about"), href: "#about" },
    { label: t("nav.projects"), href: "#portfolio" },
    { label: t("nav.services"), href: "#services" },
    { label: t("nav.calculator"), href: "#calculator" },
    { label: t("nav.contact"), href: "#contact" },
  ];

  return (
    <>
      {/* Верхняя навигационная панель */}
      <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8">
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 lg:grid-cols-4 border-x border-white/10">
          {/* Колонка 1: Логотип */}
          <div className="py-6 px-4 sm:px-6 lg:border-r border-white/10 flex items-center justify-between">
            <a
              href="#"
              className="text-xs sm:text-sm font-semibold tracking-[0.08em] text-white uppercase"
            >
              INTERIO<sup className="text-[9px] ml-0.5 font-normal">®</sup>
            </a>
          </div>

          {/* Колонка 2: ABOUT + PROJECT */}
          <div className="hidden lg:flex py-6 px-6 border-r border-white/10 items-center justify-between text-[11px] tracking-[0.14em] text-white/80 uppercase">
            <a href="#about" className="hover:text-white transition-colors">
              {t("nav.about")}
            </a>
            <a href="#portfolio" className="hover:text-white transition-colors">
              {t("nav.projects")}
            </a>
          </div>

          {/* Колонка 3: BLOG / SERVICES */}
          <div className="hidden lg:flex py-6 px-6 border-r border-white/10 items-center justify-between text-[11px] tracking-[0.14em] text-white/80 uppercase">
            <a href="#services" className="hover:text-white transition-colors">
              {t("nav.services")}
            </a>
            <a
              href="#calculator"
              className="hover:text-white transition-colors"
            >
              {t("nav.calculator")}
            </a>
          </div>

          {/* Колонка 4: CONTACT + RU/EN + Бургер (=) */}
          <div className="py-6 px-4 sm:px-6 flex items-center justify-end lg:justify-between gap-6">
            <a
              href="#contact"
              className="hidden lg:inline-block text-[11px] tracking-[0.14em] text-white/80 hover:text-white transition-colors uppercase"
            >
              {t("nav.contact")}
            </a>

            <div className="flex items-center gap-5">
              {/* Компактный переключатель языка */}
              <button
                onClick={toggleLanguage}
                className="text-[11px] tracking-[0.14em] text-white/60 hover:text-white transition-colors uppercase cursor-pointer"
                title="Switch language"
              >
                {currentLang === "ru" ? "EN" : "RU"}
              </button>

              {/* Кнопка открытия меню (две горизонтальные линии как в макете) */}
              <button
                onClick={() => setMenuOpen(true)}
                className="p-2 -mr-2 group cursor-pointer focus:outline-none"
                aria-label="Open menu"
              >
                <div className="w-7 flex flex-col gap-[6px]">
                  <span className="h-[1.5px] w-full bg-white group-hover:bg-white/70 transition-colors" />
                  <span className="h-[1.5px] w-full bg-white group-hover:bg-white/70 transition-colors" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Полноэкранное меню-оверлей (Скриншот 2) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 bg-[#08080A] px-4 sm:px-8 flex flex-col justify-between overflow-y-auto"
          >
            <div className="max-w-[1600px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-4 border-x border-white/10">
              {/* Колонка 1: Логотип сверху */}
              <div className="p-6 lg:border-r border-white/10 flex items-start justify-between">
                <a
                  href="#"
                  onClick={() => setMenuOpen(false)}
                  className="text-xs sm:text-sm font-semibold tracking-[0.08em] text-white uppercase"
                >
                  INTERIO<sup className="text-[9px] ml-0.5 font-normal">®</sup>
                </a>

                {/* Кнопка закрытия для мобильных */}
                <button
                  onClick={() => setMenuOpen(false)}
                  className="lg:hidden text-white/80 hover:text-white p-1"
                  aria-label="Close menu"
                >
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Колонка 2: Список крупных пунктов меню */}
              <div className="lg:border-r border-white/10 flex flex-col justify-center py-8 lg:py-0">
                <nav className="flex flex-col border-t border-white/10">
                  {menuLinks.map((item, idx) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 * idx, duration: 0.4 }}
                      className="px-6 py-5 border-b border-white/10 text-xl sm:text-2xl font-normal tracking-[0.04em] text-white/90 hover:text-white hover:bg-white/[0.03] transition-colors uppercase"
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </nav>
              </div>

              {/* Колонки 3 и 4: Кнопка закрытия + Карточка-превью интерьера */}
              <div className="lg:col-span-2 p-6 flex flex-col justify-between">
                {/* Верхний правый угол: переключатель языка и крестик */}
                <div className="hidden lg:flex items-center justify-end gap-6">
                  <button
                    onClick={toggleLanguage}
                    className="text-xs tracking-[0.15em] text-white/60 hover:text-white uppercase cursor-pointer"
                  >
                    {currentLang === "ru" ? "ENGLISH" : "РУССКИЙ"}
                  </button>

                  <button
                    onClick={() => setMenuOpen(false)}
                    className="text-white/80 hover:text-white p-2 -mr-2 transition-transform duration-300 hover:rotate-90 cursor-pointer"
                    aria-label="Close menu"
                  >
                    <svg
                      className="w-7 h-7"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Превью-карточка как в макете */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="my-auto pt-6 lg:pt-16"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-graphite">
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
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <InterioWordmark size="preview" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Нижний 4-колоночный футер внутри меню */}
            <div className="max-w-[1600px] w-full mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-x border-white/10 text-[10px] tracking-[0.14em] text-white/45 uppercase">
              <div className="py-5 px-6 sm:border-r border-white/10 flex items-center justify-between">
                <span>{t("menu.rights")}</span>
                <span className="text-[7px] text-white/30">▪</span>
              </div>

              <div className="py-5 px-6 lg:border-r border-white/10 flex items-center justify-between">
                <a
                  href="#terms"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-white transition-colors"
                >
                  {t("menu.terms")}
                </a>
                <span className="text-[7px] text-white/30">▪▪</span>
              </div>

              <div className="py-5 px-6 sm:border-r border-white/10 flex items-center justify-between">
                <a
                  href="#privacy"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-white transition-colors"
                >
                  {t("menu.privacy")}
                </a>
                <span className="text-[7px] text-white/30">▪▪▪</span>
              </div>

              <div className="py-5 px-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <a
                    href="https://t.me"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    TELEGRAM
                  </a>
                  <a
                    href="#instagram"
                    className="hover:text-white transition-colors"
                  >
                    INSTAGRAM
                  </a>
                </div>
                <span className="text-[7px] text-white/30">▪▪▪▪</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
