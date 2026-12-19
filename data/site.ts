export const site = {
  name: "Katie Louise Art",
  logo: "KATIE LOUISE ART",
  tagline: "Townsville mural and street artist, painting walls across Australia",
  location: "Townsville, Queensland",
  // TODO: confirm studio email with Katie
  email: "hello@katielouiseart.com",
  phone: "0461 328 438",
  phoneHref: "tel:0461328438",
  // TODO: confirm Instagram handle with Katie
  instagram: "instagram.com/katielouiseart",
  instagramHref: "https://instagram.com/katielouiseart",
  url: "https://katielouiseart.com.au",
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
      "Murals for school walls, libraries and shared outdoor spaces. Colour and local wildlife that students walk past every day.",
  },
  {
    slug: "councils",
    name: "Councils",
    pitch:
      "Public art for town entries, parks and community walls. Work that belongs to the place and the people who use it.",
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    pitch:
      "Feature walls for cafes, venues and farm stays. Artwork guests notice on arrival and remember after they leave.",
  },
  {
    slug: "corporate",
    name: "Corporate",
    pitch:
      "Murals for workplaces, barracks and commercial sites. Large-scale painting that gives a wall a clear identity.",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    pitch:
      "Katie paints for hospitals and care settings as well as schools and venues. Share the room, the light and the people who will live with the wall.",
  },
] as const;

export type SectorName = (typeof sectors)[number]["name"];

export const processSteps = [
  {
    number: "01",
    title: "Enquiry",
    body: "Share the wall, the site and the feeling you want. Photos, rough measurements and timing help the first conversation.",
  },
  {
    number: "02",
    title: "Concept",
    body: "Katie develops a painted concept for the space, with colour, story and composition shaped around the brief.",
  },
  {
    number: "03",
    title: "On the wall",
    body: "The mural is painted by hand on location. Access, surface prep and site conditions are planned before work begins.",
  },
  {
    number: "04",
    title: "Handover",
    body: "The finished wall is reviewed with you, photographed, and left ready for the people who will live with it.",
  },
] as const;

export const marqueeItems = [
  "Schools",
  "Councils",
  "Cafes",
  "Hospitals",
  "Shopping centres",
  "Farms",
  "Hotels",
] as const;

// TODO: confirm murals painted with Katie
export const stats = [
  { value: "40+", label: "Murals painted" },
  // TODO: confirm towns and cities with Katie
  { value: "12", label: "Towns and cities" },
  // TODO: confirm years painting with Katie. Full-time from 2023.
  { value: "3", label: "Years painting" },
] as const;

export const testimonial = {
  quote:
    "We commissioned Katie to paint a mural at The Bloom Room, our flower and coffee shop on Ingham Road. She captured our vision and the finished wall surpassed what we hoped for. We highly recommend her.",
  name: "The Bloom Room",
  detail: "Flower and coffee shop, Ingham Road, Townsville",
} as const;
// TODO: confirm Bloom Room testimonial wording with Katie
