import Link from "next/link";
import { BlogCategory, BlogPostMeta } from "../../lib/blog";
import PostRow from "./PostRow";

interface RelatedPostsProps {
  posts: BlogPostMeta[];
  category?: BlogCategory;
}

/**
 * End-of-article internal links: related articles plus a link back to the category hub.
 */
export default function RelatedPosts({ posts, category }: RelatedPostsProps) {
  if (posts.length === 0 && !category) return null;

  return (
    <aside aria-labelledby="related-title" className="!mt-20">
      <p className="section-label">{"// à lire aussi"}</p>
      <h2 id="related-title" className="!mb-6 !mt-6 !font-display !text-4xl !leading-none !tracking-tight">
        Articles liés
      </h2>

      {posts.length > 0 ? (
        <ul className="!border-t !border-line-strong">
          {posts.map((post) => (
            <PostRow key={post.slug} post={post} />
          ))}
        </ul>
      ) : null}

      {category ? (
        <Link
          href={`/blog/categorie/${category.slug}`}
          className="!mt-6 !inline-block !font-mono !text-[13.5px] !text-accent hover:!underline"
        >
          Tous les articles {category.name} →
        </Link>
      ) : null}
    </aside>
  );
}
