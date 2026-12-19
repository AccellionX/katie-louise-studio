"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-5 py-24">
      <p className="text-xs uppercase tracking-[0.18em] text-muted">Katie Louise Art</p>
      <h1 className="mt-4 font-serif text-4xl md:text-5xl">This page could not be shown</h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
        A display problem stopped the page. You can try again, or continue browsing the murals and prints.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 w-fit bg-accent px-6 py-3 text-sm tracking-[0.16em] text-accent-ink"
      >
        Try again
      </button>
    </section>
  );
}
