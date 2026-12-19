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
};

export const murals: Mural[] = [
  {
    slug: "school-arrival-wall",
    title: "School arrival wall",
    location: "[Location placeholder], QLD",
    sector: "Schools",
    wallSize: "12.0 m x 3.2 m",
    image: "/murals/mural-01.jpg",
    alt: "Placeholder photo of a colourful school arrival wall mural",
    caseStudy: true,
  },
  {
    slug: "civic-laneway",
    title: "Civic laneway mural",
    location: "[Location placeholder], QLD",
    sector: "Councils",
    wallSize: "18.0 m x 4.5 m",
    image: "/murals/mural-02.jpg",
    alt: "Placeholder photo of a large civic laneway mural",
    caseStudy: true,
  },
  {
    slug: "hospitality-courtyard",
    title: "Hospitality courtyard mural",
    location: "[Location placeholder], QLD",
    sector: "Hospitality",
    wallSize: "8.0 m x 3.0 m",
    image: "/murals/mural-03.jpg",
    alt: "Placeholder photo of a hospitality courtyard mural",
    caseStudy: true,
  },
  {
    slug: "library-reading-wall",
    title: "Library reading wall",
    location: "[Location placeholder], QLD",
    sector: "Schools",
    wallSize: "9.5 m x 2.8 m",
    image: "/murals/mural-04.jpg",
    alt: "Placeholder photo of a school library mural",
  },
  {
    slug: "community-amenities",
    title: "Community amenities mural",
    location: "[Location placeholder], NSW",
    sector: "Councils",
    wallSize: "14.0 m x 3.6 m",
    image: "/murals/mural-05.jpg",
    alt: "Placeholder photo of a council amenities block mural",
  },
  {
    slug: "dining-room-feature",
    title: "Dining room feature wall",
    location: "[Location placeholder], VIC",
    sector: "Hospitality",
    wallSize: "6.4 m x 2.7 m",
    image: "/murals/mural-06.jpg",
    alt: "Placeholder photo of a restaurant feature wall mural",
  },
  {
    slug: "campus-foyer",
    title: "Campus foyer mural",
    location: "[Location placeholder], QLD",
    sector: "Corporate",
    wallSize: "10.0 m x 4.0 m",
    image: "/murals/mural-07.jpg",
    alt: "Placeholder photo of a corporate campus foyer mural",
  },
  {
    slug: "clinic-waiting-wall",
    title: "Clinic waiting wall",
    location: "[Location placeholder], QLD",
    sector: "Healthcare",
    wallSize: "7.2 m x 2.6 m",
    image: "/murals/mural-08.jpg",
    alt: "Placeholder photo of a healthcare waiting room mural",
  },
  {
    slug: "playground-boundary",
    title: "Playground boundary wall",
    location: "[Location placeholder], QLD",
    sector: "Schools",
    wallSize: "16.0 m x 2.4 m",
    image: "/murals/mural-09.jpg",
    alt: "Placeholder photo of a school playground boundary mural",
  },
  {
    slug: "town-entry-wall",
    title: "Town entry wall",
    location: "[Location placeholder], QLD",
    sector: "Councils",
    wallSize: "20.0 m x 3.8 m",
    image: "/murals/mural-10.jpg",
    alt: "Placeholder photo of a town entry mural for a council site",
  },
  {
    slug: "hotel-lobby",
    title: "Hotel lobby mural",
    location: "[Location placeholder], NSW",
    sector: "Hospitality",
    wallSize: "11.0 m x 3.4 m",
    image: "/murals/mural-11.jpg",
    alt: "Placeholder photo of a hotel lobby mural",
  },
  {
    slug: "workplace-stair",
    title: "Workplace stair mural",
    location: "[Location placeholder], VIC",
    sector: "Corporate",
    wallSize: "5.5 m x 6.0 m",
    image: "/murals/mural-12.jpg",
    alt: "Placeholder photo of a workplace stairwell mural",
  },
];
