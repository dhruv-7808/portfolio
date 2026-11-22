import { Nav } from "@/components/layout/Nav";
import { Hero } from "@/components/sections/Hero";
import { ZenZCaseStudy } from "@/components/sections/ZenZCaseStudy";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ReelCountCaseStudy } from "@/components/sections/ReelCountCaseStudy";
import { Stack } from "@/components/sections/Stack";
import { Achievements } from "@/components/sections/Achievements";
import { Contact, Footer } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <ZenZCaseStudy />
        <SelectedWork />
        <ReelCountCaseStudy />
        <Stack />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
