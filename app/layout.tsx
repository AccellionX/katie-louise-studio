import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider } from "@/components/CartProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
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

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "Katie Louise Art | Mural artist Australia",
    template: "%s | Katie Louise Art",
  },
  description:
    "Katie Louise is a professional mural artist from Townsville painting large-scale murals for schools, councils and brands across Australia.",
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
      <body className={`${fraunces.variable} ${outfit.variable} antialiased`}>
        <JsonLd data={localBusinessJsonLd()} />
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
