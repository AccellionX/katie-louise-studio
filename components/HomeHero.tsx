"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroMurals } from "@/data/hero-murals";
import { useInView } from "@/hooks/useInView";
import { useScenePrefs } from "@/hooks/useScenePrefs";
import { SceneFallback } from "./three/SceneFallback";

const HeroMuralCanvas = dynamic(() => import("./three/HeroMuralCanvas"), {
  ssr: false,
  loading: () => null,
});

export function HomeHero() {
  const { ref, inView } = useInView<HTMLElement>("0px");
  const prefs = useScenePrefs();
  const [muralIndex, setMuralIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const mural = heroMurals[muralIndex];
  const animate = prefs.ready && !prefs.lightScene;

  useEffect(() => {
    if (!animate) return;
    const onScroll = () => {
      setScrollProgress(Math.min(1, window.scrollY / Math.max(window.innerHeight, 1)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [animate]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen"
      onPointerMove={(event) => {
        if (!animate) return;
        const rect = event.currentTarget.getBoundingClientRect();
        setPointer({
          x: (event.clientX - rect.left) / rect.width - 0.5,
          y: (event.clientY - rect.top) / rect.height - 0.5,
        });
      }}
    >
      <div className="absolute inset-0">
        <SceneFallback src="/murals/mural-hero.jpg" alt="Placeholder full-screen mural photograph used as the home hero" />
        {inView && prefs.ready ? (
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
            <HeroMuralCanvas
              muralSrc={mural.src}
              scrollProgress={scrollProgress}
              pointer={pointer}
              lightScene={prefs.lightScene}
              animate={animate}
              onReady={() => setReady(true)}
            />
          </div>
        ) : null}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-5 pb-16 pt-28 lg:px-8 lg:pb-24">
        <p className="text-xs uppercase tracking-[0.22em] text-white/80">Townsville based, Australia-wide</p>
        <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
          Large-scale murals for schools, councils and brands across Australia
        </h1>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/quote" className="bg-accent px-6 py-3 text-center text-sm tracking-[0.16em] text-accent-ink">
            Request a mural quote
          </Link>
          <Link href="/shop" className="border border-white px-6 py-3 text-center text-sm tracking-[0.16em] text-white">
            Shop prints
          </Link>
        </div>
        <div className="mt-8">
          <p className="text-[11px] uppercase tracking-[0.16em] text-white/70">Murals on the wall</p>
          <div className="mt-3 flex gap-2">
            {heroMurals.map((item, index) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setMuralIndex(index)}
                className={`relative h-14 w-20 overflow-hidden border ${
                  muralIndex === index ? "border-white" : "border-white/30"
                }`}
                aria-label={`Show ${item.label} mural on the wall`}
                aria-pressed={muralIndex === index}
              >
                <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
