import { Nav } from "@/components/layout/Nav";
import { WorkBackLink } from "@/components/layout/WorkBackLink";
import { ZenZSiteCaseStudy } from "@/components/sections/ZenZSiteCaseStudy";
import { MoreWork } from "@/components/sections/MoreWork";
import { Contact, Footer } from "@/components/sections/Contact";

export const metadata = { title: "zen-z.site — Dhruv Goyal" };

export default function Page() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <WorkBackLink />
        <ZenZSiteCaseStudy />
        <MoreWork exclude="zen-z-site" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
