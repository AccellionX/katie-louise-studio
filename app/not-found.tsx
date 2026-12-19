import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-8 pt-28 text-center lg:px-8">
      <h1 className="font-serif text-5xl">Page not found</h1>
      <p className="mt-4 text-muted">That page is not part of this demo.</p>
      <Link href="/" className="mt-8 inline-flex bg-accent px-6 py-3 text-sm tracking-[0.16em] text-accent-ink">
        Back home
      </Link>
    </div>
  );
}
