import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

const CLIENT_AVATARS = [
  "/avatars/client-1.jpg",
  "/avatars/client-2.jpg",
  "/avatars/client-3.jpg",
  "/avatars/client-4.jpg",
  "/avatars/client-5.jpg",
];

interface PageHeroProps {
  title: string;
  bgPoster?: string;
  bgVideo?: string;
  stylizeO?: boolean;
}

export function PageHero({
  title,
  bgPoster = "/about-hero.jpg",
  bgVideo,
  stylizeO = true,
}: PageHeroProps) {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    setVideoReady(false);
    const video = videoRef.current;
    if (!video || !bgVideo) return;
    video.muted = true;
    video.play().catch(() => {});
  }, [bgVideo]);

  const renderStylizedTitle = (text: string) => {
    const upper = text.toUpperCase();
    const oIndex = stylizeO ? upper.indexOf("O") : -1;

    if (oIndex === -1) {
      return <span>{upper}</span>;
    }

    const before = upper.slice(0, oIndex);
    const after = upper.slice(oIndex + 1);

    return (
      <span className="inline-flex items-baseline justify-center">
        <span>{before}</span>
        <span
          className="inline-block rounded-full border-white w-[1.62em] h-[0.72em] border-[0.125em] mx-[0.04em] self-center"
          aria-label="O"
        />
        <span>{after}</span>
      </span>
    );
  };

  return (
    <section className="relative w-full min-h-[68vh] sm:min-h-[76vh] bg-[#09090B] text-white px-4 sm:px-8 pt-32 pb-16 sm:pb-24 flex flex-col justify-end overflow-hidden">
      {/* Фоновое видео с мгновенной картинкой-заглушкой */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.55 }}
        transition={{ duration: 1.3, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src={bgPoster}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {bgVideo && (
          <video
            ref={videoRef}
            key={bgVideo}
            src={bgVideo}
            poster={bgPoster}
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
        )}

        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-[#09090B]" />
      </motion.div>

      {/* Сквозные вертикальные линии 4-колоночной сетки */}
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

      {/* Центральная композиция: карточка рейтинга + гигантский заголовок */}
      <div className="relative z-20 max-w-[1600px] w-full mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative border border-white/10 bg-black/25 backdrop-blur-xs py-3.5 px-5 sm:px-7 mb-8 sm:mb-10 flex items-center gap-3.5"
        >
          <span className="absolute top-1.5 left-2 text-[6px] leading-none text-white/35">
            ▪▪
          </span>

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

          <div className="text-left">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-white leading-tight">
              <span className="tracking-tight text-white">★★★★★</span>
              <span>{t("hero.rating")}</span>
            </div>
            <p className="text-[8.5px] tracking-[0.08em] text-white/65 uppercase mt-0.5 leading-tight">
              {t("hero.ratingCaption")}
            </p>
          </div>

          <span className="text-[6px] leading-none text-white/35 self-end ml-2">
            ▪▪
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans font-bold tracking-[-0.03em] leading-none text-white text-[13vw] sm:text-[11vw] xl:text-[152px] select-none"
        >
          {renderStylizedTitle(title)}
        </motion.h1>
      </div>
    </section>
  );
}
