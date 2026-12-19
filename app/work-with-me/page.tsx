import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { sectors } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work with me | Council mural artist and commercial commissions",
  description:
    "Commission Katie Louise Art for school murals, council public art, hospitality, corporate and healthcare walls across Australia.",
  path: "/work-with-me",
});

const reasons = [
  {
    title: "Travels nationwide",
    body: "[Placeholder: confirm travel arrangements, lead times and preferred regions.]",
  },
  {
    title: "Fully insured",
    body: "[Placeholder: confirm insurance cover, public liability and site requirements.]",
  },
  {
    title: "Community consultation",
    body: "[Placeholder: confirm how consultation works with schools, councils and communities.]",
  },
  {
    title: "Durable materials",
    body: "[Placeholder: confirm paints, sealers, warranties and expected lifespan.]",
  },
];

export default function WorkWithMePage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">Commissions</p>
        <h1 className="mt-3 max-w-4xl font-serif text-5xl md:text-6xl">Work with me</h1>
        <p className="mt-5 max-w-2xl leading-8 text-muted">
          Katie paints large murals for schools, councils, businesses and commercial clients. Each sector below is a short pitch for the sales demo.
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
          <p className="text-xs uppercase tracking-[0.18em] text-accent">Placeholders to confirm</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Why councils and schools choose Katie</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {reasons.map((reason) => (
              <article key={reason.title} className="border border-line bg-background p-6">
                <h3 className="font-serif text-2xl">{reason.title}</h3>
                <p className="mt-3 leading-7 text-muted">{reason.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="/capability-statement.pdf"
              className="bg-foreground px-6 py-3 text-center text-sm tracking-[0.16em] text-background"
              download
            >
              Download capability statement
            </a>
            <Link href="/quote" className="bg-accent px-6 py-3 text-center text-sm tracking-[0.16em] text-accent-ink">
              Request a mural quote
            </Link>
          </div>
          <p className="mt-3 text-sm text-muted">Dummy PDF link for the sales demo.</p>
        </div>
      </section>
    </div>
  );
}
