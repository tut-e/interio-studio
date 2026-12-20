import { useRef, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "motion/react";

interface ServiceItem {
  left: string;
  right: string;
  desc: string;
}

const SERVICES_MEDIA = [
  { poster: "/services/service-1.jpg", video: "/services/service-1.mp4" },
  { poster: "/services/service-2.jpg", video: "/services/service-2.mp4" },
  { poster: "/services/service-3.jpg", video: "/services/service-3.mp4" },
  { poster: "/services/service-4.jpg", video: "/services/service-4.mp4" },
  { poster: "/services/service-5.jpg", video: "/services/service-5.mp4" },
];

export function ServicesSection() {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  const items = t("services.items", { returnObjects: true }) as ServiceItem[];
  const safeItems = Array.isArray(items) ? items : [];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!safeItems.length) return;
    const index = Math.min(
      safeItems.length - 1,
      Math.floor(latest * safeItems.length),
    );
    if (index !== activeIndex) {
      setVideoReady(false);
      setActiveIndex(index);
    }
  });

  const currentItem = safeItems[activeIndex] || {
    left: "",
    right: "",
    desc: "",
  };
  const currentMedia = SERVICES_MEDIA[activeIndex] || SERVICES_MEDIA[0];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, [activeIndex]);

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative h-[420vh] w-full bg-[#09090B] text-white"
    >
      {/* Липкий полноэкранный контейнер */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between px-4 sm:px-8 py-20 sm:py-24">
        {/* Размытый статичный JPG-фон текущего слайда */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={currentMedia.poster}
              src={currentMedia.poster}
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 1.12 }}
              animate={{ opacity: 0.45, scale: 1.08 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full object-cover blur-md"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/80" />
        </div>

        {/* Верхняя часть: WHAT WE DELIVER // слева и SERVICES *(CREATIVE SOLUTIONS) по центру */}
        <div className="relative z-20 max-w-[1600px] w-full mx-auto">
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] tracking-[0.14em] text-white/60 uppercase mb-2 sm:mb-0">
            <span>{t("services.sectionTag")}</span>
            <span className="lg:hidden">
              0{activeIndex + 1} / 0{safeItems.length}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center sm:items-baseline gap-1 sm:gap-2">
            <h2 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.02em] leading-none uppercase text-white">
              {t("services.title")}
            </h2>
            <span className="text-[9px] sm:text-[10px] tracking-[0.12em] text-white/55 uppercase">
              {t("services.badge")}
            </span>
          </div>
        </div>

        {/* Центральная композиция: внешняя тонкая рамка + ping-pong видео + боковые заголовки */}
        <div className="relative z-20 max-w-[1400px] w-full mx-auto my-auto flex items-center justify-center">
          <div className="relative w-full max-w-[680px]">
            {/* Тонкая внешняя архитектурная рамка вокруг центрального блока */}
            <div className="p-3 sm:p-5 border border-white/10">
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-zinc-900 shadow-2xl">
                {/* Мгновенный постер под видео */}
                <img
                  src={currentMedia.poster}
                  alt={`${currentItem.left} ${currentItem.right}`}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Ping-pong видео */}
                <video
                  ref={videoRef}
                  key={currentMedia.video}
                  src={currentMedia.video}
                  poster={currentMedia.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  onPlaying={() => setVideoReady(true)}
                  className={`relative w-full h-full object-cover transition-opacity duration-500 ${
                    videoReady ? "opacity-100" : "opacity-0"
                  }`}
                />

                <div className="absolute inset-0 bg-black/15 pointer-events-none" />

                {/* Водяной знак INTERIO® STUDIO в правой нижней части видео */}
                <div className="pointer-events-none select-none absolute bottom-4 right-5 flex flex-col items-center opacity-35">
                  <div className="flex items-start font-bold text-lg sm:text-xl tracking-tight leading-none text-white">
                    <span>INTERI</span>
                    <span className="inline-block w-7 h-3.5 rounded-full border-[2.5px] border-white ml-0.5 self-center" />
                    <span className="text-[8px] leading-none ml-0.5 -mt-0.5 font-normal">
                      ®
                    </span>
                  </div>
                  <span className="text-[8px] font-semibold tracking-[0.22em] text-white mt-0.5">
                    STUDIO
                  </span>
                </div>
              </div>
            </div>

            {/* Левая и правая половины заголовка услуги поверх рамок */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-between -mx-1 sm:-mx-20 lg:-mx-44">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`left-${activeIndex}`}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 18 }}
                  transition={{ duration: 0.45 }}
                  className="text-xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.02em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
                >
                  {currentItem.left}
                </motion.span>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.span
                  key={`right-${activeIndex}`}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.45 }}
                  className="text-xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.02em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] text-right"
                >
                  {currentItem.right}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Нижняя часть: описание с микро-точками по диагонали */}
        <div className="relative z-20 max-w-[1600px] w-full mx-auto flex flex-col items-center">
          <div className="relative w-full max-w-[460px] py-2 px-6 text-center sm:text-left">
            <span className="hidden sm:block absolute top-0 left-0 text-[6px] tracking-[2px] text-white/30 select-none">
              ▪▪▪▪
            </span>

            <AnimatePresence mode="wait">
              <motion.p
                key={`desc-${activeIndex}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="text-xs sm:text-[13px] text-white/75 leading-relaxed"
              >
                {currentItem.desc}
              </motion.p>
            </AnimatePresence>

            <span className="hidden sm:block absolute bottom-0 right-0 text-[6px] tracking-[2px] text-white/30 select-none">
              ▪▪▪▪
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
