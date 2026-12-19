"use client";

import Image from "next/image";
import Link from "next/link";
import { formatAud } from "@/data/prints";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-foreground/40 transition-opacity ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeCart}
        aria-hidden={!isOpen}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-5">
          <h2 className="font-serif text-2xl">Cart</h2>
          <button
            type="button"
            onClick={closeCart}
            className="text-sm tracking-wide text-muted hover:text-foreground"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <p className="text-muted">Your cart is empty. Browse the print shop to add a work.</p>
          ) : (
            <ul className="space-y-6">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-card">
                    <Image src={item.image} alt={item.alt} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-lg leading-tight">{item.title}</p>
                    <p className="mt-1 text-sm text-muted">
                      {item.size}, {item.paper}
                    </p>
                    <p className="mt-1 text-sm">{formatAud(item.price)}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex items-center border border-line">
                        <button
                          type="button"
                          className="px-3 py-1"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                        >
                          -
                        </button>
                        <span className="min-w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          type="button"
                          className="px-3 py-1"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="text-sm text-muted underline-offset-4 hover:underline"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-line px-5 py-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm uppercase tracking-[0.16em] text-muted">Subtotal</span>
            <span className="font-serif text-2xl">{formatAud(subtotal)}</span>
          </div>
          <Link
            href="/checkout"
            onClick={closeCart}
            className={`block w-full bg-accent px-5 py-3 text-center text-sm tracking-[0.14em] text-accent-ink ${
              items.length === 0 ? "pointer-events-none opacity-40" : ""
            }`}
          >
            Checkout
          </Link>
        </div>
      </aside>
    </>
  );
}
