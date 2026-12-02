import { CodeBlock } from "@/components/ui/code-block";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { LiveMap } from "./live-map";
import { ProfileDiagram } from "./profile-diagram";

const filterCode = `<filter id="glass" colorInterpolationFilters="sRGB">
  <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="frost" />
  <feImage href={displacementMap} result="map" />
  <feDisplacementMap in="frost" in2="map" scale={72}
    xChannelSelector="R" yChannelSelector="G" />
  <feColorMatrix type="saturate" values="1.6" />
</filter>

/* then, on the element */
backdrop-filter: url(#glass);`;

const steps = [
  {
    n: "01",
    title: "Model the glass as a lens",
    body: "Each element is a slab with a convex squircle rim. The centre is flat, so content stays readable; the rim is where the magic is.",
    visual: <ProfileDiagram />,
  },
  {
    n: "02",
    title: "Refract with Snell's law",
    body: "For every pixel in the rim we take the surface slope, bend a view ray through it (n = 1.5) and bake the offset into a displacement map.",
    visual: <LiveMap />,
  },
  {
    n: "03",
    title: "Bend the backdrop with SVG",
    body: "feDisplacementMap pushes the pixels behind the element by that map. Chromatic mode runs it three times with slightly different strengths, one per colour channel.",
    visual: <CodeBlock code={filterCode} label="the filter chain" className="text-left" />,
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-28">
      <SectionHeading
        eyebrow="How it works"
        title={
          <>
            Physics first, <Accent>then pixels.</Accent>
          </>
        }
        body="Most “glass” on the web is a blur with a border. Real glass refracts. Here's the whole pipeline — it's small enough to read in one sitting."
      />
      <ol className="mt-14 grid gap-6 lg:grid-cols-3">
        {steps.map((s) => (
          <li key={s.n} className="flex min-w-0 flex-col rounded-[28px] border border-line bg-panel p-6">
            <span className="font-mono text-xs text-subtle">{s.n}</span>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
            <div className="mt-6 flex flex-1 items-end">
              <div className="w-full">{s.visual}</div>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-subtle">
        The specular rim is a second generated image — brightest where the edge faces the light, with a softer internal
        reflection on the far side. It works in every browser, so the fallback still looks like glass.
      </p>
    </section>
  );
}
