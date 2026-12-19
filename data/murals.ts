import type { SectorName } from "./site";

export type Mural = {
  slug: string;
  title: string;
  location: string;
  sector: SectorName;
  wallSize: string;
  image: string;
  alt: string;
  caseStudy?: boolean;
  featured?: "lg" | "md" | "sm";
};

export const murals: Mural[] = [
  {
    slug: "miallo-kindness-matters",
    title: "Kindness Matters",
    location: "Miallo, Queensland",
    sector: "Schools",
    wallSize: "Size on request",
    image: "/murals/mural-01.jpg",
    alt: "Miallo school mural with reef and rainforest animals and the words Kindness Matters",
    caseStudy: true,
    featured: "lg",
  },
  {
    slug: "alice-whitsundays",
    title: "Alice in Wonderland",
    location: "Whitsundays, Queensland",
    sector: "Hospitality",
    wallSize: "Size on request",
    image: "/murals/mural-02.jpg",
    alt: "Alice in Wonderland mural in the Whitsundays with Alice on a swing, the Mad Hatter tea party and the Cheshire Cat",
    caseStudy: true,
    featured: "md",
  },
  {
    slug: "townsville-coffee-wall",
    title: "Coffee and cane",
    // TODO: confirm this coffee mural is The Bloom Room on Ingham Road
    location: "Ingham Road, Townsville",
    sector: "Hospitality",
    wallSize: "Size on request",
    image: "/murals/mural-03.jpg",
    alt: "Townsville outdoor mural with a coffee machine, coffee cherries, sugarcane and the words however you like it",
    featured: "md",
  },
  {
    slug: "lavarack-gallipoli",
    title: "Gallipoli poppies",
    location: "Lavarack Barracks, Townsville",
    sector: "Corporate",
    wallSize: "20 m wall",
    image: "/murals/mural-04.jpg",
    alt: "Twenty-metre Gallipoli mural at Lavarack Barracks in Townsville, with poppies and Australian soldiers",
    caseStudy: true,
    featured: "lg",
  },
  {
    slug: "de-lokal-curlew",
    title: "Curlew at De Lokal",
    location: "Cannon Park, Townsville",
    sector: "Hospitality",
    wallSize: "Size on request",
    image: "/murals/mural-05.jpg",
    alt: "Bush stone-curlew mural painted for De Lokal at Cannon Park, Townsville",
    featured: "sm",
  },
  {
    slug: "townsville-candy-cane",
    title: "Sugarcane and candy canes",
    location: "Townsville, Queensland",
    // TODO: confirm sector. The photo is an interior Townsville mural; Healthcare is used so the portfolio can speak to hospital and care walls Katie lists on her site.
    sector: "Healthcare",
    wallSize: "Size on request",
    image: "/murals/mural-06.jpg",
    alt: "Colourful Townsville mural with sugarcane, candy canes, a cow and a family hugging under the sun",
    featured: "sm",
  },
  {
    slug: "breeza-ben-hall",
    title: "Welcome to Breeza",
    location: "Breeza, NSW",
    sector: "Councils",
    wallSize: "Size on request",
    image: "/murals/mural-07.jpg",
    alt: "Breeza mural depicting bushranger Ben Hall under a Welcome to Breeza sign",
    featured: "md",
  },
  {
    slug: "watagan-container",
    title: "Watagan farm stay",
    location: "Lake Macquarie, NSW",
    sector: "Hospitality",
    wallSize: "Size on request",
    image: "/murals/mural-08.jpg",
    alt: "Container mural at a Lake Macquarie farm stay showing kangaroos, cattle, birds and windmills in the Watagan region",
  },
  {
    slug: "school-accomplishment",
    title: "Every accomplishment starts with trying",
    // TODO: confirm school name and location for this flower quote mural
    location: "Bowen, Queensland",
    sector: "Schools",
    wallSize: "Size on request",
    image: "/murals/mural-09.jpg",
    alt: "School wall mural with tropical flowers and the quote Every accomplishment starts with the decision to try",
  },
  {
    slug: "cairns-birthday-star",
    title: "Birthday Star",
    location: "Cairns, Queensland",
    sector: "Hospitality",
    wallSize: "Size on request",
    image: "/murals/mural-10.jpg",
    alt: "Cairns space-themed mural with green aliens, planets and a Birthday Star sign",
  },
  {
    slug: "cairns-defy-gravity",
    title: "Let's Defy Gravity",
    location: "Cairns, Queensland",
    sector: "Corporate",
    wallSize: "Size on request",
    image: "/murals/mural-11.jpg",
    alt: "Cairns mural with rainbow colour bursting from a megaphone and the words Let's Defy Gravity",
  },
  {
    slug: "alice-cheshire",
    title: "Cheshire Cat wall",
    // TODO: confirm location. The Alice mural is sourced to the Whitsundays; this related wall is listed in Melbourne until Katie confirms.
    location: "Melbourne, VIC",
    sector: "Hospitality",
    wallSize: "Size on request",
    image: "/murals/mural-12.jpg",
    alt: "Alice in Wonderland mural with the Cheshire Cat, tea party and colourful mushrooms",
  },
];

export function getMural(slug: string) {
  return murals.find((item) => item.slug === slug);
}
