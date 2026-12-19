"use client";

import { useCallback, useEffect, useState } from "react";

function marginPx(rootMargin: string) {
  const value = Number.parseInt(rootMargin, 10);
  return Number.isFinite(value) ? value : 0;
}

export function isNearViewport(node: HTMLElement, rootMargin = "0px") {
  const margin = marginPx(rootMargin);
  const rect = node.getBoundingClientRect();
  return (
    rect.width > 0 &&
    rect.height > 0 &&
    rect.bottom >= -margin &&
    rect.top <= window.innerHeight + margin
  );
}

export function useInView<T extends HTMLElement>(rootMargin = "180px") {
  const [node, setNode] = useState<T | null>(null);
  const [inView, setInView] = useState(false);

  const ref = useCallback((element: T | null) => {
    setNode(element);
  }, []);

  useEffect(() => {
    if (!node || inView) return;

    const reveal = () => {
      if (isNearViewport(node, rootMargin)) setInView(true);
    };

    reveal();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.08 },
    );

    observer.observe(node);
    window.addEventListener("scroll", reveal, { passive: true });
    window.addEventListener("resize", reveal);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", reveal);
      window.removeEventListener("resize", reveal);
    };
  }, [inView, node, rootMargin]);

  return { ref, inView };
}
