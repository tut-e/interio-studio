import { useState, useRef } from "react";

interface BeforeAfterSliderProps {
  beforeImg: string;
  afterImg: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterSlider({
  beforeImg,
  afterImg,
  beforeLabel = "BEFORE",
  afterLabel = "AFTER",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        isDragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updatePosition(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!isDragging.current) return;
        updatePosition(e.clientX);
      }}
      onPointerUp={(e) => {
        isDragging.current = false;
        e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      className="relative w-full aspect-[16/10] rounded-[6px] overflow-hidden select-none cursor-ew-resize bg-zinc-200 shadow-sm touch-none"
    >
      {/* Нижний слой: AFTER (справа) */}
      <img
        src={afterImg}
        alt={afterLabel}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Верхний слой: BEFORE (слева, обрезается по текущей позиции шторки) */}
      <div
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className="absolute inset-0"
      >
        <img
          src={beforeImg}
          alt={beforeLabel}
          draggable={false}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Вертикальная белая разделительная линия */}
      <div
        style={{ left: `${position}%` }}
        className="absolute inset-y-0 w-[1.5px] bg-white/80 -translate-x-1/2 pointer-events-none"
      >
        {/* Круглая кнопка-ползунок < > по центру */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/30 backdrop-blur-md border border-white/60 text-white flex items-center justify-center shadow-lg">
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M9 18l-6-6 6-6M15 6l6 6-6 6" />
          </svg>
        </div>
      </div>

      {/* Подписи BEFORE и AFTER внизу по краям */}
      <span className="absolute bottom-4 left-1/4 -translate-x-1/2 text-xs sm:text-sm font-medium tracking-[0.12em] text-white uppercase drop-shadow pointer-events-none">
        {beforeLabel}
      </span>
      <span className="absolute bottom-4 left-3/4 -translate-x-1/2 text-xs sm:text-sm font-medium tracking-[0.12em] text-white uppercase drop-shadow pointer-events-none">
        {afterLabel}
      </span>
    </div>
  );
}
