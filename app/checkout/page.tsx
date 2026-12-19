"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { formatAud } from "@/data/prints";

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [placed, setPlaced] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPlaced(true);
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-2xl px-5 pb-8 pt-28 text-center lg:px-8">
        <p className="text-xs uppercase tracking-[0.18em] text-accent">Demo checkout</p>
        <h1 className="mt-3 font-serif text-5xl">Order received</h1>
        <p className="mt-5 leading-8 text-muted">
          This is a mock checkout. No payment was taken and no print will be shipped.
        </p>
        <Link href="/shop" className="mt-8 inline-flex bg-accent px-6 py-3 text-sm tracking-[0.16em] text-accent-ink">
          Back to the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-8 pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-muted">Demo only</p>
        <h1 className="mt-3 font-serif text-5xl">Checkout</h1>
        <p className="mt-4 leading-8 text-muted">
          Mock checkout page for the sales demo. Enter sample details to see the success state.
        </p>
        <form onSubmit={onSubmit} className="mt-8 grid gap-4">
          <input required className="border border-line bg-card px-4 py-3" placeholder="Full name" />
          <input required type="email" className="border border-line bg-card px-4 py-3" placeholder="Email" />
          <input required className="border border-line bg-card px-4 py-3" placeholder="Shipping address" />
          <input required className="border border-line bg-card px-4 py-3" placeholder="Suburb, state, postcode" />
          <button type="submit" className="mt-2 bg-accent px-6 py-3 text-sm tracking-[0.16em] text-accent-ink">
            Place mock order
          </button>
        </form>
      </div>
      <aside className="h-fit border border-line bg-card p-6">
        <h2 className="font-serif text-2xl">Order summary</h2>
        {items.length === 0 ? (
          <p className="mt-4 text-sm text-muted">Your cart is empty.</p>
        ) : (
          <ul className="mt-4 space-y-3 text-sm">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4">
                <span>
                  {item.title} ({item.size}, {item.paper}) x {item.quantity}
                </span>
                <span>{formatAud(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 flex justify-between border-t border-line pt-4">
          <span>Subtotal</span>
          <span className="font-serif text-2xl">{formatAud(subtotal)}</span>
        </div>
      </aside>
    </div>
  );
}
