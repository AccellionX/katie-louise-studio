import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact | Mural artist Townsville, Australia-wide",
  description:
    "Contact Katie Louise Art in Townsville. Email, phone and Instagram placeholders. Painting murals Australia-wide.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-8 pt-28 lg:px-8">
      <p className="text-xs uppercase tracking-[0.18em] text-muted">Studio</p>
      <h1 className="mt-3 font-serif text-5xl md:text-6xl">Contact</h1>
      <p className="mt-5 max-w-2xl leading-8 text-muted">{site.location}</p>

      <dl className="mt-12 divide-y divide-line border-y border-line">
        {[
          ["Email", site.emailPlaceholder],
          ["Phone", site.phonePlaceholder],
          ["Instagram", site.instagramPlaceholder],
          ["Service area", site.location],
        ].map(([label, value]) => (
          <div key={label} className="grid gap-2 py-6 sm:grid-cols-[180px_1fr]">
            <dt className="text-xs uppercase tracking-[0.16em] text-muted">{label}</dt>
            <dd className="font-serif text-2xl">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-8 text-sm text-muted">
        Contact details are placeholders for the sales demo. Replace them before launch.
      </p>
    </div>
  );
}
