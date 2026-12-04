import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { InterfaceStage } from "./interface-stage";

export function InContext() {
  return (
    <section id="context" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pt-16 pb-28">
      <SectionHeading
        eyebrow="In context"
        title={
          <>
            Made for interfaces, <Accent>not screenshots.</Accent>
          </>
        }
        body="Widgets, players, tab bars and search fields — each one a live LiquidGlass surface. Switch tabs, drag the lens, type in the search field."
      />
      <InterfaceStage />
    </section>
  );
}
