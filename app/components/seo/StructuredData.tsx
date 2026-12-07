import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_PROFILES } from "../../lib/site";

/**
 * JSON-LD structured data (schema.org) describing the portfolio owner and the website.
 * Helps Google understand who the site is about and associate the profiles.
 */
export default function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: SITE_NAME,
        alternateName: "NyAndriaX",
        url: SITE_URL,
        image: `${SITE_URL}/profil.jpeg`,
        jobTitle: "Développeur Full Stack",
        description: SITE_DESCRIPTION,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Antananarivo",
          addressCountry: "MG",
        },
        knowsAbout: ["React", "Next.js", "TypeScript", "Python", "PHP", "React Native", "Flutter"],
        sameAs: SOCIAL_PROFILES,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "fr",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is static, trusted data, so injecting it is safe.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
