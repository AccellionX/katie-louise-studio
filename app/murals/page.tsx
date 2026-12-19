import { MuralsGrid } from "@/components/MuralsGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mural portfolio | School mural artist and council mural artist",
  description:
    "Browse Katie Louise Art murals for schools, councils, hospitality, corporate and healthcare sites across Australia. Filter the portfolio by sector.",
  path: "/murals",
});

export default function MuralsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-8 pt-28 lg:px-8">
      <p className="text-xs uppercase tracking-[0.18em] text-muted">Portfolio</p>
      <h1 className="mt-3 max-w-3xl font-serif text-5xl md:text-6xl">Murals</h1>
      <p className="mt-5 max-w-2xl text-muted leading-8">
        A sample portfolio for the sales demo. Titles, locations and wall sizes are placeholders until real project details are added. Cards with a case study open the full project page.
      </p>
      <div className="mt-12">
        <MuralsGrid />
      </div>
    </div>
  );
}
