import { caseStudies } from "@/data/case-studies";
import { prints } from "@/data/prints";
import { site } from "@/data/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/murals", "/work-with-me", "/quote", "/shop", "/about", "/contact", "/checkout"];
  return [
    ...staticRoutes.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date(),
    })),
    ...caseStudies.map((study) => ({
      url: `${site.url}/murals/${study.slug}`,
      lastModified: new Date(),
    })),
    ...prints.map((product) => ({
      url: `${site.url}/shop/${product.slug}`,
      lastModified: new Date(),
    })),
  ];
}
