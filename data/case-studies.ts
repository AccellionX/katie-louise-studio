import type { SectorName } from "./site";

export type CaseStudy = {
  slug: string;
  title: string;
  clientType: string;
  sector: SectorName;
  location: string;
  wallSize: string;
  wallWidthM: number;
  wallHeightM: number;
  timeframe: string;
  heroImage: string;
  heroAlt: string;
  brief: string;
  concept: string;
  result: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  gallery: { src: string; alt: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "miallo-kindness-matters",
    title: "Kindness Matters",
    clientType: "School",
    sector: "Schools",
    location: "Miallo, Queensland",
    wallSize: "Size on request",
    // TODO: confirm Miallo wall width and height in metres
    wallWidthM: 8.4,
    wallHeightM: 2.6,
    timeframe: "Painted on site",
    heroImage: "/murals/mural-01.jpg",
    heroAlt: "Kindness Matters mural at Miallo State School",
    brief:
      "Miallo school asked for a wall that children would pass every day, with Far North Queensland wildlife and a clear message of kindness.",
    concept:
      "Katie painted a long landscape of reef and rainforest: crocodile, cassowary, turtles, butterfly and fish, with Kindness Matters written across the blue water.",
    result:
      "The finished wall sits in the school grounds, a full-colour mural of local animals that students can read from the grass.",
    beforeImage: "/murals/mural-01-before.jpg",
    afterImage: "/murals/mural-01-after.jpg",
    beforeAlt: "Blank plaster wall before the Miallo mural",
    afterAlt: "Finished Kindness Matters mural at Miallo",
    gallery: [
      { src: "/murals/mural-01-gallery-01.jpg", alt: "Carpet python and crocodile detail on the Miallo mural" },
      { src: "/murals/mural-01-gallery-02.jpg", alt: "Wider view of the Kindness Matters mural at Miallo" },
      { src: "/murals/mural-01.jpg", alt: "Kindness Matters mural with turtles, cassowary and reef life" },
    ],
  },
  {
    slug: "alice-whitsundays",
    title: "Alice in Wonderland",
    clientType: "Hospitality venue",
    sector: "Hospitality",
    location: "Whitsundays, Queensland",
    wallSize: "Size on request",
    // TODO: confirm Alice in Wonderland wall width and height in metres
    wallWidthM: 11.2,
    wallHeightM: 2.8,
    timeframe: "Painted on site",
    heroImage: "/murals/mural-02.jpg",
    heroAlt: "Alice in Wonderland mural in the Whitsundays",
    brief:
      "The venue wanted a storybook wall that guests would notice as soon as they sat down, full of character and colour.",
    concept:
      "Katie painted Alice on a swing, the Mad Hatter tea party, the Cheshire Cat, mushrooms and garden creatures across one long interior wall.",
    result:
      "The mural turns the room into a Wonderland scene, with enough detail for a slow look and enough colour to read from across the floor.",
    beforeImage: "/murals/mural-02-before.jpg",
    afterImage: "/murals/mural-02-after.jpg",
    beforeAlt: "Blank plaster wall before the Alice mural",
    afterAlt: "Finished Alice in Wonderland mural in the Whitsundays",
    gallery: [
      { src: "/murals/mural-02-gallery-01.jpg", alt: "Mad Hatter tea party section of the Alice mural" },
      { src: "/murals/mural-02-gallery-02.jpg", alt: "Alice on a swing with the Cheshire Cat" },
      { src: "/murals/mural-02-gallery-03.jpg", alt: "Katie painting Alice on the Whitsundays mural" },
    ],
  },
  {
    slug: "lavarack-gallipoli",
    title: "Gallipoli poppies",
    clientType: "Defence site",
    sector: "Corporate",
    location: "Lavarack Barracks, Townsville",
    wallSize: "20 m wall",
    wallWidthM: 20,
    // TODO: confirm Lavarack wall height in metres. Length of 20 m is sourced from the gallery caption.
    wallHeightM: 1.4,
    timeframe: "Painted on site",
    heroImage: "/murals/mural-04.jpg",
    heroAlt: "Gallipoli mural at Lavarack Barracks, Townsville",
    brief:
      "Lavarack Barracks commissioned a long tribute wall for the site, carrying poppies, soldiers and the memory of Gallipoli.",
    concept:
      "Katie painted a twenty-metre mural along the retaining wall: red poppies, soldiers and a sunset landscape that reads from the path.",
    result:
      "The finished wall is a twenty-metre Gallipoli tribute in Townsville, with poppies and figures scaled to the length of the site.",
    beforeImage: "/murals/mural-04-before.jpg",
    afterImage: "/murals/mural-04-after.jpg",
    beforeAlt: "Blank plaster wall before the Lavarack mural",
    afterAlt: "Finished Gallipoli mural at Lavarack Barracks",
    gallery: [
      { src: "/murals/mural-04-gallery-01.jpg", alt: "Poppy field section of the Lavarack Gallipoli mural" },
      { src: "/murals/mural-04-gallery-02.jpg", alt: "Soldier and poppy detail on the Lavarack mural" },
      { src: "/murals/mural-04-gallery-03.jpg", alt: "Black and white Gallipoli landing scene on the Lavarack wall" },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug);
}
