import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

export const PARTNER_LOGOS = [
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

export function PartnersStrip({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const { t } = useTranslation();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const progress = el.scrollLeft / maxScroll;
    setActiveSlide(Math.round(progress * (PARTNER_LOGOS.length - 1)));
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

  const content = (
    <>
      <div className="px-4 sm:px-6 flex items-center justify-between text-[10px] sm:text-[11px] font-medium tracking-[0.12em] text-zinc-500 uppercase mb-6">
        <span>{t("about.topLabel")}</span>
        <span className="font-semibold text-zinc-800">
          {t("about.yearsRange")}
        </span>
      </div>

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
    </>
  );

  if (!standalone) return content;

  return (
    <section
      data-theme="light"
      className="relative w-full bg-[#F5F5F5] text-[#111111] px-4 sm:px-8 pt-16 sm:pt-24 pb-6 border-t border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto">{content}</div>
    </section>
  );
}
