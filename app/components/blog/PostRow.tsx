import Link from "next/link";
import { BlogPostMeta, formatPostDate, getCategory } from "../../lib/blog";

interface PostRowProps {
  post: BlogPostMeta;
}

/**
 * One blog entry shown as a changelog-style row: date, category, title, description and tags.
 */
export default function PostRow({ post }: PostRowProps) {
  const category = getCategory(post.category);

  return (
    <li className="!border-b !border-line">
      <Link
        href={`/blog/${post.slug}`}
        className="row-link !flex !flex-wrap !items-baseline !gap-x-10 !gap-y-3 !py-7"
      >
        <span className="!flex-[0_0_160px] !font-mono !text-[13px] !text-subtle">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <br />
          {post.readingMinutes} min de lecture
        </span>
        <span className="!min-w-0 !flex-[1_1_380px]">
          {category ? <span className="!mb-2 !block !font-mono !text-[12.5px] !text-accent">{category.name}</span> : null}
          <span className="row-title !block !font-display !text-[32px] !leading-[1.15] !tracking-tight !transition-colors">
            {post.title}
          </span>
          {post.description ? (
            <span className="!mt-2 !block !text-[15.5px] !leading-[1.65] !text-muted">{post.description}</span>
          ) : null}
          {post.tags.length > 0 ? (
            <span className="!mt-4 !flex !flex-wrap !gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="tag tag-quiet">
                  {tag}
                </span>
              ))}
            </span>
          ) : null}
        </span>
        <span className="row-arrow !font-mono !text-lg !text-subtle" aria-hidden="true">
          ↗
        </span>
        {post.draft ? <span className="!font-mono !text-xs !text-accent">brouillon · visible en local uniquement</span> : null}
      </Link>
    </li>
  );
}
