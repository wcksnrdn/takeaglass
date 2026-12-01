import { CodeBlock } from "./code-block";
import { SectionHeading } from "./showcase";
import { site } from "./site-config";

const repoPath = site.repo.replace("https://github.com/", "");

const copyCode = `npx degit ${repoPath}/components/liquid-glass components/liquid-glass`;

const usageCode = `"use client";

import { GlassButton, GlassCard, LiquidGlass } from "@/components/liquid-glass";

export function Hero() {
  return (
    <GlassCard style={{ width: 360 }}>
      <h2>Now playing</h2>
      <GlassButton size="lg">Play</GlassButton>
    </GlassCard>
  );
}

// any element can be glass — links, navs, list items…
<LiquidGlass as="a" href="/docs" radius={999} bezel={16} refraction={24}>
  Read the docs
</LiquidGlass>`;

const props = [
  ["radius", "28", "Corner radius in px. 999 for a pill."],
  ["bezel", "22", "Width of the curved rim. Only the rim bends light."],
  ["refraction", "36", "Max backdrop displacement in px. Negative inverts."],
  ["blur", "1.5", "Frost, in px."],
  ["saturation", "1.6", "Backdrop saturation multiplier."],
  ["specular", "0.85", "Rim highlight strength, 0 – 1."],
  ["chromatic", "0", "RGB split at the rim, 0 – 1. Costs 3× the filter work."],
  ["tint", "white 6%", "Any CSS colour laid over the glass."],
  ["lightAngle", "-45", "Where the light comes from, in degrees. 0 = top."],
  ["glow", "false", "Pointer-following sheen."],
  ["as", '"div"', "Render as any element or component."],
];

const support = [
  ["Chrome, Edge, Arc, Brave, Opera", "Full refraction + specular", true],
  ["Safari (macOS, iOS)", "Frosted fallback + specular rim", false],
  ["Firefox", "Frosted fallback + specular rim", false],
] as const;

export function Install() {
  return (
    <section id="install" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-28">
      <SectionHeading
        eyebrow="Install"
        title="Copy the folder. Own the code."
        body="No package to keep up with. Seven small files, no dependencies besides React 19. Works with Next.js, Vite, Remix — anything that renders React in a browser."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-6">
          <div>
            <h3 className="mb-3 text-sm font-medium text-muted">1 — Grab the components</h3>
            <CodeBlock code={copyCode} label="terminal" />
          </div>
          <div>
            <h3 className="mb-3 text-sm font-medium text-muted">2 — Use them</h3>
            <CodeBlock code={usageCode} label="hero.tsx" />
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">LiquidGlass props</caption>
              <thead className="bg-white/[0.03] text-xs text-subtle">
                <tr>
                  <th className="px-4 py-2.5 font-medium">Prop</th>
                  <th className="px-4 py-2.5 font-medium">Default</th>
                  <th className="px-4 py-2.5 font-medium">What it does</th>
                </tr>
              </thead>
              <tbody>
                {props.map(([name, def, desc]) => (
                  <tr key={name} className="border-t border-line">
                    <td className="px-4 py-2.5 font-mono text-[13px] text-[#cfe0ff]">{name}</td>
                    <td className="px-4 py-2.5 font-mono text-[13px] whitespace-nowrap text-subtle">{def}</td>
                    <td className="px-4 py-2.5 text-muted">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl border border-line p-5">
            <h3 className="text-sm font-medium">Browser support</h3>
            <ul className="mt-3 flex flex-col gap-2.5 text-sm">
              {support.map(([browser, result, full]) => (
                <li key={browser} className="flex items-center justify-between gap-4">
                  <span className="text-muted">{browser}</span>
                  <span className={`flex items-center gap-2 ${full ? "text-emerald-300" : "text-amber-200/80"}`}>
                    <span className={`size-1.5 rounded-full ${full ? "bg-emerald-400" : "bg-amber-300"}`} />
                    {result}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-subtle">
              Refraction needs <code className="font-mono">backdrop-filter: url(#svg-filter)</code>, which only Chromium
              implements today. Detection is automatic — other browsers get a heavier frost so it still reads as glass.
            </p>
          </div>

          <div className="rounded-2xl border border-line p-5">
            <h3 className="text-sm font-medium">Tips for good-looking glass</h3>
            <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-4 text-sm text-muted marker:text-subtle">
              <li>Glass needs something to bend: put it over imagery, colour or text — not flat fills.</li>
              <li>
                Don&apos;t stack glass on glass. An element with a backdrop filter only sees what&apos;s inside it, not the
                page.
              </li>
              <li>Keep the bezel under about a third of the shortest side so the centre stays clear.</li>
              <li>Each instance is a GPU filter. Dozens are fine; hundreds in a scrolling list are not.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
