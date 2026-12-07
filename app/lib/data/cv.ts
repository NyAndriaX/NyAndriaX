/**
 * Content of the /cv page (printable CV, A4, two pages).
 * Kept separate from the portfolio data: the wording is shorter and follows the CV layout.
 */

export type CvInfoKind = "email" | "address" | "age" | "website" | "nationality" | "phone" | "status";

export interface CvInfoLine {
  kind: CvInfoKind;
  text: string;
  href?: string;
}

export interface CvEducationDetail {
  /** Bold lead of the bullet */
  strong: string;
  /** Text after the bold lead, including its own leading space or punctuation */
  text?: string;
  link?: { href: string; label: string };
}

export interface CvEducation {
  label: string;
  school: string;
  city: string;
  /** Text before the start date, trailing space included ("De ", "D'") */
  datePrefix: string;
  start: string;
  end: string;
  details: CvEducationDetail[];
}

export interface CvExperience {
  label: string;
  company: string;
  place: string;
  /** Text before the start date, trailing space included ("De ", "D'", "Depuis ") */
  datePrefix: string;
  start: string;
  end?: string;
  bullets: string[];
  technos: string;
}

export interface CvSkill {
  label: string;
  details: string;
  /** Fill of the level bar, in percent */
  level: number;
}

export interface CvLanguage {
  label: string;
  /** Fill of the level bar, in percent */
  level: number;
}

export interface CvSocial {
  network: "facebook" | "github" | "linkedin";
  handle: string;
  href: string;
}

export const cvProfile = {
  firstName: "Tsilavina Henintsoa",
  lastName: "ANDRIAMAHAFALY",
  job: "Software engineer",
  bio: "Ingénieur en génie logiciel passionné par la tech, mon parcours témoigne de ma capacité à m'adapter avec agilité à chaque défi, garantissant ainsi des performances remarquables dans le domaine du développement logiciel. Mon engagement envers l'innovation et ma persévérance sont des atouts que je suis prêt à mettre au service de vos projets, visant toujours l'excellence technique",
};

export const cvInfoLines: CvInfoLine[] = [
  { kind: "email", text: "tsilavinaandriamahafaly01@gmail.com", href: "mailto:tsilavinaandriamahafaly01@gmail.com" },
  { kind: "address", text: "Bemasoandro Itaosy, Antananarivo, 102, Madagascar" },
  { kind: "age", text: "25 ans" },
  { kind: "website", text: "https://ny-andria-x.vercel.app/", href: "https://ny-andria-x.vercel.app/" },
  { kind: "nationality", text: "Malgache" },
  { kind: "phone", text: "0341009650" },
  { kind: "status", text: "Célibataire" },
];

export const cvEducation: CvEducation[] = [
  {
    label: "Master en Génie Logiciel et Bases de Données",
    school: "École Nationale d'Informatique (ENI)",
    city: "Fianarantsoa",
    datePrefix: "De ",
    start: "nov. 2024",
    end: "déc. 2026",
    details: [
      {
        strong: "Mémoire de Master 2",
        text: " : conception et réalisation d'une plateforme de prospection B2B assistée par l'intelligence artificielle (« CRM Lead »), réalisée en stage chez Datalia, présenté le 2 décembre 2026",
      },
      { strong: "Architecture logicielle avancée et design patterns" },
      { strong: "Systèmes distribués et cloud computing" },
      { strong: "Sécurité des applications et des bases de données" },
      { strong: "Technologies Big Data, bases de données NoSQL" },
      { strong: "Intelligence artificielle appliquée au génie logiciel" },
      { strong: "Gestion de projets complexes, leadership technique et management d'équipes" },
      { strong: "Approfondissement des méthodologies DevOps et automatisation à grande échelle" },
    ],
  },
  {
    label: "Licence en Génie Logiciel et Bases de Données",
    school: "École Nationale d'Informatique (ENI)",
    city: "Fianarantsoa",
    datePrefix: "D'",
    start: "oct. 2021",
    end: "août 2024",
    details: [
      { strong: "Réalisation d'applications web et mobiles" },
      { strong: "Programmation" },
      {
        strong: "Gestion de bases de données",
        text: " (conception, requêtes, modélisation, triggers, transactions, sauvegarde)",
      },
      { strong: "Programmation orientée objet" },
      { strong: "Algorithmes avancés" },
      { strong: "Versioning, refactoring, intégration continue, automatisation des tests" },
      { strong: "Méthodes Agile, notions DevOps, approche traditionnelle" },
      { strong: "Profil GitHub :", link: { href: "https://github.com/NyAndriaX", label: "https://github.com/NyAndriaX" } },
      { strong: "Portfolio :", link: { href: "https://ny-andria-x.vercel.app/", label: "https://ny-andria-x.vercel.app/" } },
    ],
  },
  {
    label: "Série C",
    school: "Lycée Moderne Ampefiloha (LMA)",
    city: "Antananarivo",
    datePrefix: "D'",
    start: "août 2020",
    end: "sept. 2021",
    details: [{ strong: "Baccalauréat scientifique avec mention" }],
  },
];

