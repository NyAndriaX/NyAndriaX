import {
  contactDescription,
  contactEmail,
  contactPhone,
  contactTitle,
  cvPdfUrl,
  cvUrl,
  socialLinksData,
} from "../../lib/data";
import { SocialLinkKind } from "../../types";

/** Short detail shown on the right of each contact row. */
const ROW_DETAILS: Partial<Record<SocialLinkKind, string>> = {
  whatsapp: contactPhone,
  calendly: "Calendly · 30 min",
  github: "NyAndriaX",
};

/** Pages of this site open in the same tab; external links open in a new one. */
const isInternalPath = (href: string) => href.startsWith("/");

/**
 * Contact section: headline, large email link and one row per channel.
 */
export default function Contact() {
  const channelLinks = socialLinksData.filter((link) => link.kind !== "email");
  const rows = [
    ...channelLinks,
    { label: "Télécharger CV (PDF)", href: cvPdfUrl, kind: "cv" as SocialLinkKind },
    { label: "Voir le CV en ligne", href: cvUrl, kind: "cv-online" as SocialLinkKind },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="!border-t !border-line !bg-sunken !py-20 md:!py-28">
      <div className="!mx-auto !w-full !max-w-[1200px] !px-5 sm:!px-8 lg:!px-12">
        <div data-reveal className="reveal">
          <p className="section-label">{"// 06"}</p>
          <h2
            id="contact-title"
            className="!mt-7 !max-w-[900px] !font-display !text-5xl !leading-none !tracking-tight sm:!text-6xl md:!text-[84px]"
          >
            {contactTitle.replace(" freelance ciblées", "")} <em className="!text-accent">freelance ciblées</em>
          </h2>
          <p className="!mt-7 !max-w-[620px] !text-lg !leading-[1.7] !text-muted">{contactDescription}</p>

          <a
            href={`mailto:${contactEmail}`}
            className="!mt-11 !inline-block !break-all !border-b-2 !border-accent !pb-1.5 !font-mono !text-base !text-foreground transition-colors hover:!text-accent sm:!text-2xl md:!text-[28px]"
          >
            {contactEmail}
          </a>
        </div>

        <ul data-reveal className="reveal !mt-14 !max-w-[720px] !border-t !border-line-strong">
          {rows.map((row) => (
            <li key={row.label} className="!border-b !border-line">
              <a
                href={row.href}
                target={isInternalPath(row.href) ? undefined : "_blank"}
                rel={isInternalPath(row.href) ? undefined : "noopener noreferrer"}
                download={row.kind === "cv" ? "" : undefined}
                className="row-link !flex !items-center !justify-between !gap-4 !py-5 !text-[17px]"
              >
                <span className="row-title !transition-colors">{row.label}</span>
                <span className="!flex !items-center !gap-2 !font-mono !text-sm !text-muted">
                  {ROW_DETAILS[row.kind]}
                  <span className="row-arrow" aria-hidden="true">
                    {row.kind === "cv" ? "↓" : isInternalPath(row.href) ? "→" : "↗"}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
