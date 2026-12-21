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
  ratingCaption?: string;
  showAvatars?: boolean;
  badgeTitle?: string;
  fadeBorders?: boolean;
}

export function PageHero({
  title,
  bgPoster = "/about-hero.jpg",
  bgVideo,
  stylizeO = true,
  ratingCaption,
  showAvatars = true,
  badgeTitle,
  fadeBorders = false,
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
    const oIndex = stylizeO ? upper.search(/[OО]/) : -1;

    if (oIndex === -1) {
      return <span>{upper}</span>;
    }

    const before = upper.slice(0, oIndex);
    const after = upper.slice(oIndex + 1);

    return (
      <span className="inline-flex items-baseline justify-center whitespace-pre">
        <span>{before}</span>
        <span
          className="inline-block rounded-full border-white w-[1.62em] h-[0.72em] border-[0.125em] mx-[0.04em] self-center"
          aria-label="О"
        />
        <span>{after}</span>
      </span>
    );
  };

  const ratingCard = (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="relative w-full border-y border-white/10 py-4 px-5 sm:px-6 flex items-center justify-center gap-4"
    >
      <span className="absolute top-1.5 left-4 text-[6px] leading-none text-white/35">
        ▪▪
      </span>

      <div className="flex items-center gap-3.5 pt-1">
        {showAvatars && (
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
        )}

        <div className={showAvatars ? "text-left" : "text-center"}>
          {badgeTitle ? (
            <div className="text-[11px] font-semibold tracking-[0.08em] text-white uppercase leading-tight">
              {badgeTitle}
            </div>
          ) : (
            <div
              className={`flex items-center gap-1.5 text-[11px] font-medium text-white leading-tight ${
                showAvatars ? "" : "justify-center"
              }`}
            >
              <span className="tracking-tight text-white">★★★★★</span>
              <span>{t("hero.rating")}</span>
            </div>
          )}
          <p className="text-[8.5px] tracking-[0.08em] text-white/65 uppercase mt-0.5 leading-tight">
            {ratingCaption || t("hero.ratingCaption")}
          </p>
        </div>
      </div>

      <span className="absolute bottom-1.5 right-4 text-[6px] leading-none text-white/35">
        ▪▪
      </span>
    </motion.div>
  );

  const titleHeading = (
    <motion.h1
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="font-sans font-bold tracking-[-0.03em] leading-[1.05] text-white text-[11vw] sm:text-[10vw] xl:text-[144px] select-none px-4 break-words"
    >
      {renderStylizedTitle(title)}
    </motion.h1>
  );

  return (
    <section className="relative w-full min-h-screen bg-[#09090B] text-white px-4 sm:px-8 pb-8 sm:pb-12 lg:pb-24 flex flex-col justify-between overflow-hidden">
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

      {/* Внешние боковые границы контейнера */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 ${
          fadeBorders ? "bottom-8 sm:bottom-12 lg:bottom-0" : "bottom-0"
        } z-10 px-4 sm:px-8`}
      >
        <div
          className={`max-w-[1600px] h-full mx-auto border-x border-white/10 ${
            fadeBorders
              ? "lg:[mask-image:linear-gradient(to_bottom,black_0%,black_62%,transparent_100%)] lg:[-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_62%,transparent_100%)]"
              : ""
          }`}
        />
      </div>

      {/* МОБИЛЬНАЯ ВЕРСИЯ: Заголовок сверху под шапкой */}
      <div className="relative z-20 max-w-[1600px] w-full mx-auto pt-24 lg:hidden text-center">
        {titleHeading}
      </div>

      {/* МОБИЛЬНАЯ ВЕРСИЯ: Карточка рейтинга / статуса внизу экрана */}
      <div className="relative z-20 max-w-[1600px] w-full mx-auto mt-auto lg:hidden">
        {ratingCard}
      </div>

      {/* ДЕСКТОПНАЯ ВЕРСИЯ: Линии от самого верха до карточки */}
      <div className="hidden lg:flex relative z-20 max-w-[1600px] w-full mx-auto flex-1">
        <div className="flex-1 border-r border-white/10" />

        <div className="w-[440px] xl:w-[480px] flex flex-col justify-end pt-28">
          {ratingCard}
        </div>

        <div className="flex-1 border-l border-white/10" />
      </div>

      {/* ДЕСКТОПНАЯ ВЕРСИЯ: Гигантский заголовок внизу */}
      <div className="hidden lg:block relative z-20 max-w-[1600px] w-full mx-auto pt-12 text-center">
        {titleHeading}
      </div>
    </section>
  );
}
