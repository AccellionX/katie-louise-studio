import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Katie Louise | Townsville mural artist",
  description:
    "Meet Katie Louise, a Townsville muralist painting schools, venues and community walls across Australia.",
  path: "/about",
});

const process = [
  { src: "/murals/process-01.jpg", alt: "Coffee machine detail from Katie's Townsville mural" },
  { src: "/murals/process-02.jpg", alt: "Katie painting Alice on a swing for the Whitsundays mural" },
  { src: "/murals/process-03.jpg", alt: "Katie painting a sea turtle mural on an outdoor wall" },
  { src: "/murals/process-04.jpg", alt: "Katie painting a colourful portrait mural indoors" },
];

export default function AboutPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">About</p>
          <h1 className="mt-3 font-serif text-5xl md:text-7xl">Katie Louise</h1>
          <div className="mt-6 space-y-5 leading-8 text-muted">
            <p>
              Hi, I am Katie. I am an ex-emergency nurse and a mum to my 8 year old girl. I have been drawing since childhood, and in 2023 I took the leap to become a full-time artist.
            </p>
            <p>
              I found Mural Nomad on Instagram, who encouraged me to keep creating and gave me the confidence to paint walls for people. Working closely with business owners and homeowners has been personal, and I have loved seeing the community response to public work.
            </p>
            <p>
              Painting takes me away and makes me feel alive. I am spiritual, and I hope to use my art to help others, give back, and inspire people to create the life they want to live.
            </p>
            <p className="font-signature text-4xl text-accent">Katie xo</p>
          </div>
        </div>
        <div className="image-zoom relative aspect-[4/5] bg-card">
          <Image
            src="/katie.jpg"
            alt="Katie Louise in front of a whale mural"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Reveal>
          <h2 className="font-serif text-5xl">On the wall</h2>
          <p className="mt-3 max-w-2xl leading-8 text-muted">Studio days, ladders, and the slow work of painting a wall by hand.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {process.map((image) => (
            <div key={image.src} className="image-zoom relative aspect-[4/3] bg-card">
              <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
