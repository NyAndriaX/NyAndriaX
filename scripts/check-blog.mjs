#!/usr/bin/env node
// SEO and internal-linking check for the blog articles in /content/blog.
//
//   yarn blog:check
//
// Published articles (draft: false) must pass every "error" rule, otherwise the process exits with
// code 1, which also stops `yarn build` (see the "prebuild" script). Drafts are only reported,
// so you can see what is left to fix before publishing. "warning" rules never block anything.
// The rules are documented in docs/BLOG.md.

import fs from "node:fs";
import path from "node:path";
import { parseFrontMatter, parseList } from "../app/lib/blog-frontmatter.mjs";

const ROOT = process.cwd();
const BLOG_DIRECTORY = path.join(ROOT, "content", "blog");
const CATEGORIES_FILE = path.join(BLOG_DIRECTORY, "categories.json");
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ny-andria-x.vercel.app").replace(/\/$/, "");

const TITLE_MAX_LENGTH = 65;
const DESCRIPTION_MIN_LENGTH = 110;
const DESCRIPTION_MAX_LENGTH = 160;
const INTRO_WORD_COUNT = 100;
const MIN_WORDS = 800;
const MIN_H2_COUNT = 3;
const MIN_KEYWORD_OCCURRENCES = 3;
const MAX_KEYWORD_DENSITY = 0.025;
const MIN_INTERNAL_LINKS = 3;
const MIN_TAGS = 2;
const MAX_TAGS = 5;
const SLUG_STEM_LENGTH = 7;

/** Lowercase and remove accents, so "Intégration" matches "integration". */
const normalize = (text) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

