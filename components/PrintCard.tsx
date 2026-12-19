"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { formatAud, startingPrice, type PrintProduct } from "@/data/prints";

export function PrintCard({ product }: { product: PrintProduct }) {
  const card = useRef<HTMLAnchorElement>(null);
  const [style, setStyle] = useState({
    transform: "perspective(900px) rotateX(0deg) rotateY(0deg)",
    glareX: 50,
    glareY: 50,
    glare: 0,
  });

  function canTilt() {
    return window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches;
  }

  return (
    <Link
      ref={card}
      href={`/shop/${product.slug}`}
      className="group block"
      onMouseMove={(event) => {
        if (!canTilt() || !card.current) return;
        const rect = card.current.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        setStyle({
          transform: `perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg)`,
          glareX: x * 100,
          glareY: y * 100,
          glare: 0.22,
        });
      }}
      onMouseLeave={() =>
        setStyle({
          transform: "perspective(900px) rotateX(0deg) rotateY(0deg)",
          glareX: 50,
          glareY: 50,
          glare: 0,
        })
      }
    >
      <div
        className="relative aspect-[4/5] overflow-hidden bg-card transition-transform duration-200 ease-out"
        style={{ transform: style.transform }}
      >
        <Image
          src={product.image}
          alt={product.alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <span
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: style.glare,
            background: `radial-gradient(circle at ${style.glareX}% ${style.glareY}%, rgba(255,255,255,0.55), transparent 46%)`,
          }}
        />
      </div>
      <div className="pt-4">
        <p className="text-xs uppercase tracking-[0.16em] text-muted">{product.collection}</p>
        <h3 className="mt-2 font-serif text-xl leading-tight group-hover:text-accent">{product.title}</h3>
        <p className="mt-2 text-sm text-muted">From {formatAud(startingPrice(product))} AUD</p>
      </div>
    </Link>
  );
}
