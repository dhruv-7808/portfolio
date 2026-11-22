import { Nav } from "@/components/layout/Nav";
import { WorkBackLink } from "@/components/layout/WorkBackLink";
import { ZenZAdminCaseStudy } from "@/components/sections/ZenZAdminCaseStudy";
import { MoreWork } from "@/components/sections/MoreWork";
import { Contact, Footer } from "@/components/sections/Contact";

export const metadata = { title: "Zen-Z admin dashboard — Dhruv Goyal" };

export default function Page() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <WorkBackLink />
        <ZenZAdminCaseStudy />
        <MoreWork exclude="zen-z-admin" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
