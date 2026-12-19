import * as THREE from "three";
import { MAX_TEXTURE_SIZE } from "@/lib/scene";

const cache = new Map<string, Promise<THREE.Texture>>();

function compressImage(image: CanvasImageSource & { width: number; height: number }, maxSize: number) {
  const longest = Math.max(image.width, image.height);
  if (!image.width || !image.height || longest <= maxSize) return image;

  const scale = maxSize / longest;
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  const context = canvas.getContext("2d");
  if (!context) return image;
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

export function loadArtworkTexture(url: string, maxSize = MAX_TEXTURE_SIZE) {
  const cached = cache.get(url);
  if (cached) return cached;

  const pending = new Promise<THREE.Texture>((resolve, reject) => {
    const loader = new THREE.TextureLoader();
    loader.load(
      url,
      (texture) => {
        try {
          const image = texture.image as CanvasImageSource & { width: number; height: number };
          texture.image = compressImage(image, maxSize) as HTMLImageElement;
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.anisotropy = 4;
          texture.needsUpdate = true;
          resolve(texture);
        } catch (error) {
          reject(error);
        }
      },
      undefined,
      (error) => {
        cache.delete(url);
        reject(error);
      },
    );
  });

  cache.set(url, pending);
  pending.catch(() => {
    cache.delete(url);
  });
  return pending;
}

export function coverArtworkTexture(texture: THREE.Texture, planeAspect: number) {
  const fitted = texture.clone();
  fitted.image = texture.image;
  fitted.colorSpace = texture.colorSpace;
  fitted.anisotropy = texture.anisotropy;
  fitted.wrapS = THREE.ClampToEdgeWrapping;
  fitted.wrapT = THREE.ClampToEdgeWrapping;

  const image = texture.image as { width?: number; height?: number };
  const imageAspect = image.width && image.height ? image.width / image.height : planeAspect;

  if (imageAspect > planeAspect) {
    const repeatX = planeAspect / imageAspect;
    fitted.repeat.set(repeatX, 1);
    fitted.offset.set((1 - repeatX) / 2, 0);
  } else {
    const repeatY = imageAspect / planeAspect;
    fitted.repeat.set(1, repeatY);
    fitted.offset.set(0, (1 - repeatY) / 2);
  }

  fitted.needsUpdate = true;
  return fitted;
}
