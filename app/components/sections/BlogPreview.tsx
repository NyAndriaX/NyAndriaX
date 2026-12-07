import Link from "next/link";
import { getAllPosts } from "../../lib/blog";
import PostRow from "../blog/PostRow";
import SectionLayout from "../layout/SectionLayout";

const LATEST_POSTS_COUNT = 3;

/**
 * Home page teaser of the blog: latest articles, or a short notice while none is published.
 */
export default function BlogPreview() {
  const posts = getAllPosts().slice(0, LATEST_POSTS_COUNT);

  return (
    <SectionLayout id="blog" index="05" title="Le" titleAccent="blog">
      <div className="!border-t !border-line-strong">
        {posts.length > 0 ? (
          <ul>
            {posts.map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
          </ul>
        ) : (
          <p className="!border-b !border-line !py-7 !font-mono !text-[13.5px] !leading-[1.7] !text-subtle">
            {"// Les premiers articles arrivent bientôt."}
          </p>
        )}
      </div>

      {posts.length > 0 ? (
        <Link href="/blog" className="!mt-8 !inline-block !font-mono !text-[13.5px] !text-accent hover:!underline">
          Tous les articles →
        </Link>
      ) : null}
    </SectionLayout>
  );
}
