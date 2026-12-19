interface InterioWordmarkProps {
  size?: "hero" | "preview";
}

export function InterioWordmark({ size = "hero" }: InterioWordmarkProps) {
  const isHero = size === "hero";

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
        {/* Вытянутая буква O с крупным значком ® */}
        <span className="relative inline-flex items-center ml-[0.03em]">
          <span
            className="inline-block rounded-full border-white w-[1.68em] h-[0.72em] border-[0.125em]"
            aria-label="O"
          />
          <span
            className={`absolute font-medium leading-none text-white/25 ${
              isHero
                ? "-top-[0.1em] -right-[0.68em] text-[0.4em]"
                : "-top-[0.1em] -right-[0.68em] text-[0.4em]"
            }`}
          >
            ®
          </span>
        </span>
      </span>

      <span className="font-semibold tracking-[-0.015em] text-white/25 text-[0.42em] ml-[0.18em]">
        STUDIO
      </span>
    </div>
  );
}
