"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_MURAL_ALT, HERO_MURAL_SRC } from "@/data/hero";

gsap.registerPlugin(ScrollTrigger);

const STAGE_COPY = [
  "Every wall starts blank.",
  "Then comes the colour.",
  "Painted by hand, at full scale.",
  "From school halls to city laneways.",
] as const;

function headlineFor(progress: number) {
  if (progress < 0.22) return STAGE_COPY[0];
  if (progress < 0.46) return STAGE_COPY[1];
  if (progress < 0.7) return STAGE_COPY[2];
  if (progress < 0.88) return STAGE_COPY[3];
  return "Walls worth stopping for.";
}

function drawPainterlyMask(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
  passes: number,
  plaster?: HTMLImageElement | null,
) {
  ctx.clearRect(0, 0, width, height);
  if (plaster?.complete) {
    ctx.drawImage(plaster, 0, 0, width, height);
  } else {
      ctx.fillStyle = "#e8e0d4";
    ctx.fillRect(0, 0, width, height);
  }
  ctx.fillStyle = "rgba(255,248,230,0.16)";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(width * 0.42, 0);
  ctx.lineTo(width * 0.18, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  const reveal = Math.min(1, Math.max(0, (progress - 0.04) / 0.84));
  if (reveal <= 0) return;

  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = "#000";

  for (let pass = 0; pass < passes; pass += 1) {
    const start = pass / passes;
    const end = (pass + 1) / passes;
    const local = Math.min(1, Math.max(0, (reveal - start) / (end - start)));
    if (local <= 0) continue;

    const down = pass % 2 === 0;
    const x0 = (pass / passes) * width - 10;
    const x1 = ((pass + 1) / passes) * width + 10;
    const lead = down ? local * height : (1 - local) * height;
    const top = down ? -20 : lead;
    const bottom = down ? lead : height + 20;

    ctx.beginPath();
    ctx.rect(x0, top, x1 - x0, Math.max(bottom - top, 1));
    ctx.fill();

    const steps = 18;
    for (let i = 0; i <= steps; i += 1) {
      const x = x0 + ((x1 - x0) * i) / steps;
      const wobble = Math.sin(i * 1.4 + pass * 1.7) * 10 + Math.cos(i * 2.8 + progress * 9) * 5;
      ctx.beginPath();
      ctx.ellipse(x, lead + wobble, 16, 11, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = "#ffffff";
  for (let pass = 0; pass < passes; pass += 1) {
    const start = pass / passes;
    const end = (pass + 1) / passes;
    const local = Math.min(1, Math.max(0, (reveal - start) / (end - start)));
    if (local <= 0) continue;
    const down = pass % 2 === 0;
    const x0 = (pass / passes) * width;
    const lead = down ? local * height : (1 - local) * height;
    for (let s = 0; s < 6; s += 1) {
      const sx = x0 + ((width / passes) * (s + 0.35)) / 6;
      ctx.fillRect(sx, down ? 0 : lead, 1.4, down ? lead : height - lead);
    }
  }
  ctx.restore();
}

function rollerPose(progress: number, passes: number, width: number, height: number) {
  const reveal = Math.min(1, Math.max(0, (progress - 0.04) / 0.84));
  if (progress > 0.92) {
    return { x: width + 80, y: height * 0.2, rotate: 18, visible: progress < 0.98 };
  }
  const pass = Math.min(passes - 1, Math.floor(reveal * passes));
  const start = pass / passes;
  const end = (pass + 1) / passes;
  const local = Math.min(1, Math.max(0, (reveal - start) / Math.max(end - start, 0.001)));
  const down = pass % 2 === 0;
  const x = ((pass + 0.5) / passes) * width;
  const y = 56 + (down ? local * (height - 180) : (1 - local) * (height - 180));
  const wobble = Math.sin(progress * 42 + pass) * 4;
  return { x: x + wobble, y, rotate: wobble * 0.8, visible: true };
}

export function PaintHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rollerRef = useRef<HTMLDivElement>(null);
  const muralRef = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hintVisible, setHintVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const plasterRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(motion.matches);
    const plaster = new window.Image();
    plaster.src = "/murals/plaster.jpg";
    plasterRef.current = plaster;
    const img = muralRef.current;
    if (img?.complete && img.naturalWidth > 0) setReady(true);
  }, []);

  useEffect(() => {
    if (failed || reduced) {
      setProgress(1);
      return;
    }
    if (!ready) return;

    const section = sectionRef.current;
    const pin = pinRef.current;
    const canvas = canvasRef.current;
    if (!section || !pin || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setFailed(true);
      setProgress(1);
      return;
    }

    const paint = (value: number) => {
      const width = pin.clientWidth;
      const height = pin.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const passes = width < 768 ? 3 : 5;
      drawPainterlyMask(ctx, width, height, value, passes, plasterRef.current);
      const pose = rollerPose(value, passes, width, height);
      if (rollerRef.current) {
        rollerRef.current.style.opacity = pose.visible && value < 0.98 ? "1" : "0";
        rollerRef.current.style.transform = `translate3d(${pose.x - 70}px, ${pose.y}px, 0) rotate(${pose.rotate}deg)`;
      }
      if (muralRef.current) {
        muralRef.current.style.filter = value > 0.9 ? "brightness(1.08) saturate(1.05)" : "none";
      }
      setProgress(value);
      if (value > 0.02) setHintVisible(false);
    };

    paint(0);

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () => (window.innerWidth < 768 ? "+=250%" : "+=400%"),
      pin: pin,
      scrub: true,
      anticipatePin: 1,
      onUpdate: (self) => paint(self.progress),
    });

    const onResize = () => {
      paint(trigger.progress);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      trigger.kill();
    };
  }, [failed, ready, reduced]);

  const finished = failed || reduced || (ready && progress >= 0.98);
  const headline = finished ? "Walls worth stopping for." : headlineFor(progress);

  return (
    <section ref={sectionRef} className="paint-hero relative bg-[#e8e0d4]" aria-label="Paint the wall">
      <div ref={pinRef} className="relative h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/murals/plaster.jpg)" }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.28)_0%,transparent_34%,rgba(90,70,40,0.08)_58%,transparent_78%)] blur-[2px]" />
        <div className="pointer-events-none absolute -left-10 top-0 h-full w-1/2 bg-[linear-gradient(105deg,rgba(255,248,230,0.38),transparent_62%)] opacity-70 blur-2xl" />

        <Image
          ref={muralRef}
          src={HERO_MURAL_SRC}
          alt={HERO_MURAL_ALT}
          fill
          priority
          sizes="100vw"
          onLoad={() => setReady(true)}
          onError={() => {
            setFailed(true);
            setReady(true);
          }}
          className={`object-cover transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
        />

        {!failed && !reduced ? (
          <canvas
            ref={canvasRef}
            className={`absolute inset-0 h-full w-full ${finished ? "opacity-0" : "opacity-100"}`}
            aria-hidden="true"
          />
        ) : null}

        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-500 ${
            finished ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#f7f3ec] via-[#f7f3ec]/80 to-transparent transition-opacity duration-500 ${
            !finished && progress > 0.12 ? "opacity-100" : "opacity-0"
          }`}
        />

        {!finished ? (
          <div
            ref={rollerRef}
            className="pointer-events-none absolute left-0 top-0 z-20 w-[150px] drop-shadow-[0_12px_16px_rgba(40,30,20,0.28)] will-change-transform md:w-[190px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/roller.svg" alt="" className="h-auto w-full" />
          </div>
        ) : null}

        <div className="relative z-30 flex h-full flex-col justify-end px-5 pb-10 pt-28 lg:px-10 lg:pb-16">
          {!finished ? (
            <div
              className={`mb-5 flex flex-col items-start gap-1 text-xs uppercase tracking-[0.18em] text-foreground/70 transition-opacity duration-500 ${
                hintVisible ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <span>Scroll to paint</span>
              <span className="paint-hint-arrow text-lg" aria-hidden="true">
                ↓
              </span>
            </div>
          ) : null}
          <p
            key={headline}
            className={`max-w-4xl font-serif text-4xl leading-[0.95] transition-all duration-500 sm:text-6xl lg:text-7xl ${
              finished ? "translate-y-0 text-white" : "text-foreground"
            }`}
          >
            {headline}
          </p>
          {finished ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/quote" className="bg-accent px-6 py-3 text-center text-sm tracking-[0.16em] text-accent-ink">
                Request a mural quote
              </Link>
              <Link
                href="/shop"
                className="border-2 border-white bg-transparent px-6 py-3 text-center text-sm tracking-[0.16em] text-white"
                style={{ color: "#ffffff", borderColor: "#ffffff" }}
              >
                Shop prints
              </Link>
            </div>
          ) : null}
        </div>

      </div>
    </section>
  );
}
