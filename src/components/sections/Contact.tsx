"use client";

import { motion } from "motion/react";
import { profile } from "@/data/content";
import { LiveClock } from "@/components/ui/LiveClock";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { SealButton } from "@/components/ui/SealButton";
import { Marquee } from "@/components/ui/Marquee";

const headlineText = "Let's talk";
const letters = headlineText.split("");
const italicStartIndex = "Let's ".length;

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-accent/10 blur-[120px]"
      />

      <Marquee
        text="OPEN TO INTERNSHIPS　✦　AVAILABLE NOW　✦　LET'S BUILD SOMETHING　✦　"
        speed={45}
        className="mb-16 border-y border-white/10 py-3 font-mono text-xs uppercase tracking-[0.2em] text-accent"
      />

      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          06 — Contact
        </p>

        <h2 className="mb-6 flex flex-wrap text-[clamp(3rem,12vw,9rem)] font-bold leading-[0.95] tracking-tighter">
          {letters.map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, rotate: -6 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.03 }}
              className={
                i >= italicStartIndex
                  ? "inline-block font-display italic font-normal text-accent"
                  : "inline-block"
              }
            >
              {char === " " ? " " : char}
            </motion.span>
          ))}
        </h2>

        <div className="grid items-center gap-10 md:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-[34ch] text-xl leading-snug text-muted md:col-span-8"
          >
            Open to internships: full-stack, mobile, and design-engineering.
            Remote or Jaipur. Available to start now.
          </motion.p>

          <div className="md:col-span-4 md:flex md:justify-end">
            <MagneticButton href={`mailto:${profile.email}`} className="block">
              <SealButton label="SAY HELLO　★　SAY HELLO　★　" />
            </MagneticButton>
          </div>
        </div>

        <div className="mb-10 mt-14 h-px bg-white/10 md:mt-16" />

        <ul className="flex flex-wrap gap-2.5">
          <li>
            <CopyEmailButton email={profile.email} />
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="pop inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm transition-colors hover:border-white/40"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="pop inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm transition-colors hover:border-white/40"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href={profile.leetcode}
              target="_blank"
              rel="noreferrer"
              className="pop inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm transition-colors hover:border-white/40"
            >
              LeetCode
            </a>
          </li>
          <li>
            <a
              href={profile.resumeUrl}
              className="pop inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm transition-colors hover:border-white/40"
            >
              Resume <span className="font-mono text-xs text-muted">PDF</span>
            </a>
          </li>
        </ul>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/10 pt-6 text-sm md:grid-cols-4">
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Local time
            </dt>
            <dd className="mt-1.5">
              <LiveClock /> IST · Jaipur
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Status
            </dt>
            <dd className="mt-1.5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {profile.status}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Education
            </dt>
            <dd className="mt-1.5">B.Tech CSE · JNU Jaipur · 2028</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Built with
            </dt>
            <dd className="mt-1.5 text-muted">Next.js, Motion &amp; Three.js</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 pb-8 pt-10 text-center">
      <Marquee
        text={`${profile.name}　·　Design Head　·　Builder　·　`}
        speed={55}
        className="mb-6 bg-accent py-4 text-[9vw] font-bold leading-none tracking-tighter text-background"
      />
      <p className="text-sm text-muted">
        Built with Next.js, Motion &amp; React Three Fiber · © 2026{" "}
        {profile.name}
      </p>
    </footer>
  );
}
