import { Nav } from "@/components/layout/Nav";
import { Hero } from "@/components/sections/Hero";
import { ZenZOverview } from "@/components/sections/ZenZOverview";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ReelCountOverview } from "@/components/sections/ReelCountOverview";
import { Stack } from "@/components/sections/Stack";
import { Achievements } from "@/components/sections/Achievements";
import { Contact, Footer } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <ZenZOverview />
        <SelectedWork />
        <ReelCountOverview />
        <Stack />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
