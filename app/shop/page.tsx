import { ShopGrid } from "@/components/ShopGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Print shop | Fine art prints from Australia",
  description:
    "Shop fine art prints by mural artist Katie Louise. Printed and shipped from Australia, with prices in AUD.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-8 pt-28 lg:px-8">
      <p className="inline-flex border border-accent px-3 py-1 text-xs uppercase tracking-[0.16em] text-accent">
        Printed and shipped from Australia
      </p>
      <h1 className="mt-5 font-serif text-5xl md:text-6xl">Print Shop</h1>
      <p className="mt-5 max-w-2xl leading-8 text-muted">
        Fine art prints of selected works. Titles, stories and prices are sample data for the demo. All prices are in AUD.
      </p>
      <div className="mt-12">
        <ShopGrid />
      </div>
    </div>
  );
}
