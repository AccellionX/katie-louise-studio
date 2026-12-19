"use client";

import { useEffect, useState } from "react";

export type ScenePrefs = {
  ready: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  lightScene: boolean;
};

export function useScenePrefs(): ScenePrefs {
  const [prefs, setPrefs] = useState<ScenePrefs>({
    ready: false,
    isMobile: false,
    reducedMotion: false,
    lightScene: false,
  });

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 767px)");

    const update = () => {
      const isMobile = mobile.matches;
      const reducedMotion = motion.matches;
      setPrefs({
        ready: true,
        isMobile,
        reducedMotion,
        lightScene: isMobile || reducedMotion,
      });
    };

    update();
    motion.addEventListener("change", update);
    mobile.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      mobile.removeEventListener("change", update);
    };
  }, []);

  return prefs;
}
