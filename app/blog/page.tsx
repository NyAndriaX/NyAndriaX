import type { Metadata } from "next";
import { Footer, Header, ScrollReveal } from "../components";
import Breadcrumb from "../components/blog/Breadcrumb";
import CategoryNav from "../components/blog/CategoryNav";
import PostRow from "../components/blog/PostRow";
import { getAllPosts } from "../lib/blog";

const BLOG_DESCRIPTION =
  "Notes techniques et retours d'expérience de Tsilavina Henintsoa Andriamahafaly sur Next.js, WordPress, l'automatisation et le développement web et mobile.";

export function generateMetadata(): Metadata {
  const hasPosts = getAllPosts().length > 0;

  return {
    title: "Blog",
    description: BLOG_DESCRIPTION,
    alternates: { canonical: "/blog" },
    openGraph: { title: "Blog", description: BLOG_DESCRIPTION, url: "/blog", type: "website" },
    // An empty blog is a thin page: keep it out of search results until the first article is published.
    robots: hasPosts ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <Header />
      <main className="!mx-auto !w-full !max-w-[1200px] !px-5 !pb-24 !pt-32 sm:!px-8 lg:!px-12 lg:!pt-40">
        <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Blog" }]} />

        <p className="section-label !mt-12">{"// blog"}</p>
        <h1 className="!mt-7 !font-display !text-6xl !leading-none !tracking-tight md:!text-[84px]">
          Le <em className="!text-muted">blog</em>
        </h1>
        <p className="!mt-6 !max-w-xl !text-lg !leading-[1.7] !text-muted">{BLOG_DESCRIPTION}</p>

        <div className="!mt-10">
          <CategoryNav />
        </div>

        <div className="!mt-10 !border-t !border-line-strong">
          {posts.length > 0 ? (
            <ul>
              {posts.map((post) => (
                <PostRow key={post.slug} post={post} />
              ))}
            </ul>
          ) : (
            <p className="!border-b !border-line !py-7 !font-mono !text-[13.5px] !text-subtle">
              {"// Les premiers articles arrivent bientôt."}
            </p>
          )}
        </div>
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
