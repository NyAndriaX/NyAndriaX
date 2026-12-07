// Shared by the blog loader (app/lib/blog.ts) and the SEO check script (scripts/check-blog.mjs),
// so both read the Markdown front matter exactly the same way.

const FRONT_MATTER_PATTERN = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

/**
 * @param {string} value
 * @returns {string}
 */
export function stripQuotes(value) {
  return value.replace(/^["']|["']$/g, "");
}

/**
 * Parses "[a, b, c]" or "a, b, c" into a list of trimmed strings.
 * @param {string | undefined} value
 * @returns {string[]}
 */
export function parseList(value) {
  return (value ?? "")
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((item) => stripQuotes(item.trim()))
    .filter(Boolean);
}

/**
 * Splits a Markdown file into its front matter (simple "key: value" lines) and its body.
 * @param {string} source
 * @returns {{ data: Record<string, string>, content: string }}
 */
export function parseFrontMatter(source) {
  const match = FRONT_MATTER_PATTERN.exec(source);
  if (!match) return { data: {}, content: source };

  /** @type {Record<string, string>} */
  const data = {};
  match[1].split(/\r?\n/).forEach((line) => {
    const separatorIndex = line.indexOf(":");
    if (separatorIndex === -1) return;
    data[line.slice(0, separatorIndex).trim()] = stripQuotes(line.slice(separatorIndex + 1).trim());
  });

  return { data, content: match[2] };
}

/**
 * Lowercase, accent-free, hyphen-separated version of a text (used for URLs and anchors).
 * @param {string} value
 * @returns {string}
 */
export function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
