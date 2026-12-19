"use client";

import { useState } from "react";
import { BeforeAfter } from "./BeforeAfter";
import { ExploreHint } from "./three/ExploreHint";
import { CaseStudyScene, Safe3D } from "./three/Safe3D";
import { useScenePrefs } from "@/hooks/useScenePrefs";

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
  const prefs = useScenePrefs();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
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
            onClick={() => {
              setMode("place");
              setReady(false);
              setHint(true);
            }}
            className={`border px-4 py-2 text-sm ${mode === "place" ? "border-foreground bg-foreground text-background" : "border-line"}`}
          >
            See it in place
          </button>
        </div>
      </div>

      {mode === "photos" ? (
        <div className="mt-8">
          <BeforeAfter beforeSrc={beforeSrc} afterSrc={afterSrc} beforeAlt={beforeAlt} afterAlt={afterAlt} />
        </div>
      ) : (
        <div className="relative mt-8 aspect-[5/4] overflow-hidden bg-[#d7e0e4] sm:aspect-[16/10]">
          <Safe3D
            scene={CaseStudyScene}
            enabled={prefs.ready}
            fallbackSrc={afterSrc}
            fallbackAlt={afterAlt}
            onReady={() => setReady(true)}
            sceneProps={{
              muralSrc: afterSrc,
              wallWidthM,
              wallHeightM,
              lightScene: prefs.lightScene,
              onInteract: () => setHint(false),
            }}
          />
          <ExploreHint visible={hint && ready && !prefs.reducedMotion} />
        </div>
      )}
    </div>
  );
}
