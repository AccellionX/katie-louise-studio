"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  formatAud,
  paperOptions,
  printSizes,
  type PaperOption,
  type PrintProduct,
  type PrintSize,
} from "@/data/prints";
import { useCart } from "./CartProvider";
import { RoomPreview } from "./RoomPreview";

export function ProductDetail({ product }: { product: PrintProduct }) {
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(product.image);
  const [size, setSize] = useState<PrintSize>("A3");
  const [paper, setPaper] = useState<PaperOption>("Fine art matte");
  const [openFaq, setOpenFaq] = useState<string | null>("shipping");

  const price = useMemo(() => product.prices[size][paper], [product, size, paper]);
  const images = [
    { src: product.image, alt: product.alt },
    { src: product.detailImage, alt: product.detailAlt },
  ];

  return (
    <>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <div className="relative aspect-[4/5] bg-card">
          <Image
            src={activeImage}
            alt={activeImage === product.image ? product.alt : product.detailAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {images.map((image) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveImage(image.src)}
              className={`relative aspect-[4/5] overflow-hidden border ${
                activeImage === image.src ? "border-foreground" : "border-transparent"
              }`}
            >
              <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="20vw" />
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-muted">{product.collection}</p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">{product.title}</h1>
        <p className="mt-4 font-serif text-3xl">{formatAud(price)}</p>
        <p className="mt-6 max-w-xl text-base leading-8 text-muted">{product.story}</p>

        <fieldset className="mt-8">
          <legend className="text-xs uppercase tracking-[0.16em] text-muted">Size</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {printSizes.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSize(item)}
                className={`border px-4 py-2 text-sm ${size === item ? "border-foreground bg-foreground text-background" : "border-line"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="text-xs uppercase tracking-[0.16em] text-muted">Paper</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {paperOptions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setPaper(item)}
                className={`border px-4 py-2 text-sm ${paper === item ? "border-foreground bg-foreground text-background" : "border-line"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>

        <button
          type="button"
          className="mt-8 w-full bg-accent px-5 py-3 text-sm tracking-[0.16em] text-accent-ink sm:w-auto"
          onClick={() =>
            addItem({
              slug: product.slug,
              title: product.title,
              image: product.image,
              alt: product.alt,
              size,
              paper,
              price,
            })
          }
        >
          Add to cart
        </button>

        <div className="mt-10 border-t border-line">
          {[
            {
              id: "shipping",
              title: "Shipping",
              body: "Prints are printed and shipped from Australia. [Shipping times and rates placeholder]. This demo does not take payment or fulfil orders.",
            },
            {
              id: "returns",
              title: "Returns",
              body: "[Returns policy placeholder]. Fine art prints are made to order. Replace this copy with the confirmed returns window and conditions.",
            },
          ].map((item) => (
            <div key={item.id} className="border-b border-line">
              <button
                type="button"
                className="flex w-full items-center justify-between py-4 text-left"
                onClick={() => setOpenFaq((current) => (current === item.id ? null : item.id))}
                aria-expanded={openFaq === item.id}
              >
                <span>{item.title}</span>
                <span>{openFaq === item.id ? "-" : "+"}</span>
              </button>
              {openFaq === item.id ? <p className="pb-4 text-sm leading-7 text-muted">{item.body}</p> : null}
            </div>
          ))}
        </div>
      </div>
    </div>
    <RoomPreview artworkSrc={product.image} artworkAlt={product.alt} size={size} />
    </>
  );
}
