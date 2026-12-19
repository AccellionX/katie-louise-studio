import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Katie Louise | Mural artist Australia",
  description:
    "Meet Katie Louise, a professional mural artist from Townsville who paints large-scale murals across Australia.",
  path: "/about",
});

const process = [
  { src: "/murals/process-01.jpg", alt: "Placeholder photo of studio sketches and colour studies" },
  { src: "/murals/process-02.jpg", alt: "Placeholder photo of concept artwork on paper" },
  { src: "/murals/process-03.jpg", alt: "Placeholder photo of a mural being painted on site" },
  { src: "/murals/process-04.jpg", alt: "Placeholder photo of a finished mural detail" },
];

export default function AboutPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">About</p>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl">Katie Louise</h1>
          <div className="mt-6 space-y-5 leading-8 text-muted">
            <p>
              Katie Louise is a professional mural artist from Townsville, Australia. She paints large murals for schools, councils, businesses and commercial clients across Australia.
            </p>
            <p>
              [Story placeholder] Add Katie&apos;s path into mural painting, the kinds of walls she loves, and how she works with clients from first conversation through to handover.
            </p>
            <p>
              She is also preparing to sell fine art prints online, so collectors can live with smaller works drawn from the same colour and mark-making as the murals.
            </p>
          </div>
        </div>
        <div className="relative aspect-[4/5] bg-card">
          <Image
            src="/murals/about-portrait.jpg"
            alt="Placeholder portrait of mural artist Katie Louise"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl">Process</h2>
          <p className="mt-3 max-w-2xl text-muted">Placeholder process photographs. Drop in real studio and site images with the same file names.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {process.map((image) => (
            <div key={image.src} className="image-zoom relative aspect-[4/3] bg-card">
              <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#efe8dc]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <h2 className="font-serif text-4xl">Across Australia</h2>
            <p className="mt-4 leading-8 text-muted">
              Based in Townsville, painting Australia-wide. The map below uses sample pins. Replace it with confirmed project locations.
            </p>
          </div>
          <div className="overflow-hidden border border-line bg-background">
            <Image
              src="/murals/australia-map.svg"
              alt="Placeholder map of Australia with sample pins for mural locations"
              width={800}
              height={720}
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
