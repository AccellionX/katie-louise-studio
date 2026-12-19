import Image from "next/image";
import Link from "next/link";
import { BeforeAfter } from "@/components/BeforeAfter";
import { HomeHero } from "@/components/HomeHero";
import { PrintCard } from "@/components/PrintCard";
import { Reveal } from "@/components/Reveal";
import { murals } from "@/data/murals";
import { prints } from "@/data/prints";
import { marqueeItems, processSteps, stats, testimonial } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Townsville mural artist | Schools, cafes and community walls",
  description:
    "Katie Louise Art paints large-scale murals from Townsville across Australia. Request a mural quote or shop fine art prints.",
  path: "/",
});

const featured = murals.filter((item) => item.featured).slice(0, 6);

export default function HomePage() {
  const featuredPrints = prints.slice(0, 4);
  const loop = [...marqueeItems, ...marqueeItems];

  return (
    <>
      <HomeHero />

      <section className="overflow-hidden bg-[var(--colour-reef)] py-8 text-[var(--accent-ink)]">
        <div className="marquee-track gap-12 px-6">
          {loop.map((item, index) => (
            <p key={`${item}-${index}`} className="font-serif text-5xl leading-none md:text-7xl">
              {item}
              <span className="mx-8 text-[var(--accent-sun)]">/</span>
            </p>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">Selected walls</p>
              <h2 className="mt-3 font-serif text-5xl md:text-7xl">Featured work</h2>
            </div>
            <Link href="/murals" className="text-sm tracking-wide underline-offset-4 hover:underline">
              View all murals
            </Link>
          </div>
        </Reveal>
        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[240px] md:grid-cols-4">
          {featured.map((mural, index) => {
            const span =
              mural.featured === "lg"
                ? "col-span-2 row-span-2"
                : mural.featured === "md"
                  ? "col-span-2 row-span-1 md:col-span-2"
                  : "col-span-1 row-span-1";
            const inner = (
              <>
                <Image src={mural.image} alt={mural.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-white/80">{mural.location}</p>
                  <h3 className="mt-1 font-serif text-2xl leading-none md:text-3xl">{mural.title}</h3>
                </div>
              </>
            );
            return (
              <Reveal key={mural.slug} delay={index * 50} className={`${span} image-zoom relative bg-card`}>
                {mural.caseStudy ? (
                  <Link href={`/murals/${mural.slug}`} className="absolute inset-0">
                    {inner}
                  </Link>
                ) : (
                  <div className="absolute inset-0">{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">From blank to painted</p>
          <h2 className="mt-3 font-serif text-5xl md:text-6xl">Before and after</h2>
        </Reveal>
        <div className="mt-10">
          <BeforeAfter
            beforeSrc="/murals/mural-01-before.jpg"
            afterSrc="/murals/mural-01.jpg"
            beforeAlt="Blank plaster wall before painting"
            afterAlt="Finished Kindness Matters mural at Miallo"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <Reveal>
          <div className="image-zoom relative aspect-[4/5] bg-card">
            <Image
              src="/katie.jpg"
              alt="Katie Louise standing in front of a whale mural"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </Reveal>
        <Reveal>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">Meet Katie</p>
          <h2 className="mt-3 font-serif text-5xl md:text-6xl">Walls painted by hand, across Australia</h2>
          <div className="mt-6 space-y-5 text-base leading-8 text-muted">
            <p>
              Katie is a Townsville muralist painting schools, cafes, barracks and community walls from Far North Queensland to NSW. Each piece is made on site, at the scale of the wall.
            </p>
            <p>
              She works with business owners, schools and homeowners, and loves the moment a blank surface becomes a place people stop to look.
            </p>
          </div>
          <p className="mt-8 font-signature text-5xl text-accent">Katie Louise</p>
        </Reveal>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:grid-cols-3 lg:px-8">
          {stats.map((stat) => (
            <Reveal key={stat.label}>
              <p className="font-serif text-6xl md:text-7xl">{stat.value}</p>
              <p className="mt-3 text-sm uppercase tracking-[0.16em] text-muted">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">Commissions</p>
          <h2 className="mt-3 font-serif text-5xl md:text-6xl">How a mural project works</h2>
        </Reveal>
        <div className="relative mt-14 grid gap-10 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-5 hidden h-px bg-line md:block" />
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 70} className="relative">
              <p className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-background text-sm tracking-[0.12em] text-accent">
                {step.number}
              </p>
              <h3 className="mt-5 font-serif text-3xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{step.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">Print shop</p>
              <h2 className="mt-3 font-serif text-5xl md:text-6xl">Mural details, made small</h2>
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

      <section className="bg-[var(--colour-poppy)] text-white">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center lg:px-8">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.18em] text-white/80">{testimonial.name}</p>
            <blockquote className="mt-6 font-serif text-3xl leading-tight md:text-5xl">{testimonial.quote}</blockquote>
            <p className="mt-6 text-sm text-white/80">{testimonial.detail}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-foreground text-background">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-serif text-5xl md:text-6xl">Have a wall in mind?</h2>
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