/** Most recent first. The first FIRST_PAGE_EXPERIENCES go on page 1, the others on page 2. */
export const cvExperiences: CvExperience[] = [
  {
    label: "Développeur full-stack",
    company: "Gando",
    place: "Paris, à distance",
    datePrefix: "Depuis ",
    start: "août 2026",
    bullets: [
      "Plateforme SaaS de caution numérique pour la location (gando.app) : plus de 600 commits et 230 pull requests dans une équipe d'une dizaine de contributeurs",
      "Internationalisation français/anglais, tests de bout en bout, facturation et paiements Stripe",
      "Agents IA (génération d'articles SEO, bot Discord, agent de test automatisé) et déploiement du site vitrine sous Docker",
    ],
    technos: "Next.js, React, TypeScript, Prisma, PostgreSQL, Stripe, Playwright, Docker, GitHub Actions",
  },
  {
    label: "Développeur full-stack indépendant",
    company: "Tutodocteur",
    place: "France, à distance",
    datePrefix: "Depuis ",
    start: "juin 2026",
    bullets: [
      "Scanner de sécurité d'un parc de sites WordPress : détection de portes dérobées, sauvegardes, alertes",
      "Collecte et enrichissement de données publiques pour la prospection ; formations en ligne au format SCORM",
      "Outil de génération de contenu WordPress assisté par l'IA",
    ],
    technos: "Python, Playwright, WordPress, WP-CLI, GitLab CI, API Slack, API Google Sheets",
  },
  {
    label: "Software Developer",
    company: "Giraffes studio",
    place: "Freelance",
    datePrefix: "Depuis ",
    start: "oct. 2023",
    bullets: [
      "Plateforme SaaS de génération et de publication automatisée d'articles de blog SEO sur WordPress : abonnements et facturation Stripe, planification et publication automatiques, tableau de bord d'administration",
      "Internationalisation et services de génération de contenu par l'IA ; maintenance aujourd'hui",
      "Recherche, conception, test et évaluation de programmes ; correction d'erreurs et amélioration des performances",
    ],
    technos:
      "ReactJS, NextJs, Python (FastAPI), Shopify, OpenAI, NodeJs, Javascript, Typescript, MongoDB, Stripe, Bubble.io, webflow, zapier, react-native, flutter",
  },
  {
    label: "Stagiaire développeur (stage de fin d'études)",
    company: "Datalia",
    place: "Paris",
    datePrefix: "De ",
    start: "juin 2026",
    end: "oct. 2026",
    bullets: [
      "Stage réalisé pour valider le mémoire de Master 2 en Génie Logiciel et Bases de Données",
      "CRM Lead : plateforme de prospection B2B assistée par l'IA (recherche d'entreprises sur Google Maps, analyse par un modèle de langage, campagnes d'emails, suivi du pipeline, RGPD)",
      "Méthode Scrum en neuf sprints, UML ; 54 tests et neuf parcours de bout en bout",
      "Validation sur une mission réelle à Lyon : douze établissements analysés, quatre agences indépendantes retenues, huit franchises écartées",
    ],
    technos: "Next.js, TypeScript, Prisma, MySQL, FastAPI, Playwright, Docker",
  },
  {
    label: "Développeur logiciel",
    company: "AutoDashboard",
    place: "Full remote",
    datePrefix: "D'",
    start: "août 2025",
    end: "sept. 2025",
    bullets: [
      "Développement logiciel pour la solution SaaS AutoDashboard, spécialisée dans la simplification de la gestion après-vente automobile",
      "Fonctionnalités remplaçant les tableurs Excel des concessions par une plateforme tout-en-un (stocks, réparations, service client)",
    ],
    technos: "ReactJs, React Native, Flutter, Django, Figma",
  },
  {
    label: "Développeur logiciel",
    company: "Club de ceos",
    place: "Remote",
    datePrefix: "De ",
    start: "juin 2023",
    end: "nov. 2023",
    bullets: [
      "Site web responsive pour un club de leadership : forums, calendriers d'événements et outils de collaboration, avec React, Next.js et MySQL",
      "Leadership d'une équipe de développeurs, coordination efficace et livraison dans les délais",
    ],
    technos: "ReactJs, NextJS, GCP, Mysql",
  },
  {
    label: "Développeur web",
    company: "WevComFactory",
    place: "Remote",
    datePrefix: "De ",
    start: "mars 2022",
    end: "fév. 2023",
    bullets: [
      "Landing page responsive d'un événement technologique (inscriptions, agenda, speakers, partenaires), conçue avec l'équipe en React et Material UI",
    ],
    technos: "React, Material UI",
  },
];

export const FIRST_PAGE_EXPERIENCES = 2;

export const cvLanguages: CvLanguage[] = [
  { label: "Français", level: 92 },
  { label: "Anglais", level: 50 },
];

export const cvSocials: CvSocial[] = [
  {
    network: "facebook",
    handle: "@Andriamahafaly Tsilavina Henintsoa",
    href: "https://www.facebook.com/Andriamahafaly%20Tsilavina%20Henintsoa",
  },
  { network: "github", handle: "@NyAndriaX", href: "https://github.com/NyAndriaX" },
  {
    network: "linkedin",
    handle: "@Andriamahafaly Tsilavina Henintsoa",
    href: "https://www.linkedin.com/in/tsilavina-henintsoa-andriamahafaly-6949a4247/",
  },
];

export const cvInterests = ["Jeu vidéo", "Musique", "Sports"];

export const cvSkills: CvSkill[] = [
  { label: "Développement mobile", details: "Flutter, React Native", level: 100 },
  { label: "Développement web front-end", details: "HTML/CSS, ReactJs, Next, Remix, Sass, Redux, VueJs", level: 100 },
  { label: "Développement web back-end", details: "Node, Express, NestJS, FastAPI, Laravel", level: 100 },
  { label: "Base de données", details: "SQL, PostgreSQL, MySQL, MongoDB, TypeORM, Prisma", level: 100 },
  { label: "Langage de programmation", details: "Python, JavaScript, TypeScript, PHP", level: 100 },
  { label: "Serveur / Cloud", details: "Apache, Nginx, AWS, GCP, Docker, Git, GitHub Actions, GitLab CI", level: 100 },
  { label: "Test", details: "Jest, Vitest, Cypress, Playwright", level: 100 },
  { label: "Autres", details: "Shopify, WordPress, Claude Code", level: 100 },
];
