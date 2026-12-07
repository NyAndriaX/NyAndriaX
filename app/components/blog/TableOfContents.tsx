import { BlogHeading } from "../../lib/blog";

/** Below this number of sections a table of contents adds noise rather than help. */
const MIN_HEADINGS = 3;

interface TableOfContentsProps {
  headings: BlogHeading[];
}

/**
 * "In this article" box: anchor links to each section, also useful as sitelinks in Google results.
 */
export default function TableOfContents({ headings }: TableOfContentsProps) {
  if (headings.length < MIN_HEADINGS) return null;

  return (
    <nav aria-labelledby="toc-title" className="!border !border-line-strong !bg-panel !p-6">
      <p id="toc-title" className="!font-mono !text-[13px] !text-accent">
        {"// dans cet article"}
      </p>
      <ol className="!mt-4 !grid !gap-2.5 !text-[15px]">
        {headings.map((heading, index) => (
          <li key={heading.id} className="!flex !gap-3">
            <span aria-hidden="true" className="!shrink-0 !font-mono !text-subtle">
              {String(index + 1).padStart(2, "0")}
            </span>
            <a href={`#${heading.id}`} className="!text-muted hover:!text-accent">
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
