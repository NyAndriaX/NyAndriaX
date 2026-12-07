import { CSSProperties, ReactNode } from "react";

interface SectionLayoutProps {
  id: string;
  /** Section number shown as "// 01" */
  index: string;
  /** Plain part of the heading */
  title: string;
  /** Italic part of the heading, rendered in a muted tone */
  titleAccent?: string;
  intro?: string;
  children: ReactNode;
  /** Use the slightly darker background to alternate sections */
  sunken?: boolean;
}

/**
 * Shared section wrapper: numbered label, serif heading and consistent spacing.
 */
export default function SectionLayout({
  id,
  index,
  title,
  titleAccent,
  intro,
  children,
  sunken = false,
}: SectionLayoutProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`!border-t !border-line !py-20 md:!py-28 ${sunken ? "!bg-sunken" : ""}`}
    >
      <div className="!mx-auto !w-full !max-w-[1200px] !px-5 sm:!px-8 lg:!px-12">
        <div data-reveal className="reveal" style={{ "--reveal-delay": "0ms" } as CSSProperties}>
          <p className="section-label">{`// ${index}`}</p>
          <h2
            id={`${id}-title`}
            className="!mb-10 !mt-7 !font-display !text-5xl !leading-none !tracking-tight sm:!text-6xl md:!mb-14 md:!text-[68px]"
          >
            {title}
            {titleAccent ? <em className="!text-muted"> {titleAccent}</em> : null}
          </h2>
          {intro ? <p className="!-mt-4 !mb-12 !max-w-2xl !text-lg !leading-relaxed !text-muted">{intro}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
