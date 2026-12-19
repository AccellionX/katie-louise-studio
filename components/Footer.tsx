"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { nav, site } from "@/data/site";

export function Footer() {
  const [joined, setJoined] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setJoined(true);
  }

  return (
    <footer className="mt-24 border-t border-line bg-[#efe8dc]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-serif text-lg tracking-[0.18em]">{site.logo}</p>
          <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
            Townsville muralist painting schools, venues, councils and community walls across Australia.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">Navigate</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/quote" className="hover:text-accent">
                Request a quote
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">Studio</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>{site.location}</li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-accent">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="hover:text-accent">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.instagramHref} className="hover:text-accent">
                {site.instagram}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">Newsletter</p>
          <p className="mt-4 text-sm leading-7 text-muted">Occasional notes on new murals and print releases.</p>
          {joined ? (
            <p className="mt-4 text-sm">Thank you. Katie will be in touch when the next mural is finished.</p>
          ) : (
            <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Email address"
                className="border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent"
              />
              <button type="submit" className="bg-foreground px-4 py-2 text-sm text-background">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
      <div className="border-t border-line px-5 py-5 text-center text-xs tracking-wide text-muted lg:px-8">
        Concept redesign by AccellionX
      </div>
    </footer>
  );
}
