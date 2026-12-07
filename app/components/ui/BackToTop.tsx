"use client";

import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

/** Scroll distance (px) after which the button appears. */
const SHOW_AFTER_PX = 400;
const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Floating "back to top" button: fades in once the page is scrolled, shows the reading progress
 * as a ring around the arrow, and scrolls smoothly to the top (instantly if the visitor asked
 * the system to reduce motion).
 */
export default function BackToTop() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0;
      setProgress(Math.round(ratio * 100) / 100);
      setIsVisible(window.scrollY > SHOW_AFTER_PX);
    };

    // One update per animation frame, however many scroll events fire.
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    // The button hides once at the top: do not leave keyboard focus on a hidden element.
    event.currentTarget.blur();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Revenir en haut de la page"
      className={`back-to-top ${isVisible ? "back-to-top-visible" : ""}`}
    >
      <svg className="back-to-top-ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle className="back-to-top-track" cx="24" cy="24" r={RING_RADIUS} />
        <circle
          className="back-to-top-progress"
          cx="24"
          cy="24"
          r={RING_RADIUS}
          style={{ strokeDasharray: RING_CIRCUMFERENCE, strokeDashoffset: RING_CIRCUMFERENCE * (1 - progress) }}
        />
      </svg>
      <FiArrowUp className="back-to-top-arrow" aria-hidden="true" />
    </button>
  );
}
