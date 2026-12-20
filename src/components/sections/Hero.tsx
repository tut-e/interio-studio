import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { InterioWordmark } from "../ui/InterioWordmark";
import { useState, useRef, useEffect } from "react";

const CLIENT_AVATARS = [
  "/avatars/client-1.jpg",
  "/avatars/client-2.jpg",
  "/avatars/client-3.jpg",
  "/avatars/client-4.jpg",
  "/avatars/client-5.jpg",
];

export function Hero() {
  const { t } = useTranslation();

  const bottomColumns = [
    { label: t("hero.cols.col1"), dots: "▪", href: "#portfolio" },
    { label: t("hero.cols.col2"), dots: "▪▪", href: "#portfolio" },
    { label: t("hero.cols.col3"), dots: "▪▪▪", href: "#services" },
    { label: t("hero.cols.col4"), dots: "▪▪▪▪", href: "#calculator" },
  ];

  const ratingCard = (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="relative border-y border-white/10 py-4 px-4 sm:px-6 flex items-center justify-between gap-3"
    >
      <span className="absolute top-1.5 left-4 sm:left-6 text-[6px] leading-none text-white/35">
        ▪▪
      </span>

      <div className="flex items-center gap-3 pt-1">
        <div className="flex -space-x-2 shrink-0">
          {CLIENT_AVATARS.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`Client ${idx + 1}`}
              className="w-6 h-6 rounded-full border border-black/90 object-cover bg-zinc-800"
            />
          ))}
        </div>

        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-white leading-tight">
            <span className="tracking-tight text-white">★★★★★</span>
            <span>{t("hero.rating")}</span>
          </div>
          <p className="text-[8.5px] tracking-[0.08em] text-white/65 uppercase mt-0.5 leading-tight">
            {t("hero.ratingCaption")}
          </p>
        </div>
      </div>

      <span className="text-[6px] leading-none text-white/35 self-end">▪▪</span>
    </motion.div>
  );

  const wordmarkBlock = (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="px-4 sm:px-6 py-6 sm:py-8 lg:py-10"
    >
      <InterioWordmark size="hero" />
    </motion.div>
  );

  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {
      // Если браузер заблокировал автоплей (например, режим энергосбережения), останется статичный постер
    });
  }, []);

  return (
    <section className="relative min-h-screen w-full bg-[#070709] text-white px-4 sm:px-8 flex flex-col justify-between overflow-hidden">
      {/* Затемненное фоновое видео интерьера с мгновенной картинкой-заглушкой */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.48 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/hero-poster.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <video
          ref={videoRef}
          src="/hero-interior.mp4"
          poster="/hero-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onPlaying={() => setVideoReady(true)}
          className={`relative w-full h-full object-cover object-center transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/85" />
      </motion.div>

      {/* Внешняя рамка контейнера */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 px-4 sm:px-8"
      >
        <div className="max-w-[1600px] h-full mx-auto border-x border-white/10" />
      </div>

      {/* МОБИЛЬНАЯ ВЕРСИЯ: Логотип и рейтинг сразу под шапкой сверху */}
      <div className="relative z-20 max-w-[1600px] w-full mx-auto pt-22 lg:hidden">
        {wordmarkBlock}
        {ratingCard}
      </div>

      {/* ДЕСКТОПНАЯ ВЕРСИЯ: Рейтинг в 1-й колонке + крупный логотип внизу над меню */}
      <div className="hidden lg:grid relative z-20 max-w-[1600px] w-full mx-auto flex-1 grid-cols-4">
        <div className="border-r border-white/10 flex flex-col justify-end pt-28">
          {ratingCard}
        </div>
      </div>

      <div className="hidden lg:block relative z-20 max-w-[1600px] w-full mx-auto">
        {wordmarkBlock}
      </div>

      {/* Нижняя 4-колоночная панель направлений */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.55 }}
        className="relative z-20 max-w-[1600px] w-full mx-auto border-t border-white/15 mt-auto lg:mt-0"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {bottomColumns.map((col, idx) => (
            <a
              key={idx}
              href={col.href}
              className={`group py-5 lg:py-6 px-4 sm:px-6 flex items-center justify-between text-[11px] tracking-[0.14em] text-white/75 hover:text-white hover:bg-white/[0.03] transition-colors uppercase border-b sm:border-b-0 border-white/10 ${
                idx < 3 ? "lg:border-r lg:border-white/10" : ""
              }`}
            >
              <span>{col.label}</span>
              <span className="text-[6px] text-white/35 group-hover:text-white/80 transition-colors">
                {col.dots}
              </span>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
