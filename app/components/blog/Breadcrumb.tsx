import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  /** Omitted on the current page */
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

/**
 * Breadcrumb trail: helps visitors move up the blog hierarchy and gives crawlers an internal link path.
 */
export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Fil d'Ariane">
      <ol className="!flex !flex-wrap !items-center !gap-x-2.5 !gap-y-1 !font-mono !text-[13px] !text-subtle">
        {items.map((item, index) => (
          <li key={item.label} className="!flex !items-center !gap-2.5">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {item.href ? (
              <Link href={item.href} className="!text-muted hover:!text-accent">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="!text-foreground">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
