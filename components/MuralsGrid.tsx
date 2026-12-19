"use client";

import { useMemo, useState } from "react";
import { murals } from "@/data/murals";
import { sectors } from "@/data/site";
import { MuralCard } from "./MuralCard";

export function MuralsGrid() {
  const [sector, setSector] = useState("All");
  const filtered = useMemo(
    () => (sector === "All" ? murals : murals.filter((item) => item.sector === sector)),
    [sector],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["All", ...sectors.map((item) => item.name)].map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setSector(name)}
            className={`border px-4 py-2 text-sm tracking-wide transition-colors ${
              sector === name ? "border-foreground bg-foreground text-background" : "border-line"
            }`}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
        {filtered.map((mural, index) => (
          <div
            key={`${sector}-${mural.slug}`}
            className="masonry-card mb-6 break-inside-avoid"
            style={{ animation: `page-fade 0.4s ease ${index * 40}ms both` }}
          >
            <MuralCard mural={mural} tall={index % 3 === 0} />
          </div>
        ))}
      </div>
    </div>
  );
}
