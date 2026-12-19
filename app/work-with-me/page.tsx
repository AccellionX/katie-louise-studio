import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { sectors } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work with me | Mural commissions",
  description:
    "Commission Katie Louise Art for school murals, council walls, hospitality, workplaces and care settings across Australia.",
  path: "/work-with-me",
});

const offerings = [
  {
    title: "Murals",
    body: "Small and large-scale murals for corporate headquarters, homes, offices, hospitality venues, schools, hospitals, shopping centres and farms.",
  },
  {
    title: "Live wedding painting",
    body: "Live wedding paintings that capture the day as a finished artwork while the celebration is still happening.",
  },
  {
    title: "Commissions",
    body: "Custom artwork for canvases, vehicles, instruments and wedding backdrops, made around the brief.",
  },
  {
    title: "Workshops",
    body: "Mural workshops and art classes in Townsville for teams, students and community groups.",
  },
];

export default function WorkWithMePage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">Commissions</p>
        <h1 className="mt-3 max-w-4xl font-serif text-5xl md:text-7xl">Work with me</h1>
        <p className="mt-5 max-w-2xl leading-8 text-muted">
          Katie paints murals for schools, councils, cafes, workplaces and community walls. Start with the kind of place the mural is for.
        </p>
      </section>

      <section className="mx-auto mt-16 grid max-w-7xl gap-10 px-5 lg:px-8">
        {sectors.map((sector, index) => (
          <Reveal key={sector.slug}>
            <article className="grid gap-6 border-t border-line py-10 md:grid-cols-[220px_1fr] md:items-start">
              <p className="text-xs uppercase tracking-[0.18em] text-accent">0{index + 1}</p>
              <div>
                <h2 className="font-serif text-4xl">{sector.name}</h2>
                <p className="mt-4 max-w-2xl leading-8 text-muted">{sector.pitch}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="mt-8 bg-[#efe8dc]">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <h2 className="font-serif text-5xl">Also available</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {offerings.map((item) => (
              <article key={item.title} className="border border-line bg-background p-6">
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 leading-7 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/quote" className="inline-flex bg-accent px-6 py-3 text-sm tracking-[0.16em] text-accent-ink">
              Request a mural quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
