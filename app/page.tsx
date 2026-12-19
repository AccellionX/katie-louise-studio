import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { MuralCard } from "@/components/MuralCard";
import { PrintCard } from "@/components/PrintCard";
import { Reveal } from "@/components/Reveal";
import { caseStudies } from "@/data/case-studies";
import { prints } from "@/data/prints";
import { processSteps, sectors } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mural artist Australia | Schools, councils and brands",
  description:
    "Katie Louise Art paints large-scale murals for schools, councils and commercial clients across Australia. Request a mural quote or shop fine art prints.",
  path: "/",
});

export default function HomePage() {
  const featuredPrints = prints.slice(0, 4);

  return (
    <>
      <HomeHero />

      <section className="border-b border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 lg:px-8">
          {sectors.map((sector) => (
            <p key={sector.slug} className="text-xs uppercase tracking-[0.2em] text-muted">
              {sector.name}
            </p>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">Selected work</p>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">Featured case studies</h2>
            </div>
            <Link href="/murals" className="text-sm tracking-wide underline-offset-4 hover:underline">
              View all murals
            </Link>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {caseStudies.map((study, index) => (
            <Reveal key={study.slug} delay={index * 80}>
              <MuralCard
                mural={{
                  slug: study.slug,
                  title: study.title,
                  location: study.location,
                  sector: study.sector,
                  wallSize: study.wallSize,
                  image: study.heroImage,
                  alt: study.heroAlt,
                  caseStudy: true,
                }}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#efe8dc]">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.18em] text-muted">Commissions</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">How a mural project works</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 70}>
                <p className="text-sm tracking-[0.18em] text-accent">{step.number}</p>
                <h3 className="mt-3 font-serif text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{step.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">Print shop</p>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">Fine art prints</h2>
            </div>
            <Link href="/shop" className="text-sm tracking-wide underline-offset-4 hover:underline">
              Shop all prints
            </Link>
          </div>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {featuredPrints.map((product, index) => (
            <Reveal key={product.slug} delay={index * 60}>
              <PrintCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center lg:px-8">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.18em] text-accent">Placeholder</p>
            <blockquote className="mt-6 font-serif text-3xl leading-snug md:text-4xl">
              Client testimonial here
            </blockquote>
            <p className="mt-6 text-sm text-muted">[Name, organisation placeholder]</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-foreground text-background">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl">Have a wall in mind?</h2>
            <p className="mt-4 max-w-xl text-background/70">
              Share the site, the size and the timing. Katie will reply with next steps for a mural commission.
            </p>
          </div>
          <Link href="/quote" className="bg-accent px-6 py-3 text-sm tracking-[0.16em] text-accent-ink">
            Request a mural quote
          </Link>
        </div>
      </section>
    </>
  );
}
