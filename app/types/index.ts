/**
 * Type definitions for portfolio data and components
 */

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroContent {
  firstName: string;
  middleName: string;
  lastName: string;
  title: string;
  summary: string;
  availability: string;
  stackStrip: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  /** Work mode (e.g. "Full remote"), omitted when not specified */
  mode?: string;
  /** Marks the role as ongoing: highlights the timeline dot */
  isCurrent?: boolean;
  /** Short badge shown under the period (e.g. "HEAD → en cours") */
  statusLabel?: string;
  /** One-line context shown under the role */
  note?: string;
  highlights: string[];
  skills: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  period: string;
  role: string;
  context: string;
  achievements: string[];
  stack: string[];
  url?: string;
}

export type SkillGroupIcon =
  | "frontend"
  | "backend"
  | "mobile"
  | "database"
  | "cloud"
  | "quality"
  | "wordpress"
  | "automation"
  | "advanced";

export interface SkillGroup {
  id: string;
  title: string;
  icon: SkillGroupIcon;
  skills: string[];
}

export type SocialLinkKind =
  | "email"
  | "whatsapp"
  | "linkedin"
  | "github"
  | "calendly"
  | "messenger"
  | "cv"
  | "cv-online";

export interface SocialLink {
  label: string;
  href: string;
  kind: SocialLinkKind;
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  title: string;
  avatar: string;
  bgColor: string;
}
