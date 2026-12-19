export const MAX_DPR = 1.5;
export const MAX_TEXTURE_SIZE = 2048;

export function supportsWebGL() {
  if (typeof document === "undefined") return false;

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    if (!gl || !("getExtension" in gl)) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function capDevicePixelRatio(value = typeof window === "undefined" ? 1 : window.devicePixelRatio) {
  return Math.min(Math.max(value || 1, 1), MAX_DPR);
}
