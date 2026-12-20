import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "motion/react";

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqSection() {
  const { t } = useTranslation();
  // Первый вопрос открыт по умолчанию, как на макете
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = t("faq.items", { returnObjects: true }) as FaqItem[];
  const safeItems = Array.isArray(items) ? items : [];

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      data-theme="light"
      className="relative w-full bg-[#F5F5F5] text-[#111111] py-20 sm:py-28 lg:py-32 px-4 sm:px-8 border-t border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Верхняя шапка: FREQUENTLY ASKED // слева и INQUIRIES *(KNOW BEFORE YOU START) по центру */}
        <div className="mb-14 sm:mb-20">
          <div className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase mb-3 sm:mb-0">
            {t("faq.sectionTag")}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center sm:items-baseline gap-1 sm:gap-2">
            <h2 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.02em] leading-none uppercase text-[#111111]">
              {t("faq.title")}
            </h2>
            <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase">
              {t("faq.badge")}
            </span>
          </div>
        </div>

        {/* Центральный стек из 6 карточек-аккордеонов */}
        <div className="max-w-[780px] mx-auto flex flex-col gap-3">
          {safeItems.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="bg-white rounded-[6px] border border-black/[0.04] shadow-[0_1px_3px_rgba(0,0,0,0.02)] transition-shadow duration-300 hover:shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                >
                  <span className="text-sm sm:text-base font-medium tracking-[-0.01em] text-[#141414]">
                    {item.question}
                  </span>

                  {/* Чёрный круглый индикатор + / - */}
                  <span className="w-5 h-5 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0 transition-transform duration-300">
                    {isOpen ? (
                      <svg
                        className="w-2.5 h-2.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path d="M5 12h14" />
                      </svg>
                    ) : (
                      <svg
                        className="w-2.5 h-2.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-7 pb-6 pt-0 text-xs sm:text-[13px] leading-relaxed text-zinc-500 max-w-[650px]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
