import { Nav } from "@/components/layout/Nav";
import { WorkBackLink } from "@/components/layout/WorkBackLink";
import { SportX } from "@/components/sections/SportX";
import { MoreWork } from "@/components/sections/MoreWork";
import { Contact, Footer } from "@/components/sections/Contact";

export const metadata = { title: "SportX — Dhruv Goyal" };

export default function Page() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <WorkBackLink />
        <SportX />
        <MoreWork exclude="sportx" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
