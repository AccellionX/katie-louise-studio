"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ErrorInfo,
  type ReactNode,
} from "react";
import { useInView } from "@/hooks/useInView";
import { supportsWebGL } from "@/lib/scene";
import { SceneFallback } from "./SceneFallback";
import type { CaseStudyWallCanvasProps } from "./CaseStudyWallCanvas";
import type { HeroMuralCanvasProps } from "./HeroMuralCanvas";
import type { RoomPreviewCanvasProps } from "./RoomPreviewCanvas";

type SceneGuardProps = {
  onReady?: () => void;
  onFail?: () => void;
};

export const HeroScene = dynamic(() => import("./HeroMuralCanvas"), {
  ssr: false,
  loading: () => null,
});

export const CaseStudyScene = dynamic(() => import("./CaseStudyWallCanvas"), {
  ssr: false,
  loading: () => null,
});

export const RoomScene = dynamic(() => import("./RoomPreviewCanvas"), {
  ssr: false,
  loading: () => null,
});

class SceneErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onError();
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export function Safe3D<P extends SceneGuardProps>({
  scene: Scene,
  sceneProps,
  fallbackSrc,
  fallbackAlt,
  className = "",
  enabled = true,
  onReady,
}: {
  scene: ComponentType<P>;
  sceneProps: P;
  fallbackSrc: string;
  fallbackAlt: string;
  className?: string;
  enabled?: boolean;
  onReady?: () => void;
}) {
  const { ref, inView } = useInView<HTMLDivElement>("160px");
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const onReadyRef = useRef(onReady);
  const sceneReadyRef = useRef(sceneProps.onReady);
  const sceneFailRef = useRef(sceneProps.onFail);

  onReadyRef.current = onReady;
  sceneReadyRef.current = sceneProps.onReady;
  sceneFailRef.current = sceneProps.onFail;

  useEffect(() => {
    setWebgl(supportsWebGL());
  }, []);

  const handleReady = useCallback(() => {
    setReady(true);
    onReadyRef.current?.();
    sceneReadyRef.current?.();
  }, []);

  const handleFail = useCallback(() => {
    setFailed(true);
    setReady(false);
    sceneFailRef.current?.();
  }, []);

  const showScene = enabled && inView && webgl === true && !failed;

  return (
    <div ref={ref} className={`relative h-full w-full overflow-hidden ${className}`}>
      <SceneFallback src={fallbackSrc} alt={fallbackAlt} />
      {showScene ? (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        >
          <SceneErrorBoundary onError={handleFail}>
            <Scene {...sceneProps} onReady={handleReady} onFail={handleFail} />
          </SceneErrorBoundary>
        </div>
      ) : null}
    </div>
  );
}

export type { CaseStudyWallCanvasProps, HeroMuralCanvasProps, RoomPreviewCanvasProps };
