import { Nav } from "@/components/layout/Nav";
import { WorkBackLink } from "@/components/layout/WorkBackLink";
import { ZenZCaseStudy } from "@/components/sections/ZenZCaseStudy";
import { MoreWork } from "@/components/sections/MoreWork";
import { Contact, Footer } from "@/components/sections/Contact";

export const metadata = { title: "Zen-Z app — Dhruv Goyal" };

export default function Page() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <WorkBackLink />
        <ZenZCaseStudy />
        <MoreWork exclude="zen-z" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
