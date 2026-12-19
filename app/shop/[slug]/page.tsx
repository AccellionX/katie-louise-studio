import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ProductDetail } from "@/components/ProductDetail";
import { getPrint, prints, startingPrice } from "@/data/prints";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return prints.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getPrint(slug);
  if (!product) return {};
  return pageMetadata({
    title: `${product.title} fine art print`,
    description: `${product.title} by Katie Louise Art. Fine art print, printed and shipped from Australia. Prices in AUD.`,
    path: `/shop/${product.slug}`,
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getPrint(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-5 pb-8 pt-28 lg:px-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.title,
          image: `${site.url}${product.image}`,
          description: product.story,
          brand: { "@type": "Brand", name: site.name },
          offers: {
            "@type": "Offer",
            priceCurrency: "AUD",
            price: startingPrice(product),
            availability: "https://schema.org/InStock",
            url: `${site.url}/shop/${product.slug}`,
          },
        }}
      />
      <ProductDetail product={product} />
    </div>
  );
}
