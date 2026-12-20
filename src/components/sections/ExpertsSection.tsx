import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "motion/react";

interface ExpertMember {
  firstName: string;
  lastName: string;
  fullName: string;
  experience: string;
  role: string;
}

const EXPERT_MEDIA = [
  {
    photo: "/experts/expert-1.jpg",
    nameImg: "/experts/name-1.png",
  },
  {
    photo: "/experts/expert-2.jpg",
    nameImg: "/experts/name-2.png",
  },
  {
    photo: "/experts/expert-3.jpg",
    leftNameImg: "/experts/name-3-left.png",
    rightNameImg: "/experts/name-3-right.png",
    nameImg: "/experts/name-3.png", // для мобильной версии, если есть общий файл
  },
  {
    photo: "/experts/expert-4.jpg",
    nameImg: "/experts/name-4.png",
  },
  {
    photo: "/experts/expert-5.jpg",
    nameImg: "/experts/name-5.png",
  },
];

export function ExpertsSection() {
  const { t } = useTranslation();
  // По умолчанию выбран 3-й эксперт по центру (Ethan Brooks, индекс 2)
  const [activeIndex, setActiveIndex] = useState(2);

  const members = t("experts.members", {
    returnObjects: true,
  }) as ExpertMember[];
  const safeMembers = Array.isArray(members) ? members : [];
  const current = safeMembers[activeIndex] || safeMembers[0];
  const currentMedia = EXPERT_MEDIA[activeIndex] || EXPERT_MEDIA[0];

  const desktopCardPlacement = [
    "lg:col-start-1 lg:col-span-2 lg:justify-self-start",
    "lg:col-start-2 lg:col-span-2 lg:justify-self-start",
    "lg:col-start-2 lg:col-span-3 lg:justify-self-center",
    "lg:col-start-3 lg:col-span-2 lg:justify-self-end",
    "lg:col-start-4 lg:col-span-2 lg:justify-self-end",
  ][activeIndex];

  if (!current) return null;

  return (
    <section
      id="experts"
      data-theme="light"
      className="relative w-full bg-[#F5F5F5] text-[#111111] py-20 sm:py-28 lg:py-32 px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Верхняя шапка: MEET OUR TEAM // слева и EXPERTS *(INTERIOR SPECIALISTS) по центру */}
        <div className="mb-14 sm:mb-20">
          <div className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase mb-3 sm:mb-0">
            {t("experts.sectionTag")}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center sm:items-baseline gap-1 sm:gap-2">
            <h2 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.02em] leading-none uppercase text-[#111111]">
              {t("experts.title")}
            </h2>
            <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase">
              {t("experts.badge")}
            </span>
          </div>
        </div>

        {/* Основная сцена */}
        <div className="relative min-h-[430px] sm:min-h-[470px] flex flex-col lg:grid lg:grid-cols-5 items-center gap-8 lg:gap-0">
          {/* Центральный эксперт (индекс 2): Имя слева от карточки */}
          {activeIndex === 2 && currentMedia.leftNameImg && (
            <AnimatePresence mode="wait">
              <motion.div
                key={`left-name-${activeIndex}`}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.45 }}
                className="hidden lg:flex lg:col-start-1 lg:col-span-2 justify-end pr-10"
              >
                <img
                  src={currentMedia.leftNameImg}
                  alt={current.firstName}
                  className="max-h-[110px] xl:max-h-[130px] w-auto object-contain mix-blend-multiply select-none"
                />
              </motion.div>
            </AnimatePresence>
          )}

          {/* Правые эксперты (индексы 3 и 4): Готовая картинка имени слева */}
          {activeIndex > 2 && currentMedia.nameImg && (
            <AnimatePresence mode="wait">
              <motion.div
                key={`side-left-${activeIndex}`}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.45 }}
                className="hidden lg:flex lg:col-start-1 lg:col-span-3 items-center justify-center pr-8"
              >
                <img
                  src={currentMedia.nameImg}
                  alt={current.fullName}
                  className="max-h-[210px] xl:max-h-[250px] w-auto object-contain mix-blend-multiply select-none"
                />
              </motion.div>
            </AnimatePresence>
          )}

          {/* Портретная карточка с размытием фона и резким квадратом фокуса на лице */}
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className={`relative z-10 w-[290px] sm:w-[340px] aspect-[3/3.65] rounded-md overflow-hidden shadow-lg bg-zinc-300 ${desktopCardPlacement}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMedia.photo}
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.3 }}
                transition={{ duration: 0.35 }}
                className="relative w-full h-full"
              >
                {/* Задний размытый слой портрета */}
                <img
                  src={currentMedia.photo}
                  alt={current.fullName}
                  className="absolute inset-0 w-full h-full object-cover object-top blur-[5px] scale-105 brightness-95"
                />

                {/* Чёткое «окно» фокуса на лице */}
                <div
                  style={{
                    clipPath: "inset(15% 27% 41% 27%)",
                  }}
                  className="absolute inset-0"
                >
                  <img
                    src={currentMedia.photo}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover object-top scale-105"
                  />
                </div>

                {/* Тонкая рамка видоискателя вокруг лица */}
                <div
                  style={{
                    top: "15%",
                    left: "27%",
                    right: "27%",
                    bottom: "41%",
                  }}
                  className="absolute border border-white/40 pointer-events-none"
                />

                {/* Подписи вокруг рамки фокуса */}
                <span className="absolute top-[10%] left-[27%] text-[9px] sm:text-[10px] font-medium tracking-[0.06em] text-white uppercase drop-shadow">
                  {current.fullName}
                </span>

                <span className="absolute top-[33%] left-[5%] max-w-[70px] text-[8px] sm:text-[9px] font-medium leading-tight tracking-[0.05em] text-white/95 uppercase drop-shadow">
                  {current.experience}
                </span>

                <span className="absolute top-[62%] left-[44%] max-w-[130px] text-[8px] sm:text-[9px] font-medium leading-tight tracking-[0.05em] text-white/95 uppercase drop-shadow">
                  {current.role}
                </span>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Центральный эксперт (индекс 2): Фамилия справа от карточки */}
          {activeIndex === 2 && currentMedia.rightNameImg && (
            <AnimatePresence mode="wait">
              <motion.div
                key={`right-name-${activeIndex}`}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.45 }}
                className="hidden lg:flex lg:col-start-4 lg:col-span-2 justify-start pl-10"
              >
                <img
                  src={currentMedia.rightNameImg}
                  alt={current.lastName}
                  className="max-h-[110px] xl:max-h-[130px] w-auto object-contain mix-blend-multiply select-none"
                />
              </motion.div>
            </AnimatePresence>
          )}

          {/* Левые эксперты (индексы 0 и 1): Готовая картинка имени справа */}
          {activeIndex < 2 && currentMedia.nameImg && (
            <AnimatePresence mode="wait">
              <motion.div
                key={`side-right-${activeIndex}`}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.45 }}
                className="hidden lg:flex lg:col-start-3 lg:col-span-3 items-center justify-center pl-8"
              >
                <img
                  src={currentMedia.nameImg}
                  alt={current.fullName}
                  className="max-h-[210px] xl:max-h-[250px] w-auto object-contain mix-blend-multiply select-none"
                />
              </motion.div>
            </AnimatePresence>
          )}

          {/* Мобильная версия: отображаем картинку имени под карточкой */}
          <div className="flex lg:hidden items-center justify-center gap-3 px-4">
            {activeIndex === 2 ? (
              <>
                <img
                  src={currentMedia.leftNameImg}
                  alt={current.firstName}
                  className="max-h-11 sm:max-h-14 w-auto object-contain mix-blend-multiply"
                />
                <img
                  src={currentMedia.rightNameImg}
                  alt={current.lastName}
                  className="max-h-11 sm:max-h-14 w-auto object-contain mix-blend-multiply"
                />
              </>
            ) : (
              <img
                src={currentMedia.nameImg}
                alt={current.fullName}
                className="max-h-24 sm:max-h-28 w-auto object-contain mix-blend-multiply"
              />
            )}
          </div>
        </div>

        {/* Нижняя интерактивная шкала с 5 миниатюрами и вертикальными насечками */}
        <div className="relative mt-12 sm:mt-16 pt-8">
          <div
            aria-hidden="true"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, rgba(0,0,0,0.08) 0px, rgba(0,0,0,0.08) 1px, transparent 1px, transparent 10px)",
            }}
            className="absolute inset-x-0 bottom-2 h-10 pointer-events-none"
          />

          <div className="relative z-10 grid grid-cols-5 gap-2 sm:gap-6 items-end">
            {safeMembers.map((member, idx) => {
              const isSelected = idx === activeIndex;
              const thumb = EXPERT_MEDIA[idx]?.photo || EXPERT_MEDIA[0].photo;

              return (
                <div key={idx} className="flex flex-col items-center">
                  <div
                    className={`hidden lg:block w-[1px] h-16 mb-2 transition-opacity duration-300 ${
                      isSelected ? "bg-black/15 opacity-100" : "opacity-0"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={member.fullName}
                    className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-[4px] overflow-hidden transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "ring-2 ring-[#111111] ring-offset-2 ring-offset-[#F5F5F5] scale-105 opacity-100 shadow-md"
                        : "opacity-55 hover:opacity-90 grayscale hover:grayscale-0"
                    }`}
                  >
                    <img
                      src={thumb}
                      alt={member.fullName}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
