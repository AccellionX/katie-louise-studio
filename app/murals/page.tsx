import { MuralsGrid } from "@/components/MuralsGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mural portfolio | School, cafe and community walls",
  description:
    "Browse Katie Louise Art murals for schools, councils, hospitality, workplaces and care settings across Australia.",
  path: "/murals",
});

export default function MuralsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-8 pt-28 lg:px-8">
      <p className="text-xs uppercase tracking-[0.18em] text-muted">Portfolio</p>
      <h1 className="mt-3 max-w-3xl font-serif text-5xl md:text-7xl">Murals</h1>
      <p className="mt-5 max-w-2xl leading-8 text-muted">
        Real walls from Townsville, Cairns, the Whitsundays, Miallo and beyond. Filter by the kind of place the mural was painted for.
      </p>
      <div className="mt-12">
        <MuralsGrid />
      </div>
    </div>
  );
}
