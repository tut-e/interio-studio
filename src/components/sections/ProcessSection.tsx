import { useRef, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

interface MediaBoxProps {
  videoSrc: string;
  posterSrc: string;
  alt: string;
}

function ProcessMediaBox({ videoSrc, posterSrc, alt }: MediaBoxProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  return (
    <div className="relative w-full h-full min-h-[220px] overflow-hidden bg-zinc-900">
      <img
        src={posterSrc}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onPlaying={() => setReady(true)}
        className={`relative w-full h-full object-cover transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="absolute inset-0 bg-black/15 pointer-events-none" />
    </div>
  );
}

export function ProcessSection() {
  const { t } = useTranslation();

  const steps = t("process.steps", { returnObjects: true }) as ProcessStep[];
  const safeSteps = Array.isArray(steps) ? steps : [];

  const renderStepCard = (step: ProcessStep | undefined, idx: number) => {
    if (!step) return null;
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: idx * 0.1 }}
        className="p-6 sm:p-8 lg:p-9 min-h-[250px] lg:min-h-[290px] flex flex-col justify-between"
      >
        <span className="text-xs sm:text-sm font-medium tracking-wide text-white/25 select-none">
          {step.num}
        </span>

        <div className="pt-12">
          <h3 className="text-lg sm:text-xl font-medium tracking-[-0.01em] text-white mb-2.5">
            {step.title}
          </h3>
          <p className="text-xs sm:text-[13px] leading-relaxed text-white/60 max-w-[290px]">
            {step.desc}
          </p>
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="process"
      className="relative w-full bg-[#09090B] text-white px-4 sm:px-8 py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* Статичный темный интерьер на заднем плане */}
      <div className="absolute inset-0 z-0">
        <img
          src="/process/process-bg.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Верхняя шапка секции: HOW WE WORK // и PROCESS *(BEHIND THE DESIGN) */}
        <div className="mb-12 sm:mb-16">
          <div className="text-[10px] sm:text-[11px] tracking-[0.14em] text-white/55 uppercase mb-3 sm:mb-0">
            {t("process.sectionTag")}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center sm:items-baseline gap-1 sm:gap-2">
            <h2 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.02em] leading-none uppercase text-white">
              {t("process.title")}
            </h2>
            <span className="text-[9px] sm:text-[10px] tracking-[0.12em] text-white/55 uppercase">
              {t("process.badge")}
            </span>
          </div>
        </div>

        {/* Архитектурная сетка 3x3 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-white/10">
          {/* Ячейка 1 (Ряд 1, Кол 1): Видео 1 */}
          <div className="p-3 sm:p-4 border-r border-b border-white/10 min-h-[250px] lg:min-h-[290px]">
            <ProcessMediaBox
              videoSrc="/process/process-1.mp4"
              posterSrc="/process/process-1.jpg"
              alt="Process Phase 1"
            />
          </div>

          {/* Ячейка 2 (Ряд 1, Кол 2): Step 01 */}
          <div className="border-r border-b border-white/10">
            {renderStepCard(safeSteps[0], 0)}
          </div>

          {/* Ячейка 3 (Ряд 1, Кол 3): Step 02 */}
          <div className="border-r border-b border-white/10">
            {renderStepCard(safeSteps[1], 1)}
          </div>

          {/* Ячейка 4 (Ряд 2, Кол 1): Пустая архитектурная ячейка (только на десктопе) */}
          <div className="hidden lg:block border-r border-b border-white/10 min-h-[270px]" />

          {/* Ячейка 5 (Ряд 2, Кол 2): Центральный водяной знак INTERIO® STUDIO */}
          <div className="border-r border-b border-white/10 min-h-[180px] lg:min-h-[270px] flex items-center justify-center p-6">
            <div className="select-none flex flex-col items-center opacity-25">
              <div className="flex items-start font-bold text-3xl sm:text-4xl tracking-tight leading-none text-white">
                <span>INTERI</span>
                <span className="inline-block w-12 h-6 rounded-full border-[4px] border-white ml-1 self-center" />
                <span className="text-xs leading-none ml-1 -mt-1 font-normal">
                  ®
                </span>
              </div>
              <span className="text-xs font-semibold tracking-[0.26em] text-white mt-1.5">
                STUDIO
              </span>
            </div>
          </div>

          {/* Ячейка 6 (Ряд 2, Кол 3): Пустая архитектурная ячейка (только на десктопе) */}
          <div className="hidden lg:block border-r border-b border-white/10 min-h-[270px]" />

          {/* Ячейка 7 (Ряд 3, Кол 1): Step 03 */}
          <div className="border-r border-b border-white/10">
            {renderStepCard(safeSteps[2], 2)}
          </div>

          {/* Ячейка 8 (Ряд 3, Кол 2): Step 04 */}
          <div className="border-r border-b border-white/10">
            {renderStepCard(safeSteps[3], 3)}
          </div>

          {/* Ячейка 9 (Ряд 3, Кол 3): Видео 2 */}
          <div className="p-3 sm:p-4 border-r border-b border-white/10 min-h-[250px] lg:min-h-[290px]">
            <ProcessMediaBox
              videoSrc="/process/process-2.mp4"
              posterSrc="/process/process-2.jpg"
              alt="Process Phase 2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
