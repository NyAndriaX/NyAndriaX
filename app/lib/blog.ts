/**
 * Blog content loader.
 * Articles are Markdown files in /content/blog, categories are declared in /content/blog/categories.json.
 * See docs/BLOG.md for the front matter fields and the SEO rules checked by `yarn blog:check`.
 *
 * Drafts are visible in development only and are never published or listed in the sitemap.
 */

import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";
import categoriesData from "../../content/blog/categories.json";
import { parseFrontMatter, parseList, slugify } from "./blog-frontmatter.mjs";

const BLOG_DIRECTORY = path.join(process.cwd(), "content", "blog");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const WORDS_PER_MINUTE = 200;
const DEFAULT_RELATED_COUNT = 3;

export interface BlogCategory {
  slug: string;
  name: string;
  /** Short description, used as the meta description of the category page */
  description: string;
  /** Longer introduction displayed at the top of the category page */
  intro: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  /** ISO date of the last significant update, if any */
  updated?: string;
  tags: string[];
  /** Slug of the category, see categories.json */
  category: string;
  /** Main keyword the article is optimized for */
  keyword: string;
  /** Slugs of articles to link at the end of this one (before the automatic suggestions) */
  related: string[];
  draft: boolean;
  readingMinutes: number;
}

export interface BlogHeading {
  id: string;
  text: string;
}

export interface BlogPost extends BlogPostMeta {
  html: string;
  /** Level-2 headings, used for the table of contents */
  headings: BlogHeading[];
}

const includeDrafts = process.env.NODE_ENV !== "production";

function readPost(slug: string): { meta: BlogPostMeta; content: string } | null {
  if (!SLUG_PATTERN.test(slug)) return null;

  const filePath = path.join(BLOG_DIRECTORY, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const { data, content } = parseFrontMatter(fs.readFileSync(filePath, "utf8"));
  const wordCount = content.split(/\s+/).filter(Boolean).length;

  return {
    meta: {
      slug,
      title: data.title ?? slug,
      description: data.description ?? "",
      date: data.date ?? "1970-01-01",
      updated: data.updated || undefined,
      tags: parseList(data.tags),
      category: data.category ?? "",
      keyword: data.keyword ?? "",
      related: parseList(data.related),
      draft: data.draft === "true",
      readingMinutes: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
    },
    content,
  };
}

/** Renders Markdown to HTML, giving every heading an anchor id and collecting the level-2 headings. */
function renderMarkdown(markdown: string): { html: string; headings: BlogHeading[] } {
  const headings: BlogHeading[] = [];
  const usedIds = new Set<string>();

  const parser = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const baseId = slugify(text) || "section";
        let id = baseId;
        for (let suffix = 2; usedIds.has(id); suffix += 1) id = `${baseId}-${suffix}`;
        usedIds.add(id);

        if (depth === 2) headings.push({ id, text: text.replace(/[`*_]/g, "") });
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
    },
  });

  return { html: parser.parse(markdown, { async: false }), headings };
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIRECTORY)) return [];

  return fs
    .readdirSync(BLOG_DIRECTORY)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => readPost(fileName.replace(/\.md$/, ""))?.meta)
    .filter((meta): meta is BlogPostMeta => Boolean(meta) && (includeDrafts || !meta?.draft))
    .sort((first, second) => second.date.localeCompare(first.date));
}

export function getPostBySlug(slug: string): BlogPost | null {
  const post = readPost(slug);
  if (!post || (post.meta.draft && !includeDrafts)) return null;

  // Content comes from files committed by the site owner, so it is trusted.
  return { ...post.meta, ...renderMarkdown(post.content) };
}

export function getCategories(): BlogCategory[] {
  return categoriesData as BlogCategory[];
}

export function getCategory(slug: string): BlogCategory | undefined {
  return getCategories().find((category) => category.slug === slug);
}

/** Categories that contain at least one visible article, with their article count. */
export function getCategoriesWithPosts(): (BlogCategory & { count: number })[] {
  const posts = getAllPosts();

  return getCategories()
    .map((category) => ({ ...category, count: posts.filter((post) => post.category === category.slug).length }))
    .filter((category) => category.count > 0);
}

export function getPostsByCategory(categorySlug: string): BlogPostMeta[] {
  return getAllPosts().filter((post) => post.category === categorySlug);
}

/**
 * Internal linking: articles hand-picked in the `related` front matter come first,
 * then the others ranked by shared category (weight 3) and shared tags (weight 1 each).
 */
export function getRelatedPosts(post: BlogPostMeta, limit = DEFAULT_RELATED_COUNT): BlogPostMeta[] {
  const others = getAllPosts().filter((candidate) => candidate.slug !== post.slug);
  const manual = post.related
    .map((slug) => others.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is BlogPostMeta => Boolean(candidate));

  const ranked = others
    .filter((candidate) => !manual.includes(candidate))
    .map((candidate) => ({
      candidate,
      score:
        (candidate.category && candidate.category === post.category ? 3 : 0) +
        candidate.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((first, second) => second.score - first.score || second.candidate.date.localeCompare(first.candidate.date))
    .map(({ candidate }) => candidate);

  return [...manual, ...ranked].slice(0, limit);
}

export function formatPostDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
