"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { PrintSize } from "@/data/prints";
import { useInView } from "@/hooks/useInView";
import { useScenePrefs } from "@/hooks/useScenePrefs";
import { ExploreHint } from "./three/ExploreHint";
import { SceneFallback } from "./three/SceneFallback";
import type { FrameColour, WallColour } from "./three/RoomPreviewCanvas";

const RoomPreviewCanvas = dynamic(() => import("./three/RoomPreviewCanvas"), {
  ssr: false,
  loading: () => null,
});

const frameColours: FrameColour[] = ["Black", "Oak", "White"];
const wallColours: { name: WallColour; swatch: string }[] = [
  { name: "White", swatch: "#f4f1eb" },
  { name: "Warm grey", swatch: "#c9c2b8" },
  { name: "Sage", swatch: "#b7c2b0" },
];

export function RoomPreview({
  artworkSrc,
  artworkAlt,
  size,
}: {
  artworkSrc: string;
  artworkAlt: string;
  size: PrintSize;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const prefs = useScenePrefs();
  const [frameColour, setFrameColour] = useState<FrameColour>("Black");
  const [wallColour, setWallColour] = useState<WallColour>("White");
  const [interacted, setInteracted] = useState(false);
  const [ready, setReady] = useState(false);
  const autoRotate = prefs.ready && !prefs.lightScene && !interacted;

  return (
    <section ref={ref} className="mt-16 border-t border-line pt-12">
      <p className="text-xs uppercase tracking-[0.18em] text-muted">Scale preview</p>
      <h2 className="mt-3 font-serif text-4xl">View in a room</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        The frame resizes with the selected print size so you can compare A4, A3, A2 and A1 against a sofa.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#ece7df] sm:aspect-[16/11]">
          <SceneFallback src={artworkSrc} alt={artworkAlt} />
          {inView && prefs.ready ? (
            <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
              <RoomPreviewCanvas
                artworkSrc={artworkSrc}
                size={size}
                frameColour={frameColour}
                wallColour={wallColour}
                lightScene={prefs.lightScene}
                autoRotate={autoRotate}
                onInteract={() => setInteracted(true)}
                onReady={() => setReady(true)}
              />
            </div>
          ) : null}
          <ExploreHint visible={!interacted && ready} />
        </div>

        <div className="space-y-8">
          <fieldset>
            <legend className="text-xs uppercase tracking-[0.16em] text-muted">Frame colour</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {frameColours.map((colour) => (
                <button
                  key={colour}
                  type="button"
                  onClick={() => setFrameColour(colour)}
                  className={`border px-4 py-2 text-sm ${
                    frameColour === colour ? "border-foreground bg-foreground text-background" : "border-line"
                  }`}
                >
                  {colour}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-xs uppercase tracking-[0.16em] text-muted">Wall colour</legend>
            <div className="mt-3 flex flex-wrap gap-3">
              {wallColours.map((colour) => (
                <button
                  key={colour.name}
                  type="button"
                  onClick={() => setWallColour(colour.name)}
                  className={`flex items-center gap-2 border px-3 py-2 text-sm ${
                    wallColour === colour.name ? "border-foreground" : "border-line"
                  }`}
                >
                  <span className="h-4 w-4 border border-line" style={{ background: colour.swatch }} />
                  {colour.name}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
    </section>
  );
}
