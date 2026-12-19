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
    slug: "school-arrival-wall",
    title: "School arrival wall",
    clientType: "School [client name placeholder]",
    sector: "Schools",
    location: "[Location placeholder], QLD",
    wallSize: "12.0 m x 3.2 m",
    wallWidthM: 12,
    wallHeightM: 3.2,
    timeframe: "[Timeframe placeholder]",
    heroImage: "/murals/mural-01.jpg",
    heroAlt: "Placeholder hero photo of a school arrival wall mural",
    brief:
      "[Brief placeholder] The school wanted a welcoming arrival wall that students, families and visitors would see every day. The brief asked for colour, local character and a surface that could handle daily traffic.",
    concept:
      "[Concept placeholder] Katie developed a painted concept with a clear focal point, a calm reading distance for the street, and details that reward a closer look from the gate.",
    result:
      "[Result placeholder] The finished mural gives the arrival a distinct identity. Replace this paragraph with the real project outcome, photography notes and any community involvement.",
    beforeImage: "/murals/mural-01-before.jpg",
    afterImage: "/murals/mural-01-after.jpg",
    beforeAlt: "Placeholder photo of the unpainted school wall before the mural",
    afterAlt: "Placeholder photo of the finished school arrival mural",
    gallery: [
      { src: "/murals/mural-01-gallery-01.jpg", alt: "Placeholder gallery photo of the school mural, wide view" },
      { src: "/murals/mural-01-gallery-02.jpg", alt: "Placeholder gallery photo of painted detail on the school wall" },
      { src: "/murals/mural-01-gallery-03.jpg", alt: "Placeholder gallery photo of the school mural from the approach" },
      { src: "/murals/mural-01-gallery-04.jpg", alt: "Placeholder gallery photo of colour and line work on the school mural" },
    ],
  },
  {
    slug: "civic-laneway",
    title: "Civic laneway mural",
    clientType: "Council [client name placeholder]",
    sector: "Councils",
    location: "[Location placeholder], QLD",
    wallSize: "18.0 m x 4.5 m",
    wallWidthM: 18,
    wallHeightM: 4.5,
    timeframe: "[Timeframe placeholder]",
    heroImage: "/murals/mural-02.jpg",
    heroAlt: "Placeholder hero photo of a civic laneway mural",
    brief:
      "[Brief placeholder] The council asked for a public mural that would lift a well-used laneway and feel connected to the surrounding neighbourhood.",
    concept:
      "[Concept placeholder] The concept used large colour fields for long views, with finer marks for people walking the lane. Community consultation notes can be added here.",
    result:
      "[Result placeholder] The laneway now reads as a public artwork. Replace this copy with the confirmed outcome, materials and any opening notes.",
    beforeImage: "/murals/mural-02-before.jpg",
    afterImage: "/murals/mural-02-after.jpg",
    beforeAlt: "Placeholder photo of the unpainted civic laneway wall",
    afterAlt: "Placeholder photo of the finished civic laneway mural",
    gallery: [
      { src: "/murals/mural-02-gallery-01.jpg", alt: "Placeholder gallery photo of the civic laneway mural, full length" },
      { src: "/murals/mural-02-gallery-02.jpg", alt: "Placeholder gallery photo of laneway mural detail" },
      { src: "/murals/mural-02-gallery-03.jpg", alt: "Placeholder gallery photo of the mural in the laneway context" },
      { src: "/murals/mural-02-gallery-04.jpg", alt: "Placeholder gallery photo of painted texture on the civic wall" },
    ],
  },
  {
    slug: "hospitality-courtyard",
    title: "Hospitality courtyard mural",
    clientType: "Hospitality [client name placeholder]",
    sector: "Hospitality",
    location: "[Location placeholder], QLD",
    wallSize: "8.0 m x 3.0 m",
    wallWidthM: 8,
    wallHeightM: 3,
    timeframe: "[Timeframe placeholder]",
    heroImage: "/murals/mural-03.jpg",
    heroAlt: "Placeholder hero photo of a hospitality courtyard mural",
    brief:
      "[Brief placeholder] The venue wanted a courtyard wall that would photograph well, sit comfortably with outdoor dining, and hold its colour in weather.",
    concept:
      "[Concept placeholder] Katie proposed a mural with a strong silhouette from the entry and quieter passages for guests seated nearby.",
    result:
      "[Result placeholder] The courtyard now has a painted focal wall. Replace this with the real result and any notes from the venue.",
    beforeImage: "/murals/mural-03-before.jpg",
    afterImage: "/murals/mural-03-after.jpg",
    beforeAlt: "Placeholder photo of the unpainted hospitality courtyard wall",
    afterAlt: "Placeholder photo of the finished hospitality courtyard mural",
    gallery: [
      { src: "/murals/mural-03-gallery-01.jpg", alt: "Placeholder gallery photo of the courtyard mural, full wall" },
      { src: "/murals/mural-03-gallery-02.jpg", alt: "Placeholder gallery photo of courtyard mural detail" },
      { src: "/murals/mural-03-gallery-03.jpg", alt: "Placeholder gallery photo of the mural beside outdoor seating" },
      { src: "/murals/mural-03-gallery-04.jpg", alt: "Placeholder gallery photo of colour on the hospitality wall" },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug);
}
