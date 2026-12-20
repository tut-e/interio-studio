interface InterioWordmarkProps {
  size?: "hero" | "preview";
  variant?: "default" | "watermark";
}

export function InterioWordmark({
  size = "hero",
  variant = "default",
}: InterioWordmarkProps) {
  const isHero = size === "hero";
  const isWatermark = variant === "watermark";

  return (
    <div
      className={`select-none font-sans font-bold tracking-[-0.03em] leading-none flex items-baseline ${
        isHero
          ? "text-[11.5vw] sm:text-[10.8vw] xl:text-[152px]"
          : "text-2xl sm:text-3xl lg:text-4xl"
      }`}
    >
      <span className="text-white inline-flex items-baseline">
        INTERI
        {/* Вытянутая буква O со значком ® */}
        <span className="relative inline-flex items-center ml-[0.03em]">
          <span
            className="inline-block rounded-full border-white w-[1.68em] h-[0.72em] border-[0.125em]"
            aria-label="O"
          />
          <span
            className={`absolute font-medium leading-none ${
              isWatermark ? "text-white" : "text-white/25"
            } ${
              isHero
                ? "-top-[0.24em] -right-[0.94em] text-[0.44em]"
                : "-top-[0.24em] -right-[0.94em] text-[0.46em]"
            }`}
          >
            ®
          </span>
        </span>
      </span>

      <span
        className={`font-semibold tracking-[-0.015em] text-[0.42em] ml-[0.18em] ${
          isWatermark ? "text-white" : "text-white/25"
        }`}
      >
        STUDIO
      </span>
    </div>
  );
}
