export const site = {
  name: "Katie Louise Art",
  logo: "KATIE LOUISE ART",
  tagline: "Large-scale murals for schools, councils and brands across Australia",
  location: "Based in Townsville, painting Australia-wide",
  emailPlaceholder: "[Email placeholder]",
  phonePlaceholder: "[Phone placeholder]",
  instagramPlaceholder: "[Instagram placeholder]",
  instagramHandle: "[@instagram placeholder]",
  abnPlaceholder: "ABN [placeholder]",
  url: "https://katielouiseart.com.au",
  accentNote: "Accent colour is set in globals.css as --accent for easy swapping.",
} as const;

export const nav = [
  { href: "/murals", label: "Murals" },
  { href: "/work-with-me", label: "Work with me" },
  { href: "/shop", label: "Print Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const sectors = [
  {
    slug: "schools",
    name: "Schools",
    pitch:
      "Murals for arrival walls, libraries, playgrounds and shared learning spaces. Designed with students, staff and families in mind.",
  },
  {
    slug: "councils",
    name: "Councils",
    pitch:
      "Public art for civic walls, laneways, amenities blocks and community facilities. Work that belongs to the place and the people who use it.",
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    pitch:
      "Feature walls for cafes, hotels, venues and dining rooms. Colour and story that guests remember after they leave.",
  },
  {
    slug: "corporate",
    name: "Corporate",
    pitch:
      "Murals for offices, foyers, campuses and brand environments. Large-scale artwork that gives a workplace a clear identity.",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    pitch:
      "Calm, considered murals for clinics, hospitals and care settings. Artwork that supports a welcoming arrival and a quieter wait.",
  },
] as const;

export type SectorName = (typeof sectors)[number]["name"];

export const processSteps = [
  {
    number: "01",
    title: "Enquiry",
    body: "Share the wall, the site and the outcome you need. Photos, measurements and timing help the first conversation.",
  },
  {
    number: "02",
    title: "Concept design",
    body: "Katie develops a painted concept for the space, with colour, composition and subject shaped around the brief.",
  },
  {
    number: "03",
    title: "Painting on site",
    body: "The mural is painted on location. Access, surface prep and site conditions are planned before work begins.",
  },
  {
    number: "04",
    title: "Handover",
    body: "The finished wall is reviewed with you, photographed, and handed over with care notes for the surface.",
  },
] as const;
