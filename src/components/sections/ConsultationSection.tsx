import { useState, useRef, useEffect, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

type PackageKey = "concept" | "standard" | "turnkey";

export function ConsultationSection() {
  const { t, i18n } = useTranslation();
  const isRu = !i18n.language?.startsWith("en");

  // Фоновое видео
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  // Состояние встроенного калькулятора
  const [area, setArea] = useState<number>(85);
  const [selectedPkg, setSelectedPkg] = useState<PackageKey>("standard");

  // Состояние формы
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const projectTypes = t("consultation.form.types", {
    returnObjects: true,
  }) as string[];
  const budgets = t("consultation.form.budgets", {
    returnObjects: true,
  }) as string[];

  const rate =
    Number(t(`consultation.calc.packages.${selectedPkg}.rate`)) || 7500;
  const pkgName = t(`consultation.calc.packages.${selectedPkg}.name`);
  const estimatedCost = area * rate;
  const formattedCost = estimatedCost.toLocaleString(isRu ? "ru-RU" : "en-US");
  const currency = t("consultation.calc.currency");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;

    setStatus("sending");

    const botToken = import.meta.env.VITE_TG_BOT_TOKEN;
    const chatId = import.meta.env.VITE_TG_CHAT_ID;

    const finalBudget =
      budget || `${formattedCost} ${currency} (расчёт: ${area} м², ${pkgName})`;

    const message = [
      "🏛 *Новая заявка с сайта INTERIO STUDIO*",
      "",
      `👤 *Имя:* ${name}`,
      `📞 *Контакт:* ${contact}`,
      `🏠 *Тип объекта:* ${projectType || "Не указан"}`,
      `📐 *Параметры расчёта:* ${area} м² — ${pkgName}`,
      `💰 *Бюджет / Расчёт:* ${finalBudget}`,
      details ? `📝 *Детали:* ${details}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      if (!botToken || !chatId) {
        throw new Error("Telegram credentials missing in .env");
      }

      const host = ["https://", "api", ".telegram.org"].join("");
      const apiUrl = `${host}/bot${botToken}/sendMessage`;

      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "Markdown",
        }),
      });

      if (!res.ok) throw new Error("Telegram API error");

      setStatus("success");
      setName("");
      setContact("");
      setDetails("");
    } catch (err) {
      console.error("Telegram send error:", err);
      setStatus("error");
    }
  };

  return (
    <section
      id="calculator"
      className="relative w-full min-h-screen bg-[#09090B] text-white pt-20 sm:pt-28 overflow-hidden flex flex-col justify-between"
    >
      {/* Фоновое видео с постером */}
      <div className="absolute inset-0 z-0">
        <img
          src="/consultation/bg-poster.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
        />
        <video
          ref={videoRef}
          src="/consultation/bg.mp4"
          poster="/consultation/bg-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onPlaying={() => setVideoReady(true)}
          className={`relative w-full h-full object-cover object-center transition-opacity duration-700 ${
            videoReady ? "opacity-45" : "opacity-0"
          }`}
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B] via-transparent to-[#09090B]/95" />
      </div>

      {/* Центральная вертикальная разделительная линия (на всю высоту секции) */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 w-[1px] bg-white/10 z-10"
      />

      {/* Верхняя шапка: START YOUR JOURNEY // слева и CONSULTATION *(PROJECT INQUIRY) по центру */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-8 mb-12 sm:mb-16">
        <div className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-white/55 uppercase mb-3 sm:mb-0">
          {t("consultation.sectionTag")}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center sm:items-baseline gap-1 sm:gap-2">
          <h2 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.02em] leading-none uppercase text-white">
            {t("consultation.title")}
          </h2>
          <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-white/55 uppercase">
            {t("consultation.badge")}
          </span>
        </div>
      </div>

      {/* Основная 2-колоночная зона */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 flex-1 items-end">
        {/* Левая колонка: Надпись INTERIO® на заднем плане за специалистом */}
        <div className="hidden lg:flex relative flex-col justify-end items-center pt-12 pr-8 xl:pr-14 order-1 self-end">
          <div className="relative w-full max-w-[540px] flex justify-center">
            {/* Задний слой: крупное INTERIO® за спиной специалиста, приподнято выше */}
            <div className="absolute inset-x-0 bottom-28 xl:bottom-36 z-0 flex items-center justify-center pointer-events-none select-none">
              <div className="relative inline-flex items-baseline font-bold text-[76px] xl:text-[96px] tracking-[-0.03em] leading-none text-white/[0.14]">
                <span>INTERI</span>
                <span className="relative inline-flex items-center ml-[0.03em]">
                  <span className="inline-block w-[1.72em] h-[0.72em] rounded-full border-[0.125em] border-white/[0.14]" />
                  <span className="absolute -top-[0.22em] -right-[0.95em] text-[0.42em] font-medium leading-none text-white/[0.14]">
                    ®
                  </span>

                  {/* Имя специалиста внутри вытянутой буквы O */}
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[10px] xl:text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
                    {t("consultation.specialistBadge")}
                  </span>
                </span>
              </div>
            </div>

            {/* Передний слой: портрет специалиста поверх букв */}
            <img
              src="/consultation/specialist.png"
              alt={t("consultation.specialistBadge")}
              className="w-[88%] max-w-[460px] h-auto object-contain block relative z-10"
            />
          </div>
        </div>

        {/* Правая колонка: Интерактивный калькулятор + Форма заявки */}
        <div className="lg:pl-14 xl:pl-20 pb-16 sm:pb-24 order-1 lg:order-2">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="max-w-[560px] mx-auto lg:mx-0 flex flex-col gap-5"
          >
            {/* Компактный встроенный калькулятор стоимости */}
            <div className="p-4 sm:p-5 rounded-[6px] bg-white/[0.04] border border-white/10 backdrop-blur-md">
              <div className="flex items-center justify-between text-[10px] tracking-[0.14em] text-white/55 uppercase mb-3">
                <span>{t("consultation.calc.toggleLabel")}</span>
                <span className="text-white font-semibold">
                  {area} {t("consultation.calc.areaUnit")}
                </span>
              </div>

              {/* Ползунок площади */}
              <input
                type="range"
                min={25}
                max={450}
                step={5}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full accent-white h-1 bg-white/15 rounded-lg cursor-pointer mb-4"
              />

              {/* Выбор пакета услуг */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {(["concept", "standard", "turnkey"] as PackageKey[]).map(
                  (pkg) => {
                    const active = selectedPkg === pkg;
                    return (
                      <button
                        key={pkg}
                        type="button"
                        onClick={() => setSelectedPkg(pkg)}
                        className={`px-2.5 py-2 rounded-[4px] text-[10px] sm:text-[11px] font-medium leading-tight text-center border transition-all cursor-pointer ${
                          active
                            ? "bg-white text-[#111111] border-white"
                            : "bg-black/30 text-white/70 border-white/10 hover:border-white/30"
                        }`}
                      >
                        {t(`consultation.calc.packages.${pkg}.name`)}
                      </button>
                    );
                  },
                )}
              </div>

              {/* Итоговая расчётная сумма */}
              <div className="pt-3 border-t border-white/10 flex items-baseline justify-between">
                <span className="text-xs text-white/60">
                  {t("consultation.calc.estimatedLabel")}
                </span>
                <span className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                  {isRu
                    ? `${formattedCost} ${currency}`
                    : `${currency}${formattedCost}`}
                </span>
              </div>
            </div>

            {/* Поле 1: Your Name */}
            <div>
              <label className="block text-xs font-medium text-white/90 mb-2">
                {t("consultation.form.nameLabel")} *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("consultation.form.namePlaceholder")}
                className="w-full px-4 py-3.5 rounded-[5px] bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-white/40 transition-colors"
              />
            </div>

            {/* Поле 2: Email / Telegram */}
            <div>
              <label className="block text-xs font-medium text-white/90 mb-2">
                {t("consultation.form.contactLabel")} *
              </label>
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={t("consultation.form.contactPlaceholder")}
                className="w-full px-4 py-3.5 rounded-[5px] bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-white/40 transition-colors"
              />
            </div>

            {/* Поле 3: Project Type */}
            <div>
              <label className="block text-xs font-medium text-white/90 mb-2">
                {t("consultation.form.typeLabel")}
              </label>
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="w-full px-4 py-3.5 rounded-[5px] bg-[#121215] border border-white/10 text-xs sm:text-sm text-white/85 focus:outline-none focus:border-white/40 transition-colors"
              >
                <option value="">
                  {t("consultation.form.typePlaceholder")}
                </option>
                {Array.isArray(projectTypes) &&
                  projectTypes.map((type, idx) => (
                    <option key={idx} value={type}>
                      {type}
                    </option>
                  ))}
              </select>
            </div>

            {/* Поле 4: Project Budget */}
            <div>
              <label className="block text-xs font-medium text-white/90 mb-2">
                {t("consultation.form.budgetLabel")}
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-4 py-3.5 rounded-[5px] bg-[#121215] border border-white/10 text-xs sm:text-sm text-white/85 focus:outline-none focus:border-white/40 transition-colors"
              >
                <option value="">
                  {`${t("consultation.form.budgetPlaceholder")} (${
                    isRu
                      ? `${formattedCost} ${currency}`
                      : `${currency}${formattedCost}`
                  })`}
                </option>
                {Array.isArray(budgets) &&
                  budgets.map((b, idx) => (
                    <option key={idx} value={b}>
                      {b}
                    </option>
                  ))}
              </select>
            </div>

            {/* Поле 5: Project Details */}
            <div>
              <label className="block text-xs font-medium text-white/90 mb-2">
                {t("consultation.form.detailsLabel")}
              </label>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={t("consultation.form.detailsPlaceholder")}
                className="w-full px-4 py-3.5 rounded-[5px] bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-white/40 transition-colors resize-none"
              />
            </div>

            {/* Кнопка отправки (белая пилюля START PROJECT как на макете) */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="px-7 py-3.5 rounded-full bg-white text-[#111111] hover:bg-zinc-200 disabled:opacity-50 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer self-start"
              >
                {status === "sending"
                  ? t("consultation.form.sending")
                  : t("consultation.form.submit")}
              </button>

              {status === "success" && (
                <p className="text-xs text-emerald-400">
                  {t("consultation.form.success")}
                </p>
              )}
              {status === "error" && (
                <p className="text-xs text-rose-400">
                  {t("consultation.form.error")}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
