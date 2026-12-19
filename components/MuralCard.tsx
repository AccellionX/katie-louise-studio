import Image from "next/image";
import Link from "next/link";
import type { Mural } from "@/data/murals";

export function MuralCard({ mural, tall = false }: { mural: Mural; tall?: boolean }) {
  const content = (
    <>
      <div className={`image-zoom relative bg-card ${tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
        <Image
          src={mural.image}
          alt={mural.alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="pt-4">
        <p className="text-xs uppercase tracking-[0.16em] text-muted">{mural.sector}</p>
        <h3 className="mt-2 font-serif text-2xl leading-tight">{mural.title}</h3>
        <p className="mt-2 text-sm text-muted">{mural.location}</p>
        <p className="mt-1 text-sm text-muted">{mural.wallSize}</p>
      </div>
    </>
  );

  if (mural.caseStudy) {
    return (
      <Link href={`/murals/${mural.slug}`} className="group block hover:text-accent">
        {content}
      </Link>
    );
  }

  return <article>{content}</article>;
}
