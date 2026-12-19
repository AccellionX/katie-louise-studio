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
            className={`border px-4 py-2 text-sm tracking-wide ${
              sector === name ? "border-foreground bg-foreground text-background" : "border-line"
            }`}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((mural) => (
          <MuralCard key={mural.slug} mural={mural} />
        ))}
      </div>
    </div>
  );
}
