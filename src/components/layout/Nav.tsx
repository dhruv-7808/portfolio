import Link from "next/link";
import { profile } from "@/data/content";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { CommandPalette } from "@/components/ui/CommandPalette";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#stack", label: "Stack" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-medium tracking-tight">
          {profile.name}
        </Link>
        <div className="hidden items-center gap-8 text-sm text-muted md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-underline transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <CommandPalette />
          <MotionToggle />
          <a
            href={profile.resumeUrl}
            className="pop rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-80"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
