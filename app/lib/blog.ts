/**
 * Blog content loader.
 * Articles are Markdown files in /content/blog with a small front matter header:
 *
 * ---
 * title: Article title
 * description: One sentence used for the list and for Google
 * date: 2026-01-31
 * tags: [React, Next.js]
 * draft: true
 * ---
 *
 * Drafts are visible in development only and are never published or listed in the sitemap.
 */

import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const BLOG_DIRECTORY = path.join(process.cwd(), "content", "blog");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const FRONT_MATTER_PATTERN = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;
const WORDS_PER_MINUTE = 200;

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
}

export interface BlogPost extends BlogPostMeta {
  html: string;
}

const includeDrafts = process.env.NODE_ENV !== "production";

function stripQuotes(value: string): string {
  return value.replace(/^["']|["']$/g, "");
}

function parseTags(value: string): string[] {
  return value
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((tag) => stripQuotes(tag.trim()))
    .filter(Boolean);
}

function parseFrontMatter(source: string): { data: Record<string, string>; content: string } {
  const match = FRONT_MATTER_PATTERN.exec(source);
  if (!match) return { data: {}, content: source };

  const data: Record<string, string> = {};
  match[1].split(/\r?\n/).forEach((line) => {
    const separatorIndex = line.indexOf(":");
    if (separatorIndex === -1) return;
    data[line.slice(0, separatorIndex).trim()] = stripQuotes(line.slice(separatorIndex + 1).trim());
  });

  return { data, content: match[2] };
}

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
      tags: parseTags(data.tags ?? ""),
      draft: data.draft === "true",
      readingMinutes: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
    },
    content,
  };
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
  const html = marked.parse(post.content, { async: false });
  return { ...post.meta, html };
}

export function formatPostDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
