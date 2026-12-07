import type { MetadataRoute } from "next";
import { getAllPosts } from "./lib/blog";
import { SITE_URL } from "./lib/site";

/**
 * Sitemap served at /sitemap.xml, to be submitted in Google Search Console.
 * Lists the home page and, once published, the blog and each article (drafts are excluded).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const blogEntries: MetadataRoute.Sitemap =
    posts.length > 0
      ? [
          { url: `${SITE_URL}/blog`, lastModified: new Date(posts[0].date), changeFrequency: "weekly", priority: 0.8 },
          ...posts.map((post) => ({
            url: `${SITE_URL}/blog/${post.slug}`,
            lastModified: new Date(post.date),
            changeFrequency: "yearly" as const,
            priority: 0.6,
          })),
        ]
      : [];

  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...blogEntries,
  ];
}
