import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "motion/react";
import { InterioWordmark } from "../ui/InterioWordmark";

export function Header() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLightSurface, setIsLightSurface] = useState(false);

  const currentLang = i18n.language?.startsWith("en") ? "en" : "ru";

  const toggleLanguage = () => {
    i18n.changeLanguage(currentLang === "ru" ? "en" : "ru");
  };

  useEffect(() => {
    const handleScroll = () => {
      const headerMidY = 36;
      const lightSections = document.querySelectorAll('[data-theme="light"]');

      const isOverLight = Array.from(lightSections).some((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top <= headerMidY && rect.bottom >= headerMidY;
      });

      setIsLightSurface(isOverLight);
    };

    // Небольшая задержка при смене страницы, чтобы DOM новой страницы успел смонтироваться
    const rafId = requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("scroll", handleScroll, { capture: true });
      window.removeEventListener("resize", handleScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const menuLinks = [
    { label: t("nav.about"), to: "/about" },
    { label: t("nav.projects"), to: "/projects" },
    { label: t("nav.services"), to: "/blog" },
    { label: t("nav.calculator"), to: "/#calculator" },
    { label: t("nav.contact"), to: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 transition-colors duration-300 ${
          isLightSurface
            ? "bg-[#F3F3F3]/85 backdrop-blur-md border-b border-black/[0.08]"
            : "bg-transparent"
        }`}
      >
        <div
          className={`max-w-[1600px] mx-auto py-5 sm:py-6 px-4 sm:px-6 flex items-center justify-between gap-8 transition-colors duration-300 ${
            isLightSurface ? "" : "border-x border-white/10"
          }`}
        >
          {/* Единая равномерная строка: Логотип + все пункты навигации */}
          <div className="flex items-center justify-between flex-1 lg:pr-16 xl:pr-24">
            <Link
              to="/"
              className={`inline-flex items-start text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase shrink-0 transition-colors duration-300 ${
                isLightSurface ? "text-[#111111]" : "text-white"
              }`}
            >
              <span>INTERIO</span>
              <span
                className={`text-[7px] leading-none ml-[1px] mt-[1px] font-normal transition-colors duration-300 ${
                  isLightSurface ? "text-black/70" : "text-white/85"
                }`}
              >
                ®
              </span>
            </Link>

            <nav
              className={`hidden lg:contents text-[11px] tracking-[0.14em] uppercase transition-colors duration-300 ${
                isLightSurface ? "text-black/75" : "text-white/80"
              }`}
            >
              {menuLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`transition-colors ${
                    isLightSurface ? "hover:text-black" : "hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Правая группа: Язык + Бургер */}
          <div className="flex items-center gap-5 shrink-0">
            <button
              onClick={toggleLanguage}
              className={`text-[11px] tracking-[0.14em] uppercase cursor-pointer transition-colors duration-300 ${
                isLightSurface
                  ? "text-black/60 hover:text-black"
                  : "text-white/60 hover:text-white"
              }`}
              title="Switch language"
            >
              {currentLang === "ru" ? "EN" : "RU"}
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              className="p-2 -mr-2 group cursor-pointer focus:outline-none"
              aria-label="Open menu"
            >
              <div className="w-7 flex flex-col gap-[6px]">
                <span
                  className={`h-[1.5px] w-full transition-colors duration-300 ${
                    isLightSurface
                      ? "bg-[#111111] group-hover:bg-black/60"
                      : "bg-white group-hover:bg-white/70"
                  }`}
                />
                <span
                  className={`h-[1.5px] w-full transition-colors duration-300 ${
                    isLightSurface
                      ? "bg-[#111111] group-hover:bg-black/60"
                      : "bg-white group-hover:bg-white/70"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Полноэкранное меню-оверлей */}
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
              <div className="p-6 lg:border-r border-white/10 flex items-start justify-between">
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-start text-xs sm:text-sm font-semibold tracking-[0.08em] text-white uppercase"
                >
                  <span>INTERIO</span>
                  <span className="text-[7px] leading-none ml-[1px] mt-[1px] font-normal text-white/85">
                    ®
                  </span>
                </Link>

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

              <div className="lg:border-r border-white/10 flex flex-col justify-center py-8 lg:py-0">
                <nav className="flex flex-col border-t border-white/10">
                  {menuLinks.map((item, idx) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 * idx, duration: 0.4 }}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        className="block px-6 py-5 border-b border-white/10 text-xl sm:text-2xl font-normal tracking-[0.04em] text-white/90 hover:text-white hover:bg-white/[0.03] transition-colors uppercase"
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <div className="lg:col-span-2 p-6 flex flex-col justify-between">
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

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="my-auto pt-6 lg:pt-16"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-graphite">
                    <video
                      src="/hero-interior.mp4"
                      poster="/hero-poster.jpg"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover opacity-65"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <InterioWordmark size="preview" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="max-w-[1600px] w-full mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-x border-white/10 text-[10px] tracking-[0.14em] text-white/45 uppercase">
              <div className="py-5 px-6 sm:border-r border-white/10 flex items-center justify-between">
                <span>{t("menu.rights")}</span>
                <span className="text-[7px] text-white/30">▪</span>
              </div>

              <div className="py-5 px-6 lg:border-r border-white/10 flex items-center justify-between">
                <Link
                  to="/terms"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-white transition-colors"
                >
                  {t("menu.terms")}
                </Link>
                <span className="text-[7px] text-white/30">▪▪</span>
              </div>

              <div className="py-5 px-6 sm:border-r border-white/10 flex items-center justify-between">
                <Link
                  to="/privacy"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-white transition-colors"
                >
                  {t("menu.privacy")}
                </Link>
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
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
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
