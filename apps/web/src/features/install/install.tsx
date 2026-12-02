import { CodeBlock } from "@/components/ui/code-block";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { browserSupport, installCode, propRows, tips, usageCode } from "./content";

export function Install() {
  return (
    <section id="install" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-28">
      <SectionHeading
        eyebrow="Install"
        title={
          <>
            One package. <Accent>Zero dependencies.</Accent>
          </>
        }
        body="Works anywhere React 19 renders in a browser — Next.js, Vite, Remix. Server rendering is safe: glass hydrates into refraction on the client."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-6">
          <div>
            <h3 className="mb-3 text-sm font-medium text-muted">1 — Install</h3>
            <CodeBlock code={installCode} label="terminal" />
          </div>
          <div>
            <h3 className="mb-3 text-sm font-medium text-muted">2 — Use it</h3>
            <CodeBlock code={usageCode} label="now-playing.tsx" />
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
                {propRows.map(([name, def, desc]) => (
                  <tr key={name} className="border-t border-line">
                    <td className="px-4 py-2.5 font-mono text-[13px] text-foreground">{name}</td>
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
              {browserSupport.map(({ browser, result, full }) => (
                <li key={browser} className="flex items-center justify-between gap-4">
                  <span className="text-muted">{browser}</span>
                  <span className={`flex items-center gap-2 ${full ? "text-foreground" : "text-muted"}`}>
                    <span className={`size-1.5 rounded-full ${full ? "bg-[#7fb69a]" : "bg-[#d2a86a]"}`} />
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
              {tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
