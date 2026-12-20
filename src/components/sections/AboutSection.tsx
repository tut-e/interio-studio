import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { PartnersStrip } from "./PartnersStrip";

interface StatItem {
  label: string;
  value: string;
  desc: string;
}

interface AboutSectionProps {
  showPartners?: boolean;
}

export function AboutSection({ showPartners = true }: AboutSectionProps) {
  const { t } = useTranslation();
  const [woodImgError, setWoodImgError] = useState(false);

  const stats = t("about.stats", { returnObjects: true }) as StatItem[];

  return (
    <section
      id="about"
      data-theme="light"
      className="relative w-full bg-[#F3F3F3] text-[#111111] px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto py-12 sm:py-16 lg:py-24">
        {showPartners && <PartnersStrip />}

        {/* Центральный блок: слева OUR JOURNEY //, справа 3D INTERIO и манифест */}
        <div
          className={`px-4 sm:px-6 ${
            showPartners ? "pt-20 sm:pt-28 lg:pt-36" : "pt-8 sm:pt-12"
          } pb-16 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start`}
        >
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
