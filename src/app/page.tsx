import { Nav } from "@/components/layout/Nav";
import { Hero } from "@/components/sections/Hero";
import { ZenZCaseStudy } from "@/components/sections/ZenZCaseStudy";
import { ZenZSiteCaseStudy } from "@/components/sections/ZenZSiteCaseStudy";
import { ZenZAdminCaseStudy } from "@/components/sections/ZenZAdminCaseStudy";
import { ReelCountCaseStudy } from "@/components/sections/ReelCountCaseStudy";
import { SportX } from "@/components/sections/SportX";
import { Achievements } from "@/components/sections/Achievements";
import { Contact, Footer } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <ZenZCaseStudy />
        <ZenZSiteCaseStudy />
        <ZenZAdminCaseStudy />
        <ReelCountCaseStudy />
        <SportX />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
