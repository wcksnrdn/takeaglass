"use client";

import { GlassButton, LiquidGlass } from "@takeaglass/react";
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
        tint="rgba(20, 20, 28, 0.28)"
        className="pointer-events-auto flex h-14 w-full max-w-3xl items-center gap-1 pl-5 pr-2"
      >
        <a href="#top" className="mr-auto flex items-center gap-2 text-[15px] font-semibold tracking-tight">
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
        <GlassButton
          size="sm"
          tint="rgba(255,255,255,0.1)"
          aria-label="GitHub repository"
          onClick={() => window.open(site.repo, "_blank", "noopener")}
          className="ml-1"
        >
          <GitHubIcon size={16} />
          <span className="hidden sm:inline">Star</span>
        </GlassButton>
      </LiquidGlass>
    </div>
  );
}
