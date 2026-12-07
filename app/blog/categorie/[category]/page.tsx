import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "../../../components";
import Breadcrumb from "../../../components/blog/Breadcrumb";
import CategoryNav from "../../../components/blog/CategoryNav";
import PostRow from "../../../components/blog/PostRow";
import { getCategoriesWithPosts, getCategory, getPostsByCategory } from "../../../lib/blog";
import { SITE_URL } from "../../../lib/site";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

// Only categories that have at least one visible article exist: anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getCategoriesWithPosts().map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategory(categorySlug);
  if (!category) return {};

  const url = `/blog/categorie/${category.slug}`;
  const title = `${category.name} : articles et guides`;

  return {
    title: { absolute: title },
    description: category.description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description: category.description },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const category = getCategory(categorySlug);
  if (!category) notFound();

  const posts = getPostsByCategory(category.slug);
  if (posts.length === 0) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name} : articles et guides`,
    description: category.description,
    url: `${SITE_URL}/blog/categorie/${category.slug}`,
    inLanguage: "fr",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: category.name },
      ],
    },
  };

  return (
    <>
      <Header />
      <main className="!mx-auto !w-full !max-w-[1200px] !px-5 !pb-24 !pt-32 sm:!px-8 lg:!px-12 lg:!pt-40">
        <Breadcrumb
          items={[{ label: "Accueil", href: "/" }, { label: "Blog", href: "/blog" }, { label: category.name }]}
        />

        <p className="section-label !mt-12">{"// catégorie"}</p>
        <h1 className="!mt-7 !font-display !text-5xl !leading-none !tracking-tight sm:!text-6xl md:!text-[72px]">
          {category.name}
        </h1>
        <p className="!mt-6 !max-w-2xl !text-lg !leading-[1.7] !text-muted">{category.intro}</p>

        <div className="!mt-10">
          <CategoryNav activeSlug={category.slug} />
        </div>

        <ul className="!mt-10 !border-t !border-line-strong">
          {posts.map((post) => (
            <PostRow key={post.slug} post={post} />
          ))}
        </ul>

        <p className="!mt-14 !max-w-xl !text-[15.5px] !leading-[1.7] !text-muted">
          Un projet qui touche à ce sujet ? Découvre mes{" "}
          <Link href="/#projects" className="!text-accent !underline !underline-offset-4">
            projets réalisés
          </Link>{" "}
          ou{" "}
          <Link href="/#contact" className="!text-accent !underline !underline-offset-4">
            contacte-moi
          </Link>
          .
        </p>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </main>
      <Footer />
    </>
  );
}
