import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

interface StatItem {
  label: string;
  value: string;
  desc: string;
}

const PARTNER_LOGOS = [
  {
    name: "particle",
    render: () => (
      <span className="text-lg sm:text-xl font-bold tracking-tight text-zinc-900">
        particle
      </span>
    ),
  },
  {
    name: "amwell",
    render: () => (
      <div className="flex items-center gap-2 text-zinc-900">
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M12 21C12 21 3 14.5 3 8.5C3 5.5 5.5 3.5 8 3.5C9.8 3.5 11.3 4.5 12 5.8C12.7 4.5 14.2 3.5 16 3.5C18.5 3.5 21 5.5 21 8.5C21 14.5 12 21 12 21Z" />
        </svg>
        <span className="text-lg sm:text-xl font-semibold tracking-tight">
          amwell
        </span>
      </div>
    ),
  },
  {
    name: "vmware",
    render: () => (
      <div className="flex items-center gap-2 text-zinc-900">
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <rect x="3" y="3" width="11" height="11" rx="2" />
          <rect x="10" y="10" width="11" height="11" rx="2" />
        </svg>
        <span className="text-lg sm:text-xl font-medium tracking-tight">
          vmware
        </span>
      </div>
    ),
  },
  {
    name: "Dropbox",
    render: () => (
      <div className="flex items-center gap-2 text-zinc-900">
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 2L0 6l6 4 6-4-6-4zm12 0l-6 4 6 4 6-4-6-4zM0 14l6 4 6-4-6-4-6 4zm18-4l-6 4 6 4 6-4-6-4zM6 19.5l6 4 6-4-6-4-6 4z" />
        </svg>
        <span className="text-lg sm:text-xl font-bold tracking-tight">
          Dropbox
        </span>
      </div>
    ),
  },
  {
    name: "USER",
    render: () => (
      <div className="flex items-center gap-2 text-zinc-900">
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M5 4v11a7 7 0 0014 0V4" />
          <path d="M10 4v9a2 2 0 004 0V4" />
        </svg>
        <span className="text-base sm:text-lg font-extrabold tracking-wider">
          USER
        </span>
      </div>
    ),
  },
];

export function AboutSection() {
  const { t } = useTranslation();
  const [woodImgError, setWoodImgError] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const stats = t("about.stats", { returnObjects: true }) as StatItem[];

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const progress = el.scrollLeft / maxScroll;
    const index = Math.round(progress * (PARTNER_LOGOS.length - 1));
    setActiveSlide(index);
  };

  const scrollToSlide = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - el.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      if (window.innerWidth >= 1024) return;
      const nextIndex = (activeSlide + 1) % PARTNER_LOGOS.length;
      scrollToSlide(nextIndex);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [activeSlide, isPaused]);

  return (
    <section
      id="about"
      data-theme="light"
      className="relative w-full bg-[#F3F3F3] text-[#111111] px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto py-12 sm:py-16 lg:py-24">
        {/* Верхняя строка: HOME RENOVATION // и *(2014 - 2026) */}
        <div className="px-4 sm:px-6 flex items-center justify-between text-[10px] sm:text-[11px] font-medium tracking-[0.12em] text-zinc-500 uppercase mb-6">
          <span>{t("about.topLabel")}</span>
          <span className="font-semibold text-zinc-800">
            {t("about.yearsRange")}
          </span>
        </div>

        {/* Полоса логотипов: свайп-карусель с автопрокруткой на мобильных и сетка 5 колонок на десктопе */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="px-4 sm:px-6"
        >
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex lg:grid lg:grid-cols-5 gap-3 sm:gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.name}
                className="shrink-0 w-[68%] sm:w-[42%] lg:w-auto snap-start bg-white rounded-md h-24 sm:h-28 px-6 flex items-center justify-center shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow duration-300"
              >
                {partner.render()}
              </div>
            ))}
          </div>

          {/* Индикаторы-точки для мобильной карусели */}
          <div className="flex lg:hidden items-center justify-center gap-2 mt-4">
            {PARTNER_LOGOS.map((partner, idx) => (
              <button
                key={partner.name}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === idx
                    ? "w-5 bg-[#111111]"
                    : "w-1.5 bg-black/20 hover:bg-black/40"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Центральный блок: слева OUR JOURNEY //, справа 3D INTERIO и манифест */}
        <div className="px-4 sm:px-6 pt-20 sm:pt-28 lg:pt-36 pb-16 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          <div className="lg:col-span-4 pt-2">
            <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.12em] text-zinc-500 uppercase">
              {t("about.journeyLabel")}
            </span>
          </div>

          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {!woodImgError ? (
                <img
                  src="/interio-wood.png"
                  alt="INTERIO"
                  onError={() => setWoodImgError(true)}
                  className="w-full max-w-[780px] h-auto object-contain mix-blend-multiply select-none mb-10 sm:mb-14"
                />
              ) : (
                <div className="font-sans font-extrabold text-6xl sm:text-8xl lg:text-[136px] tracking-tight leading-none text-amber-950/85 select-none mb-10 sm:mb-14">
                  INTERIO
                </div>
              )}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-2xl sm:text-3xl lg:text-[40px] font-medium leading-[1.22] tracking-[-0.02em] text-[#141414] max-w-[820px] indent-16 sm:indent-28 lg:indent-36"
            >
              {t("about.manifesto")}
            </motion.p>
          </div>
        </div>

        {/* Нижний ряд: 3 белые карточки статистики */}
        <div className="px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {Array.isArray(stats) &&
            stats.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.12 }}
                className="bg-white rounded-md p-6 sm:p-8 min-h-[260px] sm:min-h-[310px] flex flex-col justify-between shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.1em] text-zinc-500 uppercase">
                    {item.label}
                  </span>
                  <span className="text-[6px] tracking-[2px] text-zinc-300 select-none">
                    ▪▪▪
                  </span>
                </div>

                <div className="pt-12">
                  <div className="text-5xl sm:text-6xl lg:text-[68px] font-medium tracking-[-0.04em] leading-none text-[#111111] mb-4">
                    {item.value}
                  </div>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-500 max-w-[270px]">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
