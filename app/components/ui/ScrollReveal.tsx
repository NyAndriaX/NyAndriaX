"use client";

import { useEffect } from "react";

/**
 * Reveals elements marked with `data-reveal` as they enter the viewport.
 * Only elements below the fold are hidden, so content stays visible without JavaScript
 * and for crawlers, and nothing flashes on first paint.
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("reveal-hidden");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );

    targets.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.classList.add("reveal-hidden");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
