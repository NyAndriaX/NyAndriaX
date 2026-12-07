/**
 * Project descriptions (context, role, deliverables and stack).
 * Built from the professional missions listed in the experience data.
 */

import { ProjectItem } from "../../types";

export const projectsIntro =
  "Une sélection de réalisations menées pour des clients et des équipes : le contexte, mon rôle, ce que j'ai livré et les technologies utilisées.";

export const projectsData: ProjectItem[] = [
  {
    id: "gando-platform",
    name: "Plateforme de caution digitale",
    category: "Plateforme SaaS B2B · Gando",
    period: "Depuis août 2026",
    role: "Software Engineer",
    context:
      "Gando permet aux loueurs de véhicules, de séjours et de matériel de proposer une caution digitale : le locataire ne bloque pas son argent, le loueur reste protégé en cas d'incident.",
    achievements: [
      "Internationalisation FR/EN de toute l'interface, des documents PDF et des liens légaux, avec des formats de date, de montant et de fuseau horaire adaptés.",
      "Facturation : factures, avoirs et export comptable mensuel.",
      "Règles de scoring des comptes et contrôles de cohérence entre carte et banque.",
      "Alertes de santé du service, correctifs de production et tests automatisés.",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe", "Supabase", "Redis", "Playwright"],
    url: "https://gando.app",
  },
  {
    id: "agents-ia-internes",
    name: "Agents IA internes",
    category: "Automatisation · Outils internes",
    period: "Septembre – novembre 2026",
    role: "Software Engineer",
    context:
      "Des outils internes qui s'appuient sur l'IA pour accélérer le travail de l'équipe : pilotage des agents, contrôle qualité et production de contenu.",
    achievements: [
      "Bot qui permet de piloter les agents IA depuis Discord.",
      "Agent de QA automatisé qui contrôle l'application.",
      "Génération d'articles SEO avec Claude Code, derrière une API.",
      "Site marketing avec CMS.",
    ],
    stack: ["TypeScript", "Node.js", "Claude Code", "Discord"],
  },
  {
    id: "outillage-wordpress-ia",
    name: "Outillage WordPress assisté par IA",
    category: "Sécurité et automatisation · Tutodocteur",
    period: "Depuis juin 2026",
    role: "Software Engineer",
    context:
      "Des outils pour sécuriser des sites WordPress compromis puis les relancer : détection de backdoors, sauvegardes centralisées et production de contenu assistée par l'IA.",
    achievements: [
      "Scanner de backdoors WordPress et gestion des sauvegardes sur plusieurs hébergeurs.",
      "Pages et articles générés à partir de gabarits Divi, envoyés en brouillon par l'API REST de WordPress, puis relus par un humain.",
      "Publication automatisée d'articles de blog avec n8n.",
      "Scrapers Playwright et pipelines de données pour des bases de prospection.",
    ],
    stack: ["WordPress", "Divi", "Python", "Playwright", "n8n", "WP-CLI", "Wordfence"],
  },
  {
    id: "plateforme-prospection-ia",
    name: "Plateforme de prospection B2B assistée par IA",
    category: "Stage de fin d'études · Datalia",
    period: "Juin – octobre 2026",
    role: "Software Engineer (stage, mémoire de Master 2)",
    context:
      "Plateforme web qui trouve des entreprises à partir d'une cible décrite en langage naturel, les fait analyser par un modèle de langage, puis gère la qualification, les campagnes d'emails et le suivi commercial. Réalisée pour valider le mémoire de Master 2 ILSI de l'ENI Fianarantsoa.",
    achievements: [
      "Collecte sur Google Maps, analyse par IA configurable (avec comportement de repli) et qualification des prospects.",
      "Campagnes d'emails personnalisés, relances, tri des réponses et suivi du pipeline, dans le respect du RGPD.",
      "Méthode Scrum en neuf sprints, conception modélisée en UML.",
      "54 tests unitaires et d'intégration, neuf parcours de bout en bout, validation sur une mission réelle de prospection.",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "FastAPI", "Playwright", "Docker"],
  },
  {
    id: "autodashboard",
    name: "AutoDashboard",
    category: "Solution SaaS · Gestion après-vente automobile",
    period: "Août – septembre 2025",
    role: "Software Developer (full remote)",
    context:
      "AutoDashboard simplifie la gestion après-vente automobile : une plateforme tout-en-un qui remplace les tableurs Excel utilisés par les concessions.",
    achievements: [
      "Conception et implémentation de fonctionnalités pour optimiser les processus des concessions.",
      "Programmes adaptés à la gestion des stocks, des réparations et du service client.",
      "Tests, évaluation et optimisation du code pour une performance et une intégration fluides.",
      "Participation à la documentation technique et à la définition des spécifications.",
    ],
    stack: ["ReactJs", "React Native", "Flutter", "Django", "Figma"],
    url: "https://auto-dashboard.com/",
  },
  {
    id: "club-de-ceos",
    name: "Plateforme du Club de CEOs",
    category: "Plateforme communautaire · Club de leadership",
    period: "Juin – novembre 2023",
    role: "Software Developer, lead d'une équipe de développeurs",
    context:
      "Site web responsive pour un club de leadership : une plateforme dédiée aux membres pour favoriser les interactions, le networking et le développement personnel.",
    achievements: [
      "Direction d'une équipe de développeurs : coordination efficace et livraison dans les délais.",
      "Développement full stack avec React et Next.js, et base MySQL pour les profils membres, événements, ressources et contenus.",
      "Forums, calendriers d'événements et outils de collaboration pour renforcer l'engagement.",
      "Interface responsive (mobile, tablette, desktop) et SEO-friendly.",
    ],
    stack: ["ReactJs", "NextJS", "GCP", "MySQL"],
  },
  {
    id: "landing-evenement-tech",
    name: "Landing page d'un événement tech",
    category: "Site événementiel · Projet SaaS",
    period: "Mars 2022 – février 2023",
    role: "Web Developer chez WevComFactory",
    context:
      "Landing page responsive pour un événement technologique au sein d'un projet SaaS, conçue pour promouvoir l'événement et attirer un public ciblé.",
    achievements: [
      "Design UI/UX moderne conçu avec l'équipe, en React et Material UI.",
      "Sections dédiées aux inscriptions, à l'agenda, aux speakers et aux partenaires.",
      "Responsivité sur tous les appareils, chargement rapide et compatibilité cross-browser.",
      "Tests et itérations basés sur les retours pour maximiser les conversions.",
    ],
    stack: ["React", "Material UI"],
  },
];