/** Removes Markdown emphasis and inline code markers so a phrase is not split by "**" or backticks. */
const toPlainText = (markdown) => markdown.replace(/[*_`]/g, "");

const countOccurrences = (text, phrase) => (phrase ? text.split(phrase).length - 1 : 0);

function loadCategories() {
  if (!fs.existsSync(CATEGORIES_FILE)) return [];
  return JSON.parse(fs.readFileSync(CATEGORIES_FILE, "utf8"));
}

function loadArticles() {
  if (!fs.existsSync(BLOG_DIRECTORY)) return [];

  return fs
    .readdirSync(BLOG_DIRECTORY)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const { data, content } = parseFrontMatter(fs.readFileSync(path.join(BLOG_DIRECTORY, fileName), "utf8"));

      // Fenced code blocks are ignored for headings, links and word counts.
      const prose = content.replace(/```[\s\S]*?```/g, "");

      return {
        slug,
        title: data.title ?? "",
        description: data.description ?? "",
        date: data.date ?? "",
        category: data.category ?? "",
        keyword: data.keyword ?? "",
        tags: parseList(data.tags),
        draft: data.draft === "true",
        content,
        prose,
        links: [...prose.matchAll(/(?<!!)\[[^\]]*\]\(([^)\s]+)[^)]*\)/g)].map((match) => match[1]),
        h1Lines: prose.split(/\r?\n/).filter((line) => /^#\s/.test(line)),
        h2Titles: [...prose.matchAll(/^##\s+(.+)$/gm)].map((match) => toPlainText(match[1])),
        imagesWithoutAlt: [...prose.matchAll(/!\[\s*\]\(/g)].length,
      };
    });
}

/** Internal path of a link ("/blog/x", "/#contact"), or null when the link is external. */
function toInternalPath(href) {
  if (href.startsWith(SITE_URL)) return href.slice(SITE_URL.length) || "/";
  return href.startsWith("/") ? href : null;
}

function checkArticle(article, articles, categories) {
  const issues = [];
  const error = (message) => issues.push({ level: "error", message });
  const warning = (message) => issues.push({ level: "warning", message });

  // A published article may only link to published articles; a draft may link to drafts too.
  const linkableArticles = article.draft ? articles : articles.filter((other) => !other.draft);
  const otherArticles = linkableArticles.filter((other) => other.slug !== article.slug);

  const keyword = normalize(toPlainText(article.keyword)).trim();
  const title = normalize(toPlainText(article.title));
  const description = normalize(toPlainText(article.description));
  const plainBody = normalize(toPlainText(article.prose));
  const bodyLines = plainBody.split(/\r?\n/).filter((line) => line.trim() && !/^#{1,6}\s/.test(line));
  const intro = bodyLines.join(" ").split(/\s+/).slice(0, INTRO_WORD_COUNT).join(" ");
  const words = plainBody.split(/\s+/).filter(Boolean);

  // --- Front matter ---
  if (!article.title) error("`title` manquant.");
  if (!article.description) error("`description` manquante.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(article.date)) error("`date` manquante ou mal formée (attendu : AAAA-MM-JJ).");
  if (!article.keyword) error("`keyword` manquant : le mot-clé principal de l'article.");
  if (!article.category) {
    error("`category` manquante.");
  } else if (!categories.some((category) => category.slug === article.category)) {
    error(`Catégorie « ${article.category} » inconnue. Choix : ${categories.map((c) => c.slug).join(", ")}.`);
  }
  if (article.tags.length < MIN_TAGS || article.tags.length > MAX_TAGS) {
    warning(`Entre ${MIN_TAGS} et ${MAX_TAGS} tags recommandés (actuellement ${article.tags.length}).`);
  }

  // --- Keyword placement ---
  if (keyword) {
    if (!title.includes(keyword)) error(`Le mot-clé « ${article.keyword} » doit apparaître dans le titre.`);
    if (!description.includes(keyword)) error(`Le mot-clé « ${article.keyword} » doit apparaître dans la description.`);
    if (!intro.includes(keyword)) {
      error(`Le mot-clé « ${article.keyword} » doit apparaître dans l'introduction (les ${INTRO_WORD_COUNT} premiers mots).`);
    }
    if (!article.h2Titles.some((heading) => normalize(heading).includes(keyword))) {
      error(`Le mot-clé « ${article.keyword} » doit apparaître dans au moins un intertitre (##).`);
    }

    // Compare without punctuation on both sides: "Next.js" must match "nextjs" and "next-intl" must match "nextintl".
    const flatSlug = article.slug.replace(/-/g, "");
    const keywordStems = keyword
      .split(/\s+/)
      .map((word) => word.replace(/[^a-z0-9]/g, "").slice(0, SLUG_STEM_LENGTH))
      .filter((stem) => stem.length > 2);
    if (!keywordStems.every((stem) => flatSlug.includes(stem))) {
      warning(`L'adresse (${article.slug}) devrait reprendre les mots du mot-clé « ${article.keyword} ».`);
    }

    const occurrences = countOccurrences(plainBody, keyword);
    if (occurrences < MIN_KEYWORD_OCCURRENCES) {
      warning(`Le mot-clé n'apparaît que ${occurrences} fois dans le texte (au moins ${MIN_KEYWORD_OCCURRENCES}).`);
    }
    const density = words.length ? (occurrences * keyword.split(/\s+/).length) / words.length : 0;
    if (density > MAX_KEYWORD_DENSITY) {
      warning(`Mot-clé répété trop souvent (${(density * 100).toFixed(1)} % du texte) : risque de sur-optimisation.`);
    }
  }

  // --- Format ---
  if (article.title.length > TITLE_MAX_LENGTH) {
    warning(`Titre trop long (${article.title.length} caractères, ${TITLE_MAX_LENGTH} max) : Google le coupera.`);
  }
  if (article.description && (article.description.length < DESCRIPTION_MIN_LENGTH || article.description.length > DESCRIPTION_MAX_LENGTH)) {
    warning(
      `Description de ${article.description.length} caractères (idéal : ${DESCRIPTION_MIN_LENGTH} à ${DESCRIPTION_MAX_LENGTH}).`,
    );
  }
  if (article.h1Lines.length > 0) error("Pas de titre de niveau 1 (#) dans le texte : la page affiche déjà le titre en H1. Utilise ##.");
  if (article.h2Titles.length < MIN_H2_COUNT) warning(`Au moins ${MIN_H2_COUNT} intertitres (##) recommandés.`);
  if (words.length < MIN_WORDS) warning(`Texte court (${words.length} mots, ${MIN_WORDS} recommandés pour bien se positionner).`);
  if (article.imagesWithoutAlt > 0) error(`${article.imagesWithoutAlt} image(s) sans texte alternatif : ![description](…).`);

  // --- Internal linking ---
  const internalPaths = article.links.map(toInternalPath).filter(Boolean);
  if (internalPaths.length < MIN_INTERNAL_LINKS) {
    error(`Maillage interne insuffisant : ${internalPaths.length} lien(s) interne(s), au moins ${MIN_INTERNAL_LINKS} requis (articles, catégories, /#projects, /#contact…).`);
  }

  const blogLinks = internalPaths.filter((href) => href.startsWith("/blog/") && !href.startsWith("/blog/categorie/"));
  blogLinks.forEach((href) => {
    const targetSlug = href.replace("/blog/", "").split(/[#?]/)[0];
    if (!linkableArticles.some((other) => other.slug === targetSlug)) {
      error(`Lien cassé : ${href} ne correspond à aucun article${article.draft ? "" : " publié"}.`);
    }
  });

  internalPaths
    .filter((href) => href.startsWith("/blog/categorie/"))
    .forEach((href) => {
      const targetSlug = href.replace("/blog/categorie/", "").split(/[#?]/)[0];
      if (!categories.some((category) => category.slug === targetSlug)) error(`Lien cassé : catégorie « ${targetSlug} » inconnue.`);
    });

  if (otherArticles.length > 0 && !blogLinks.some((href) => href.split(/[#?]/)[0] !== `/blog/${article.slug}`)) {
    error("Cet article doit contenir au moins un lien vers un autre article du blog.");
  }

  const isLinkedFromElsewhere = otherArticles.some((other) =>
    other.links.map(toInternalPath).some((href) => href && href.split(/[#?]/)[0] === `/blog/${article.slug}`),
  );
  if (otherArticles.length > 0 && !isLinkedFromElsewhere) {
    warning("Article orphelin : aucun autre article ne pointe vers lui. Ajoute un lien depuis un article proche.");
  }

  return issues;
}

function main() {
  const categories = loadCategories();
  const articles = loadArticles();

  if (articles.length === 0) {
    console.log("Blog : aucun article à contrôler.");
    return;
  }

  let blockingErrors = 0;

  articles.forEach((article) => {
    const issues = checkArticle(article, articles, categories);
    const errors = issues.filter((issue) => issue.level === "error");
    const warnings = issues.filter((issue) => issue.level === "warning");
    const status = article.draft ? "brouillon" : "publié";
    const verdict = errors.length === 0 ? "OK" : article.draft ? "à corriger avant publication" : "BLOQUANT";

    console.log(`\n${article.slug} [${status}] : ${verdict}`);
    errors.forEach((issue) => console.log(`  ✗ ${issue.message}`));
    warnings.forEach((issue) => console.log(`  ! ${issue.message}`));
    if (issues.length === 0) console.log("  Toutes les règles SEO sont respectées.");

    if (!article.draft) blockingErrors += errors.length;
  });

  if (blockingErrors > 0) {
    console.error(`\nBlog : ${blockingErrors} erreur(s) sur des articles publiés. Corrige-les ou repasse l'article en draft: true.`);
    process.exit(1);
  }

  console.log("\nBlog : aucun blocage pour la publication.");
}

main();
