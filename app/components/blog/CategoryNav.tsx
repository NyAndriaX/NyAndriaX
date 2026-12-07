import Link from "next/link";
import { getCategoriesWithPosts } from "../../lib/blog";

interface CategoryNavProps {
  /** Slug of the category currently displayed, if any */
  activeSlug?: string;
}

/**
 * Links to every category that has articles: each category page becomes reachable from the whole blog.
 */
export default function CategoryNav({ activeSlug }: CategoryNavProps) {
  const categories = getCategoriesWithPosts();
  if (categories.length === 0) return null;

  return (
    <nav aria-label="Catégories du blog">
      <ul className="!flex !flex-wrap !gap-2">
        <li>
          <Link href="/blog" className={`tag ${activeSlug ? "tag-quiet" : "!border-accent !text-accent"}`}>
            Tous
          </Link>
        </li>
        {categories.map((category) => {
          const isActive = category.slug === activeSlug;
          return (
            <li key={category.slug}>
              <Link
                href={`/blog/categorie/${category.slug}`}
                aria-current={isActive ? "page" : undefined}
                className={`tag hover:!border-accent ${isActive ? "!border-accent !text-accent" : "tag-quiet"}`}
              >
                {category.name} <span className="!ml-2 !text-subtle">{category.count}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
