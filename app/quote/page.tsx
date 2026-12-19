import { QuoteForm } from "@/components/QuoteForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Request a mural quote | Townsville mural artist",
  description:
    "Request a mural quote from Katie Louise Art. Share project type, location, wall size, surface, deadline and budget.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-8 pt-28 lg:px-8">
      <p className="text-xs uppercase tracking-[0.18em] text-muted">Commissions</p>
      <h1 className="mt-3 font-serif text-5xl">Request a quote</h1>
      <p className="mt-5 leading-8 text-muted">
        Share the wall, the site and the timing. Katie will follow up with concept questions and a quote.
      </p>
      <div className="mt-10">
        <QuoteForm />
      </div>
    </div>
  );
}
