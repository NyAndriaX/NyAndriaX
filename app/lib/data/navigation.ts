/**
 * Navigation data.
 * Hrefs start with "/" so the same links work from the blog pages as well as from the home page.
 */

import { NavigationItem } from "../../types";

export const navigationData: NavigationItem[] = [
  { id: "about", label: "À propos", href: "/#about" },
  { id: "expertise", label: "Compétences", href: "/#expertise" },
  { id: "experience", label: "Expérience", href: "/#experience" },
  { id: "projects", label: "Projets", href: "/#projects" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact", href: "/#contact" },
];
