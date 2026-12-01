"use client";

import { GlassButton, LiquidGlass } from "@/components/liquid-glass";
import { GitHubIcon } from "./icons";
import { site } from "./site-config";

const links = [
  { href: "#components", label: "Components" },
  { href: "#playground", label: "Playground" },
  { href: "#how", label: "How it works" },
  { href: "#install", label: "Install" },
];

export function Nav() {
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

export function Logo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8ab4ff" />
          <stop offset="0.5" stopColor="#c58cff" />
          <stop offset="1" stopColor="#ff7eb3" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="10" fill="url(#logo-g)" opacity="0.9" />
      <rect x="2.75" y="2.75" width="26.5" height="26.5" rx="9.25" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.5" />
      <path d="M9 12c2-3 6-4 9-3" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" strokeOpacity="0.9" />
    </svg>
  );
}
