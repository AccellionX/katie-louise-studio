"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
}: {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const [value, setValue] = useState(50);
  const frame = useRef<HTMLDivElement>(null);

  function updateFromClientX(clientX: number) {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setValue(Math.min(100, Math.max(0, next)));
  }

  return (
    <div
      ref={frame}
      className="relative aspect-[16/10] select-none overflow-hidden bg-card"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        updateFromClientX(event.clientX);
      }}
      onPointerMove={(event) => {
        if (event.buttons !== 1) return;
        updateFromClientX(event.clientX);
      }}
    >
      <Image src={afterSrc} alt={afterAlt} fill className="object-cover" sizes="100vw" />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
      >
        <Image src={beforeSrc} alt={beforeAlt} fill className="object-cover" sizes="100vw" />
      </div>
      <div className="absolute inset-y-0 z-10 w-0.5 bg-white" style={{ left: `${value}%` }}>
        <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs text-foreground shadow">
          Drag
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        className="absolute inset-x-4 bottom-4 z-20"
        aria-label="Compare before and after"
      />
      <span className="absolute left-4 top-4 bg-background/90 px-3 py-1 text-xs uppercase tracking-[0.16em]">Before</span>
      <span className="absolute right-4 top-4 bg-background/90 px-3 py-1 text-xs uppercase tracking-[0.16em]">After</span>
    </div>
  );
}
