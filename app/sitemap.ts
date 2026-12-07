import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";

/**
 * Sitemap served at /sitemap.xml, to be submitted in Google Search Console.
 * The portfolio is a single page, so it only lists the home URL.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
