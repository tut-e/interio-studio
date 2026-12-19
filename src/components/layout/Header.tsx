import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

export function Header() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentLang = i18n.language?.startsWith("en") ? "en" : "ru";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const changeLanguage = (lng: "ru" | "en") => {
    i18n.changeLanguage(lng);
  };

  const navItems = [
    { label: t("header.portfolio"), href: "#portfolio" },
    { label: t("header.services"), href: "#services" },
    { label: t("header.calculator"), href: "#calculator" },
    { label: t("header.about"), href: "#about" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-obsidian/85 backdrop-blur-md border-b border-white/10 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Логотип */}
        <a href="#" className="group flex flex-col">
          <span className="font-serif text-2xl md:text-3xl tracking-[0.15em] uppercase text-ivory">
            Interio
          </span>
          <span className="text-[10px] tracking-[0.35em] uppercase text-champagne -mt-1">
            Studio
          </span>
        </a>

        {/* Десктопная навигация */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-light tracking-wider text-ivory/80 hover:text-champagne transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Правая часть: Язык + Кнопка */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 text-xs tracking-widest">
            <button
              onClick={() => changeLanguage("ru")}
              className={`cursor-pointer transition-colors ${
                currentLang === "ru"
                  ? "text-champagne font-medium"
                  : "text-muted hover:text-ivory"
              }`}
            >
              RU
            </button>
            <span className="text-white/20">/</span>
            <button
              onClick={() => changeLanguage("en")}
              className={`cursor-pointer transition-colors ${
                currentLang === "en"
                  ? "text-champagne font-medium"
                  : "text-muted hover:text-ivory"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#calculator"
            className="px-5 py-2.5 text-xs uppercase tracking-[0.15em] border border-champagne/60 text-champagne hover:bg-champagne hover:text-obsidian transition-all duration-300"
          >
            {t("header.cta")}
          </a>
        </div>

        {/* Кнопка мобильного меню */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-ivory p-2 focus:outline-none"
          aria-label="Menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span
              className={`h-[1px] bg-ivory transition-transform duration-300 ${
                mobileMenuOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`h-[1px] bg-ivory transition-opacity duration-300 ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-[1px] bg-ivory transition-transform duration-300 ${
                mobileMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Мобильное меню */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-graphite border-b border-white/10 px-6 py-8 flex flex-col gap-6">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-2xl text-ivory hover:text-champagne transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm tracking-widest">
              <button
                onClick={() => changeLanguage("ru")}
                className={
                  currentLang === "ru"
                    ? "text-champagne font-medium"
                    : "text-muted"
                }
              >
                RU
              </button>
              <span className="text-white/20">/</span>
              <button
                onClick={() => changeLanguage("en")}
                className={
                  currentLang === "en"
                    ? "text-champagne font-medium"
                    : "text-muted"
                }
              >
                EN
              </button>
            </div>

            <a
              href="#calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="px-5 py-2.5 text-xs uppercase tracking-widest bg-champagne text-obsidian font-medium"
            >
              {t("header.cta")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
