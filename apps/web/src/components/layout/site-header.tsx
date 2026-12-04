"use client";

import { LiquidGlass } from "@takeaglass/react";
import { GitHubIcon } from "@/components/ui/icons";
import { Wordmark } from "@/components/ui/wordmark";
import { site } from "@/config/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrolled } from "@/hooks/use-scrolled";
import { MobileMenu } from "./mobile-menu";
import { NavLinks, type NavLink } from "./nav-links";

const links: readonly NavLink[] = [
  { id: "components", label: "Components" },
  { id: "playground", label: "Playground" },
  { id: "how", label: "How it works" },
  { id: "install", label: "Install" },
];
const sectionIds = links.map((l) => l.id);

const island = { radius: 999, blur: 3, tint: "rgba(16,16,18,0.42)" } as const;

/**
 * Three separate glass islands. At the top of the page they sit apart across
 * the width; once you scroll they drift together into one cluster. Only their
 * positions animate — never their size — so the glass is not re-rendered.
 */
export function SiteHeader() {
  const scrolled = useScrolled();
  const active = useActiveSection(sectionIds);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4">
      <div
        className={`relative mx-auto grid grid-cols-[1fr_auto] items-center gap-3 transition-[max-width] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] md:grid-cols-[1fr_auto_1fr] ${
          scrolled ? "max-w-[50rem]" : "max-w-6xl"
        }`}
      >
        <LiquidGlass
          as="a"
          href="#top"
          aria-label={`${site.name}, back to top`}
          bezel={16}
          refraction={20}
          glow
          className="pointer-events-auto flex h-12 items-center justify-self-start pr-5 pl-4"
          {...island}
        >
          <Wordmark />
        </LiquidGlass>

        <LiquidGlass
          as="nav"
          aria-label="Main"
          bezel={16}
          refraction={20}
          className="pointer-events-auto hidden h-12 items-center p-1.5 md:flex"
          {...island}
        >
          <NavLinks links={links} active={active} />
        </LiquidGlass>

        <div className="pointer-events-auto flex items-center gap-2 justify-self-end">
          <LiquidGlass
            as="a"
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository"
            bezel={14}
            refraction={16}
            glow
            className="lg-press grid size-12 place-items-center text-muted transition-colors hover:text-foreground"
            {...island}
          >
            <GitHubIcon size={18} />
          </LiquidGlass>
          <div className="md:hidden">
            <MobileMenu links={links} active={active} />
          </div>
        </div>
      </div>
    </header>
  );
}
