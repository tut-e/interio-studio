import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

interface AwardItem {
  code: string;
  org: string;
  date: string;
}

export function AwardsSection() {
  const { t } = useTranslation();

  const items = t("awards.items", { returnObjects: true }) as AwardItem[];
  const safeItems = Array.isArray(items) ? items : [];

  return (
    <section
      id="awards"
      data-theme="light"
      className="relative w-full bg-[#F5F5F5] text-[#111111] py-20 sm:py-28 lg:py-32 px-4 sm:px-8 border-t border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Верхняя шапка: AWARDS & RECOGNITION // слева и AWARDS *(EXCELLENCE IN DESIGN) по центру */}
        <div className="mb-14 sm:mb-20">
          <div className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase mb-3 sm:mb-0">
            {t("awards.sectionTag")}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center sm:items-baseline gap-1 sm:gap-2">
            <h2 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.02em] leading-none uppercase text-[#111111]">
              {t("awards.title")}
            </h2>
            <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase">
              {t("awards.badge")}
            </span>
          </div>
        </div>

        {/* Список из 5 белых карточек-строк с шахматным положением бейджей */}
        <div className="flex flex-col gap-3">
          {safeItems.map((item, idx) => {
            // Нечётные индексы (0, 2, 4 -> AWARD 01, 03, 05): организация слева, пилюля правее центра, дата справа
            // Чётные индексы (1, 3 -> AWARD 02, 04): дата слева, пилюля левее центра, организация справа
            const isOddRow = idx % 2 === 0;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="bg-white rounded-[6px] px-5 sm:px-8 py-4 sm:py-5 border border-black/[0.04] shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col sm:grid sm:grid-cols-12 items-center gap-3 sm:gap-4"
              >
                {isOddRow ? (
                  <>
                    {/* Слева: Название премии */}
                    <div className="sm:col-span-5 text-xs sm:text-[13px] font-semibold tracking-[0.04em] text-[#111111] uppercase text-center sm:text-left">
                      {item.org}
                    </div>

                    {/* Правее центра: Чёрная пилюля *AWARD 01 */}
                    <div className="sm:col-span-4 flex justify-center sm:justify-end sm:pr-6">
                      <span className="px-5 py-2 rounded-full bg-[#111111] text-white text-[10px] sm:text-[11px] font-semibold tracking-[0.1em] uppercase">
                        {item.code}
                      </span>
                    </div>

                    {/* Справа: Дата */}
                    <div className="sm:col-span-3 text-[11px] sm:text-xs font-medium tracking-[0.06em] text-zinc-400 uppercase text-center sm:text-right">
                      {item.date}
                    </div>
                  </>
                ) : (
                  <>
                    {/* Слева: Дата */}
                    <div className="sm:col-span-3 text-[11px] sm:text-xs font-medium tracking-[0.06em] text-zinc-400 uppercase text-center sm:text-left order-3 sm:order-1">
                      {item.date}
                    </div>

                    {/* Левее центра: Чёрная пилюля *AWARD 02 */}
                    <div className="sm:col-span-4 flex justify-center sm:justify-start sm:pl-6 order-2">
                      <span className="px-5 py-2 rounded-full bg-[#111111] text-white text-[10px] sm:text-[11px] font-semibold tracking-[0.1em] uppercase">
                        {item.code}
                      </span>
                    </div>

                    {/* Справа: Название премии */}
                    <div className="sm:col-span-5 text-xs sm:text-[13px] font-semibold tracking-[0.04em] text-[#111111] uppercase text-center sm:text-right order-1 sm:order-3">
                      {item.org}
                    </div>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
