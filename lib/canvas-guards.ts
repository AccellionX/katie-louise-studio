import type { WebGLRenderer } from "three";
import { capDevicePixelRatio } from "@/lib/scene";

export function guardCanvas(gl: WebGLRenderer, onFail?: () => void) {
  gl.setPixelRatio(capDevicePixelRatio());

  const canvas = gl.domElement;
  const handleLost = (event: Event) => {
    event.preventDefault();
    onFail?.();
  };

  canvas.addEventListener("webglcontextlost", handleLost, false);
  return () => canvas.removeEventListener("webglcontextlost", handleLost, false);
}
