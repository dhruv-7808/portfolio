import { profile } from "@/data/content";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-32">
      <p className="mb-3 text-sm uppercase tracking-widest text-accent">
        04 — Contact
      </p>
      <h2 className="mb-6 text-3xl font-medium tracking-tight sm:text-4xl">
        Let&apos;s talk
      </h2>
      <p className="mb-8 max-w-xl text-muted">
        Open to internships in frontend and mobile engineering, with design
        ownership. Remote or Jaipur. Available to start now.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="inline-block rounded-full bg-accent px-6 py-3 text-sm font-medium text-white"
      >
        Email me
      </a>
      <div className="mt-10 flex gap-6 text-sm text-muted">
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={profile.resumeUrl}>Resume</a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-muted">
      Built with Next.js, Motion &amp; React Three Fiber · © 2026{" "}
      {profile.name}
    </footer>
  );
}
