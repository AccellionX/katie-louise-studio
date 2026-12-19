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
    slug: "miallo-python",
    title: "Miallo python",
    collection: "Mural details",
    story:
      "A close crop from the Kindness Matters mural at Miallo: carpet python, crocodile and rainforest leaves painted on brick.",
    image: "/prints/print-01.jpg",
    detailImage: "/prints/print-01-detail.jpg",
    alt: "Carpet python and crocodile detail from the Miallo Kindness Matters mural",
    detailAlt: "Closer detail of the Miallo mural python and leaves",
    prices: priceTable(65, 95, 160, 260),
  },
  {
    slug: "coffee-cherries",
    title: "Coffee cherries",
    collection: "Mural details",
    story:
      "Coffee cherries and leaves from the Townsville coffee mural, cropped for a smaller wall at home.",
    image: "/prints/print-02.jpg",
    detailImage: "/prints/print-02-detail.jpg",
    alt: "Coffee cherry detail from the Townsville coffee mural",
    detailAlt: "Closer crop of painted coffee cherries",
    prices: priceTable(65, 95, 160, 260),
  },
  {
    slug: "gallipoli-poppies",
    title: "Gallipoli poppies",
    collection: "Mural details",
    story:
      "Red poppies from the Lavarack Barracks Gallipoli mural in Townsville.",
    image: "/prints/print-03.jpg",
    detailImage: "/prints/print-03-detail.jpg",
    alt: "Poppy field detail from the Lavarack Gallipoli mural",
    detailAlt: "Closer crop of painted poppies",
    prices: priceTable(70, 110, 180, 290),
  },
  {
    slug: "alice-swing",
    title: "Alice on a swing",
    collection: "Wonderland",
    story:
      "Alice on a swing, with the Cheshire Cat above, from the Whitsundays Alice in Wonderland mural.",
    image: "/prints/print-04.jpg",
    detailImage: "/prints/print-04-detail.jpg",
    alt: "Alice on a swing from the Whitsundays mural",
    detailAlt: "Closer detail of Alice and the Cheshire Cat",
    prices: priceTable(65, 95, 160, 260),
  },
  {
    slug: "de-lokal-curlew",
    title: "Cannon Park curlew",
    collection: "Mural details",
    story:
      "The bush stone-curlew from the De Lokal mural at Cannon Park, Townsville.",
    image: "/prints/print-05.jpg",
    detailImage: "/prints/print-05-detail.jpg",
    alt: "Curlew detail from the De Lokal mural in Townsville",
    detailAlt: "Closer crop of the painted curlew",
    prices: priceTable(65, 95, 160, 260),
  },
  {
    slug: "candy-cane-field",
    title: "Candy cane field",
    collection: "Wonderland",
    story:
      "Candy canes and sugarcane from the colourful Townsville mural.",
    image: "/prints/print-06.jpg",
    detailImage: "/prints/print-06-detail.jpg",
    alt: "Candy cane detail from the Townsville mural",
    detailAlt: "Closer crop of painted candy canes",
    prices: priceTable(70, 110, 180, 290),
  },
  {
    slug: "breeza-ben-hall",
    title: "Ben Hall at Breeza",
    collection: "Mural details",
    story:
      "Ben Hall on horseback from the Welcome to Breeza mural in NSW.",
    image: "/prints/print-07.jpg",
    detailImage: "/prints/print-07-detail.jpg",
    alt: "Ben Hall detail from the Breeza mural",
    detailAlt: "Closer crop of the Breeza mural horse and rider",
    prices: priceTable(70, 110, 180, 290),
  },
  {
    slug: "birthday-star",
    title: "Birthday Star",
    collection: "Wonderland",
    story:
      "Party aliens from the Cairns Birthday Star mural.",
    image: "/prints/print-08.jpg",
    detailImage: "/prints/print-08-detail.jpg",
    alt: "Green aliens from the Cairns Birthday Star mural",
    detailAlt: "Closer crop of the painted aliens",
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
// TODO: confirm print titles, prices and whether these mural crops should be sold as prints
