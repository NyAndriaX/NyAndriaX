import type { MetadataRoute } from "next";
import { getAllPosts, getCategoriesWithPosts } from "./lib/blog";
import { SITE_URL } from "./lib/site";

/**
 * Sitemap served at /sitemap.xml, to be submitted in Google Search Console.
 * Lists the home page and, once published, the blog, its categories and each article (drafts are excluded).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const blogEntries: MetadataRoute.Sitemap =
    posts.length > 0
      ? [
          { url: `${SITE_URL}/blog`, lastModified: new Date(posts[0].date), changeFrequency: "weekly", priority: 0.8 },
          ...getCategoriesWithPosts().map((category) => ({
            url: `${SITE_URL}/blog/categorie/${category.slug}`,
            lastModified: new Date(
              posts.find((post) => post.category === category.slug)?.updated ??
                posts.find((post) => post.category === category.slug)?.date ??
                posts[0].date,
            ),
            changeFrequency: "weekly" as const,
            priority: 0.7,
          })),
          ...posts.map((post) => ({
            url: `${SITE_URL}/blog/${post.slug}`,
            lastModified: new Date(post.updated ?? post.date),
            changeFrequency: "yearly" as const,
            priority: 0.6,
          })),
        ]
      : [];

  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/cv`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    ...blogEntries,
  ];
}
