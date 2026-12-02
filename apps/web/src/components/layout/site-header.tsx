"use client";

import { LiquidGlass } from "@takeaglass/react";
import { GitHubIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { site } from "@/config/site";

const links = [
  { href: "#components", label: "Components" },
  { href: "#playground", label: "Playground" },
  { href: "#how", label: "How it works" },
  { href: "#install", label: "Install" },
];

export function SiteHeader() {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <LiquidGlass
        as="nav"
        aria-label="Main"
        radius={999}
        bezel={18}
        refraction={22}
        blur={3}
        tint="rgba(18, 18, 20, 0.35)"
        className="pointer-events-auto flex h-14 w-full max-w-3xl items-center gap-1 pl-5 pr-2"
      >
        <a href="#top" className="mr-auto flex items-center gap-2 text-[15px] font-medium tracking-tight">
          <Logo />
          {site.name}
        </a>
        <div className="hidden items-center sm:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href={site.repo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub repository"
          className="ml-1 flex h-9 items-center gap-2 rounded-full px-3 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground"
        >
          <GitHubIcon size={16} />
          <span className="hidden sm:inline">GitHub</span>
        </a>
      </LiquidGlass>
    </div>
  );
}
