import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { HowItWorks } from "@/components/site/how-it-works";
import { Install } from "@/components/site/install";
import { Nav } from "@/components/site/nav";
import { Playground } from "@/components/site/playground";
import { Showcase } from "@/components/site/showcase";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex flex-col">
        <Hero />
        <Showcase />
        <Playground />
        <HowItWorks />
        <Install />
      </main>
      <Footer />
    </>
  );
}
