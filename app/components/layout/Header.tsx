"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { navigationData } from "../../lib/data";
import ThemeToggle from "../ui/ThemeToggle";

const HOME_SECTION_IDS = ["home", "about", "expertise", "experience", "projects", "blog", "contact"];

/**
 * Fixed header: hides while scrolling down, reappears on scroll up, highlights the
 * current section and collapses into a menu on small screens.
 */
export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isHidden, setIsHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;

      if (currentScrollY < 80) {
        setIsHidden(false);
      } else if (Math.abs(delta) > 6) {
        setIsHidden(delta > 0);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    HOME_SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const currentId = pathname.startsWith("/blog") ? "blog" : activeId;
  const closeMenu = () => setIsMenuOpen(false);
  const navItems = navigationData.filter((item) => item.id !== "contact");
  const contactItem = navigationData.find((item) => item.id === "contact");

  return (
    <header
      className={`!fixed !left-0 !right-0 !top-0 !z-50 !border-b !border-line !bg-[color:var(--header-bg)] !backdrop-blur-md !transition-transform !duration-500 ${
        isHidden && !isMenuOpen ? "!-translate-y-full" : "!translate-y-0"
      }`}
    >
      <div className="!mx-auto !flex !h-[68px] !w-full !max-w-[1200px] !items-center !justify-between !px-5 sm:!px-8 lg:!px-12">
        <Link href="/" onClick={closeMenu} aria-label="Accueil" className="!flex !items-center !gap-3">
          <span className="!flex !h-9 !w-9 !items-center !justify-center !rounded-lg !border !border-line-strong !font-mono !text-xs !font-medium !text-accent">
            ATH
          </span>
          <span className="!hidden !font-mono !text-[13px] !text-muted sm:!inline">~/tsilavina</span>
        </Link>

        <div className="!flex !items-center !gap-3 lg:!gap-6">
        <nav aria-label="Navigation principale" className="!hidden lg:!block">
          <ul className="!flex !items-center !gap-7 !font-mono !text-[13px]">
            {navItems.map((item, index) => {
              const isActive = currentId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`!transition-colors hover:!text-foreground ${isActive ? "!text-foreground" : "!text-muted"}`}
                  >
                    <span className={isActive ? "!text-accent" : "!text-subtle"}>{String(index + 1).padStart(2, "0")}</span>{" "}
                    {item.label}
                  </Link>
                </li>
              );
            })}
            {contactItem ? (
              <li>
                <Link href={contactItem.href} className="btn btn-accent-outline !h-9 !px-4 !text-[13px] !font-normal">
                  {contactItem.label}
                </Link>
              </li>
            ) : null}
          </ul>
        </nav>

        <ThemeToggle />

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="!flex !h-11 !w-11 !items-center !justify-center !rounded-lg !border !border-line-strong !text-foreground lg:!hidden"
        >
          {isMenuOpen ? <FiX className="!h-5 !w-5" aria-hidden="true" /> : <FiMenu className="!h-5 !w-5" aria-hidden="true" />}
        </button>
        </div>
      </div>

      {isMenuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Navigation mobile"
          className="!border-t !border-line !bg-background !px-5 !pb-6 !pt-2 sm:!px-8 lg:!hidden"
        >
          <ul className="!flex !flex-col">
            {navigationData.map((item, index) => {
              const isContact = item.id === "contact";
              return (
                <li key={item.id} className="!border-b !border-line">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={currentId === item.id ? "page" : undefined}
                    className={`!flex !items-baseline !gap-4 !py-4 !font-mono !text-base ${
                      isContact || currentId === item.id ? "!text-accent" : "!text-foreground"
                    }`}
                  >
                    <span className="!text-sm !text-subtle">{String(index + 1).padStart(2, "0")}</span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
