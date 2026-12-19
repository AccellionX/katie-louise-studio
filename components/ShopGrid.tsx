"use client";

import { useMemo, useState } from "react";
import { collections, printSizes, prints, type PrintSize } from "@/data/prints";
import { PrintCard } from "./PrintCard";

export function ShopGrid() {
  const [collection, setCollection] = useState("All");
  const [size, setSize] = useState<PrintSize | "All">("All");

  const filtered = useMemo(() => {
    return prints.filter((product) => {
      const collectionOk = collection === "All" || product.collection === collection;
      const sizeOk = size === "All" || Boolean(product.prices[size]);
      return collectionOk && sizeOk;
    });
  }, [collection, size]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {["All", ...collections].map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setCollection(name)}
              className={`border px-4 py-2 text-sm ${
                collection === name ? "border-foreground bg-foreground text-background" : "border-line"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 text-sm">
          Size
          <select
            value={size}
            onChange={(event) => setSize(event.target.value as PrintSize | "All")}
            className="border border-line bg-background px-3 py-2"
          >
            <option value="All">All sizes</option>
            {printSizes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-6 md:gap-10 lg:grid-cols-4">
        {filtered.map((product) => (
          <PrintCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
