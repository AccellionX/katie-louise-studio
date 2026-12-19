export const printSizes = ["A4", "A3", "A2", "A1"] as const;

export const printDimensionsM: Record<(typeof printSizes)[number], { width: number; height: number }> = {
  A4: { width: 0.21, height: 0.297 },
  A3: { width: 0.297, height: 0.42 },
  A2: { width: 0.42, height: 0.594 },
  A1: { width: 0.594, height: 0.841 },
};
export const paperOptions = ["Fine art matte", "Canvas"] as const;

export type PrintSize = (typeof printSizes)[number];
export type PaperOption = (typeof paperOptions)[number];

export type PrintProduct = {
  slug: string;
  title: string;
  collection: string;
  story: string;
  image: string;
  detailImage: string;
  alt: string;
  detailAlt: string;
  prices: Record<PrintSize, Record<PaperOption, number>>;
};

const priceTable = (
  a4: number,
  a3: number,
  a2: number,
  a1: number,
): Record<PrintSize, Record<PaperOption, number>> => ({
  A4: { "Fine art matte": a4, Canvas: a4 + 40 },
  A3: { "Fine art matte": a3, Canvas: a3 + 55 },
  A2: { "Fine art matte": a2, Canvas: a2 + 80 },
  A1: { "Fine art matte": a1, Canvas: a1 + 120 },
});

export const prints: PrintProduct[] = [
  {
    slug: "coastal-study",
    title: "Coastal study",
    collection: "Coastal Light",
    story:
      "[Artwork story placeholder] A quiet study of tide, light and northern colour. Replace this with Katie's notes on the original painting.",
    image: "/prints/print-01.jpg",
    detailImage: "/prints/print-01-detail.jpg",
    alt: "Placeholder image of the Coastal study fine art print",
    detailAlt: "Placeholder detail image of the Coastal study print",
    prices: priceTable(65, 95, 160, 260),
  },
  {
    slug: "garden-study",
    title: "Garden study",
    collection: "Tropical Garden",
    story:
      "[Artwork story placeholder] Botanical forms drawn from tropical planting. Replace this with the story behind the original work.",
    image: "/prints/print-02.jpg",
    detailImage: "/prints/print-02-detail.jpg",
    alt: "Placeholder image of the Garden study fine art print",
    detailAlt: "Placeholder detail image of the Garden study print",
    prices: priceTable(65, 95, 160, 260),
  },
  {
    slug: "colour-field",
    title: "Colour field",
    collection: "Colour Field",
    story:
      "[Artwork story placeholder] Broad planes of colour from mural studies, reduced for the page. Replace with Katie's notes.",
    image: "/prints/print-03.jpg",
    detailImage: "/prints/print-03-detail.jpg",
    alt: "Placeholder image of the Colour field fine art print",
    detailAlt: "Placeholder detail image of the Colour field print",
    prices: priceTable(70, 110, 180, 290),
  },
  {
    slug: "northern-light",
    title: "Northern light",
    collection: "Coastal Light",
    story:
      "[Artwork story placeholder] Warm light over a northern horizon. Replace this with the story behind the artwork.",
    image: "/prints/print-04.jpg",
    detailImage: "/prints/print-04-detail.jpg",
    alt: "Placeholder image of the Northern light fine art print",
    detailAlt: "Placeholder detail image of the Northern light print",
    prices: priceTable(65, 95, 160, 260),
  },
  {
    slug: "harbour-wash",
    title: "Harbour wash",
    collection: "Coastal Light",
    story:
      "[Artwork story placeholder] Soft washes of harbour colour. Replace this with Katie's notes on the original painting.",
    image: "/prints/print-05.jpg",
    detailImage: "/prints/print-05-detail.jpg",
    alt: "Placeholder image of the Harbour wash fine art print",
    detailAlt: "Placeholder detail image of the Harbour wash print",
    prices: priceTable(65, 95, 160, 260),
  },
  {
    slug: "leaf-and-tide",
    title: "Leaf and tide",
    collection: "Tropical Garden",
    story:
      "[Artwork story placeholder] Leaf forms meeting tidal colour. Replace this with the story behind the artwork.",
    image: "/prints/print-06.jpg",
    detailImage: "/prints/print-06-detail.jpg",
    alt: "Placeholder image of the Leaf and tide fine art print",
    detailAlt: "Placeholder detail image of the Leaf and tide print",
    prices: priceTable(70, 110, 180, 290),
  },
  {
    slug: "warm-ochre",
    title: "Warm ochre",
    collection: "Colour Field",
    story:
      "[Artwork story placeholder] A field of ochre drawn from mural palettes. Replace this with Katie's notes.",
    image: "/prints/print-07.jpg",
    detailImage: "/prints/print-07-detail.jpg",
    alt: "Placeholder image of the Warm ochre fine art print",
    detailAlt: "Placeholder detail image of the Warm ochre print",
    prices: priceTable(70, 110, 180, 290),
  },
  {
    slug: "quiet-reef",
    title: "Quiet reef",
    collection: "Tropical Garden",
    story:
      "[Artwork story placeholder] A quieter reef study for interiors. Replace this with the story behind the artwork.",
    image: "/prints/print-08.jpg",
    detailImage: "/prints/print-08-detail.jpg",
    alt: "Placeholder image of the Quiet reef fine art print",
    detailAlt: "Placeholder detail image of the Quiet reef print",
    prices: priceTable(65, 95, 160, 260),
  },
];

export const collections = Array.from(new Set(prints.map((item) => item.collection)));

export function getPrint(slug: string) {
  return prints.find((item) => item.slug === slug);
}

export function formatAud(value: number) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function startingPrice(product: PrintProduct) {
  return product.prices.A4["Fine art matte"];
}
