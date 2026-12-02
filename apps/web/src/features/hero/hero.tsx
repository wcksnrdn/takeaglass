import { ArrowRightIcon } from "@/components/ui/icons";
import { site } from "@/config/site";
import { HeroStage } from "./hero-stage";
import { InstallChip } from "./install-chip";

export function Hero() {
  return (
    <section id="top" className="relative px-4 pt-32 pb-12 sm:pt-40">
      {/* a faint light source above the stage, nothing more */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] bg-[radial-gradient(50%_60%_at_50%_0%,rgba(120,140,200,0.16),transparent_70%)]"
      />

      <div className="mx-auto max-w-3xl text-center">
        <a
          href={site.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-line py-1 pr-3 pl-1 text-[13px] text-muted transition-colors hover:border-white/20 hover:text-foreground"
        >
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-medium text-foreground">v0.1</span>
          Open source, MIT licensed
          <ArrowRightIcon size={13} />
        </a>

        <h1 className="mt-8 text-[clamp(2.75rem,7.4vw,5.75rem)] leading-[0.98] font-medium tracking-[-0.045em] text-balance">
          Glass that <span className="font-serif font-normal tracking-[-0.02em] italic">bends light.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-[34rem] text-[17px] leading-relaxed text-pretty text-muted">
          Refraction, specular rims and chromatic dispersion, computed from a real lens profile. Drop-in React
          components with zero dependencies.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#install"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-[15px] font-medium text-background transition-opacity hover:opacity-90"
          >
            Get started
            <ArrowRightIcon size={16} />
          </a>
          <InstallChip />
        </div>
      </div>

      <HeroStage />
    </section>
  );
}
