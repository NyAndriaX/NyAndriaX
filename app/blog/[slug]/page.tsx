import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "../../components";
import Breadcrumb from "../../components/blog/Breadcrumb";
import RelatedPosts from "../../components/blog/RelatedPosts";
import TableOfContents from "../../components/blog/TableOfContents";
import { formatPostDate, getAllPosts, getCategory, getPostBySlug, getRelatedPosts } from "../../lib/blog";
import { SITE_NAME, SITE_URL } from "../../lib/site";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

// Only articles that exist at build time are served: anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const url = `/blog/${post.slug}`;

  return {
    // Absolute: no site-name suffix, so the keyword stays first and the title fits in search results.
    title: { absolute: post.title },
    description: post.description,
    alternates: { canonical: url },
    keywords: [post.keyword, ...post.tags].filter(Boolean),
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [SITE_NAME],
      section: getCategory(post.category)?.name,
      tags: post.tags,
    },
    robots: post.draft ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const category = getCategory(post.category);
  const relatedPosts = getRelatedPosts(post);
  const articleUrl = `${SITE_URL}/blog/${post.slug}`;

  const breadcrumbItems = [
    { label: "Accueil", href: "/" },
    { label: "Blog", href: "/blog" },
    ...(category ? [{ label: category.name, href: `/blog/categorie/${category.slug}` }] : []),
    { label: post.title },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        inLanguage: "fr",
        image: [`${SITE_URL}/profil.jpeg`],
        mainEntityOfPage: articleUrl,
        articleSection: category?.name,
        keywords: [post.keyword, ...post.tags].filter(Boolean).join(", "),
        author: { "@id": `${SITE_URL}/#person` },
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          ...(item.href ? { item: `${SITE_URL}${item.href === "/" ? "" : item.href}` } : {}),
        })),
      },
    ],
  };

  return (
    <>
      <Header />
      <main>
        <article className="!mx-auto !w-full !max-w-[760px] !px-5 !pb-24 !pt-32 sm:!px-8 lg:!pt-40">
          <Breadcrumb items={breadcrumbItems} />

          <p className="!mt-11 !flex !flex-wrap !gap-x-5 !gap-y-2 !font-mono !text-[13px] !text-subtle">
            {category ? (
              <Link href={`/blog/categorie/${category.slug}`} className="!text-accent hover:!underline">
                {category.name}
              </Link>
            ) : null}
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span>{post.readingMinutes} min de lecture</span>
            {post.draft ? <span className="!text-accent">brouillon · visible en local uniquement</span> : null}
          </p>

          <h1 className="!mt-5 !font-display !text-5xl !leading-[1.02] !tracking-tight sm:!text-6xl md:!text-[68px]">
            {post.title}
          </h1>
          {post.description ? (
            <p className="!mt-6 !text-xl !leading-[1.65] !text-muted">{post.description}</p>
          ) : null}

          {post.tags.length > 0 ? (
            <ul className="!mt-7 !flex !flex-wrap !gap-2">
              {post.tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="!mt-10">
            <TableOfContents headings={post.headings} />
          </div>

          <hr className="!my-12 !border-0 !border-t !border-line-strong" />

          {/* Markdown comes from files committed in this repository, so it is trusted content. */}
          <div className="prose-article" dangerouslySetInnerHTML={{ __html: post.html }} />

          <div className="!mt-20 !flex !flex-wrap !items-center !justify-between !gap-4 !border-t !border-line-strong !pt-7">
            <span className="!text-[15px] !text-muted">Écrit par {SITE_NAME}</span>
            <Link href="/#contact" className="!font-mono !text-[13.5px] !text-accent hover:!underline">
              Un projet en tête ? Me contacter →
            </Link>
          </div>

          <RelatedPosts posts={relatedPosts} category={category} />
        </article>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </main>
      <Footer />
    </>
  );
}
