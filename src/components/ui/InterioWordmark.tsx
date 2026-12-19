interface InterioWordmarkProps {
  size?: "hero" | "preview";
}

export function InterioWordmark({ size = "hero" }: InterioWordmarkProps) {
  const isHero = size === "hero";

  return (
    <div
      className={`select-none font-sans font-bold tracking-[-0.03em] leading-none flex items-baseline ${
        isHero
          ? "text-[11.5vw] sm:text-[10.5vw] xl:text-[148px]"
          : "text-2xl sm:text-3xl lg:text-4xl"
      }`}
    >
      <span className="text-white inline-flex items-center">
        INTERI
        {/* Вытянутая буква O */}
        <span
          className={`inline-block rounded-full border-white relative ${
            isHero
              ? "w-[1.65em] h-[0.72em] border-[0.125em] ml-[0.03em]"
              : "w-[1.65em] h-[0.72em] border-[0.13em] ml-[0.03em]"
          }`}
          aria-label="O"
        />
        <sup
          className={`font-normal text-white/90 self-start ${
            isHero
              ? "text-[0.18em] ml-[0.15em] mt-[0.15em]"
              : "text-[0.22em] ml-[0.15em] mt-[0.1em]"
          }`}
        >
          ®
        </sup>
      </span>

      <span
        className={`font-semibold tracking-[-0.02em] text-white/30 ${
          isHero ? "text-[0.38em] ml-[0.25em]" : "text-[0.38em] ml-[0.25em]"
        }`}
      >
        STUDIO
      </span>
    </div>
  );
}
