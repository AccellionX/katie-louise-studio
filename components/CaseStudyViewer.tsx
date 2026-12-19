"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { BeforeAfter } from "./BeforeAfter";
import { ExploreHint } from "./three/ExploreHint";
import { SceneFallback } from "./three/SceneFallback";
import { useInView } from "@/hooks/useInView";
import { useScenePrefs } from "@/hooks/useScenePrefs";

const CaseStudyWallCanvas = dynamic(() => import("./three/CaseStudyWallCanvas"), {
  ssr: false,
  loading: () => null,
});

export function CaseStudyViewer({
  afterSrc,
  afterAlt,
  beforeSrc,
  beforeAlt,
  wallWidthM,
  wallHeightM,
}: {
  afterSrc: string;
  afterAlt: string;
  beforeSrc: string;
  beforeAlt: string;
  wallWidthM: number;
  wallHeightM: number;
}) {
  const [mode, setMode] = useState<"photos" | "place">("photos");
  const [hint, setHint] = useState(true);
  const [ready, setReady] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>();
  const prefs = useScenePrefs();

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode("photos")}
          className={`border px-4 py-2 text-sm ${mode === "photos" ? "border-foreground bg-foreground text-background" : "border-line"}`}
        >
          Before and after
        </button>
        <button
          type="button"
          onClick={() => setMode("place")}
          className={`border px-4 py-2 text-sm ${mode === "place" ? "border-foreground bg-foreground text-background" : "border-line"}`}
        >
          See it in place
        </button>
      </div>

      {mode === "photos" ? (
        <div className="mt-8">
          <BeforeAfter beforeSrc={beforeSrc} afterSrc={afterSrc} beforeAlt={beforeAlt} afterAlt={afterAlt} />
        </div>
      ) : (
        <div ref={ref} className="relative mt-8 aspect-[5/4] overflow-hidden bg-[#d7e0e4] sm:aspect-[16/10]">
          <SceneFallback src={afterSrc} alt={afterAlt} />
          {inView && prefs.ready ? (
            <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
              <CaseStudyWallCanvas
                muralSrc={afterSrc}
                wallWidthM={wallWidthM}
                wallHeightM={wallHeightM}
                lightScene={prefs.lightScene}
                onInteract={() => setHint(false)}
                onReady={() => setReady(true)}
              />
            </div>
          ) : null}
          <ExploreHint visible={hint && ready} />
        </div>
      )}
    </div>
  );
}
