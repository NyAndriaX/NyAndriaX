/**
 * Technical skills grouped by category
 */

import { SkillGroup } from "../../types";

export const skillGroupsData: SkillGroup[] = [
  {
    id: "frontend",
    title: "Développement Frontend",
    icon: "frontend",
    skills: ["React", "Vue.js", "Next.js", "Remix", "TypeScript", "JavaScript", "HTML/CSS", "Sass", "Redux"],
  },
  {
    id: "backend",
    title: "Développement Backend",
    icon: "backend",
    skills: ["Node.js", "NestJS", "Express", "Python", "PHP", "Laravel"],
  },
  {
    id: "mobile",
    title: "Développement Mobile",
    icon: "mobile",
    skills: ["React Native", "Flutter", "Android", "iOS"],
  },
  {
    id: "database",
    title: "Bases de données",
    icon: "database",
    skills: ["PostgreSQL", "Prisma", "Supabase", "MongoDB", "MySQL", "Oracle", "TypeORM", "Redis"],
  },
  {
    id: "cloud",
    title: "DevOps & Cloud",
    icon: "cloud",
    skills: ["Docker", "AWS", "GCP", "Git", "Apache", "Nginx", "Kafka"],
  },
  {
    id: "quality",
    title: "Tests & Qualité",
    icon: "quality",
    skills: ["Jest", "Vitest", "Cypress", "Playwright"],
  },
  {
    id: "wordpress",
    title: "WordPress & Sécurité",
    icon: "wordpress",
    skills: ["WordPress", "Divi", "API REST WordPress", "WP-CLI", "Wordfence", "Sécurité WordPress", "SEO"],
  },
  {
    id: "automation",
    title: "Automatisation & IA",
    icon: "automation",
    skills: ["n8n", "Scraping Playwright", "Claude Code", "OpenAI", "Agents IA", "Chatwoot"],
  },
  {
    id: "advanced",
    title: "Technologies Avancées",
    icon: "advanced",
    skills: ["Stripe", "Shopify", "Microservices", "Agile"],
  },
];
