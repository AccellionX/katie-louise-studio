import type { Metadata } from "next";
import { Fraunces, Outfit, Satisfy } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider } from "@/components/CartProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/data/site";
import { localBusinessJsonLd, metadataBase } from "@/lib/seo";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const satisfy = Satisfy({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-signature",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "Katie Louise Art | Townsville mural artist",
    template: "%s | Katie Louise Art",
  },
  description:
    "Katie Louise is a Townsville muralist painting large-scale walls for schools, cafes, councils and communities across Australia.",
  openGraph: {
    siteName: site.name,
    locale: "en_AU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU">
      <head>
        <link rel="preload" as="image" href="/murals/plaster.jpg" />
      </head>
      <body className={`${fraunces.variable} ${outfit.variable} ${satisfy.variable} antialiased`}>
        <JsonLd data={localBusinessJsonLd()} />
        <SmoothScroll>
          <CartProvider>
            <Header />
            <main>{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
