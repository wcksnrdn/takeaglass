import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Hero } from "@/features/hero";
import { HowItWorks } from "@/features/how-it-works";
import { InContext } from "@/features/in-context";
import { Install } from "@/features/install";
import { Playground } from "@/features/playground";
import { Showcase } from "@/features/showcase";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-col">
        <Hero />
        <InContext />
        <Showcase />
        <Playground />
        <HowItWorks />
        <Install />
      </main>
      <SiteFooter />
    </>
  );
}
