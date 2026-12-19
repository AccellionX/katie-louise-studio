import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyViewer } from "@/components/CaseStudyViewer";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMetadata({
    title: `${study.title} | Mural case study`,
    description: `${study.title} by mural artist Katie Louise. ${study.sector} mural, ${study.wallSize}. Placeholder case study for the sales demo.`,
    path: `/murals/${study.slug}`,
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: study.title,
          creator: site.name,
          locationCreated: study.location,
          image: `${site.url}${study.heroImage}`,
        }}
      />
      <section className="relative min-h-[70vh]">
        <Image src={study.heroImage} alt={study.heroAlt} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
        <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-end px-5 pb-12 pt-28 lg:px-8">
          <p className="text-xs uppercase tracking-[0.2em] text-white/80">{study.sector}</p>
          <h1 className="mt-3 max-w-4xl font-serif text-5xl text-white md:text-6xl">{study.title}</h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {[
          ["Client type", study.clientType],
          ["Location", study.location],
          ["Wall size", study.wallSize],
          ["Timeframe", study.timeframe],
        ].map(([label, value]) => (
          <div key={label}>
            <p className="text-xs uppercase tracking-[0.16em] text-muted">{label}</p>
            <p className="mt-2 font-serif text-2xl">{value}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-8 lg:grid-cols-3 lg:px-8">
        {[
          ["The brief", study.brief],
          ["The concept", study.concept],
          ["The result", study.result],
        ].map(([title, body]) => (
          <Reveal key={title}>
            <h2 className="font-serif text-3xl">{title}</h2>
            <p className="mt-4 leading-8 text-muted">{body}</p>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <h2 className="font-serif text-4xl">Before and after</h2>
        <p className="mt-3 text-sm text-muted">
          Drag the slider to compare the placeholder wall photos, or open See it in place to view the mural on a wall sized to {study.wallSize}.
        </p>
        <div className="mt-8">
          <CaseStudyViewer
            beforeSrc={study.beforeImage}
            afterSrc={study.afterImage}
            beforeAlt={study.beforeAlt}
            afterAlt={study.afterAlt}
            wallWidthM={study.wallWidthM}
            wallHeightM={study.wallHeightM}
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <h2 className="font-serif text-4xl">Gallery</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {study.gallery.map((image) => (
            <div key={image.src} className="image-zoom relative aspect-[4/3] bg-card">
              <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 bg-foreground text-background">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-center lg:px-8">
          <h2 className="font-serif text-4xl">Start a similar project</h2>
          <Link href="/quote" className="bg-accent px-6 py-3 text-sm tracking-[0.16em] text-accent-ink">
            Request a mural quote
          </Link>
        </div>
      </section>
    </article>
  );
}
