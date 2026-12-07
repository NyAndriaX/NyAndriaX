/**
 * Site-wide SEO configuration.
 * The public URL can be overridden with NEXT_PUBLIC_SITE_URL (e.g. when a custom domain is added).
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ny-andria-x.vercel.app").replace(/\/$/, "");

/**
 * Google Search Console ownership token (public by design, it is rendered in the page <head>).
 * Can be overridden with NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.
 */
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "nlAL7Sh4Etc3qMiornqu_cYlbJup_Wr-rd4pdx_ODHU";

export const SITE_NAME = "Tsilavina Henintsoa Andriamahafaly";

export const SITE_TITLE = "Tsilavina Henintsoa Andriamahafaly – Développeur Full Stack & Mobile";

export const SITE_DESCRIPTION =
  "Portfolio de Tsilavina Henintsoa Andriamahafaly, développeur full stack basé à Antananarivo (Madagascar) : React, Next.js, Python, PHP, React Native et Flutter. Projets, expériences et contact.";

export const SITE_KEYWORDS = [
  "Tsilavina Andriamahafaly",
  "Tsilavina Henintsoa Andriamahafaly",
  "NyAndriaX",
  "développeur full stack",
  "développeur Madagascar",
  "développeur Antananarivo",
  "développeur React Next.js",
  "développeur mobile React Native Flutter",
  "développeur freelance",
  "portfolio développeur",
];

export const SOCIAL_PROFILES = [
  "https://github.com/NyAndriaX",
  "https://www.linkedin.com/in/tsilavina-henintsoa-andriamahafaly-6949a4247/",
];
