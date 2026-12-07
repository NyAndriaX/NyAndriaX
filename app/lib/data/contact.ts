/**
 * Contact data: single source of truth for every contact link on the site.
 */

import { SocialLink } from "../../types";

export const contactEmail = "tsilavinaandriamahafaly01@gmail.com";
export const contactPhone = "+261 34 10 09 650";
export const contactLocation = "Bemasoandro Itaosy, 102 Antananarivo, Madagascar";
export const contactMapsUrl = "https://maps.app.goo.gl/qgNts2Te3m7s53oY6";
/** The CV as a web page of this site, no longer the one hosted on cvdesignr. */
export const cvUrl = "/cv";

/** The CV as a real PDF file, downloaded in one tap (also on phones). Regenerate it with `yarn cv:pdf`. */
export const cvPdfUrl = "/CV-Tsilavina-Andriamahafaly.pdf";

export const contactTitle = "Disponible pour des missions freelance ciblées";
export const contactDescription =
  "Vous avez un projet ambitieux et besoin d'un accompagnement technique ? Envoyez-moi un email ou contactez-moi en message instantané.";

export const socialLinksData: SocialLink[] = [
  { label: "Email", kind: "email", href: `mailto:${contactEmail}` },
  { label: "WhatsApp", kind: "whatsapp", href: "https://wa.me/261341009650?text=Bonjour" },
  { label: "Prendre rendez-vous", kind: "calendly", href: "https://calendly.com/tsilavinaandriamahafaly01/30min" },
  {
    label: "LinkedIn",
    kind: "linkedin",
    href: "https://www.linkedin.com/in/tsilavina-henintsoa-andriamahafaly-6949a4247/",
  },
  { label: "GitHub", kind: "github", href: "https://github.com/NyAndriaX" },
  { label: "Messenger", kind: "messenger", href: "https://m.me/tsilavina.andriamahafaly.5" },
];
