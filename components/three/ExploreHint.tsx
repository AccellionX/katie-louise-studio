"use client";

export function ExploreHint({ visible }: { visible: boolean }) {
  return (
    <p
      className={`pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 bg-background/90 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-foreground transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      Drag to explore
    </p>
  );
}
