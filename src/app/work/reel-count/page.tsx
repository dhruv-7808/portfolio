import { Nav } from "@/components/layout/Nav";
import { WorkBackLink } from "@/components/layout/WorkBackLink";
import { ReelCountCaseStudy } from "@/components/sections/ReelCountCaseStudy";
import { MoreWork } from "@/components/sections/MoreWork";
import { Contact, Footer } from "@/components/sections/Contact";

export const metadata = { title: "Reel Count — Dhruv Goyal" };

export default function Page() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <WorkBackLink />
        <ReelCountCaseStudy />
        <MoreWork exclude="reel-count" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
