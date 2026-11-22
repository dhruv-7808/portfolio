"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { timeline, alongTheWay, skills, profile, leetcode } from "@/data/content";
import { TiltPhoto } from "@/components/ui/TiltPhoto";

const skillGroups = [
  { label: "Languages", items: skills.languages },
  { label: "Frontend & Mobile", items: skills.frontendMobile },
  { label: "Databases", items: skills.databases },
  { label: "Tools", items: skills.tools },
  { label: "Data & Visualization", items: skills.dataTools },
  { label: "Core", items: skills.core },
];

export function Achievements() {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const springX = useSpring(glowX, { stiffness: 120, damping: 20, mass: 0.6 });
  const springY = useSpring(glowY, { stiffness: 120, damping: 20, mass: 0.6 });

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    glowX.set(e.clientX - rect.left);
    glowY.set(e.clientY - rect.top);
  }

  return (
    <section id="about" className="relative my-16 px-4 sm:px-6">
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-cream to-cream-2 py-20 text-cream-foreground sm:rounded-[2.5rem] sm:py-28"
      >
        <motion.div
          aria-hidden
          style={{
            left: springX,
            top: springY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          className="pointer-events-none absolute h-[32rem] w-[32rem] rounded-full bg-accent/25 blur-[110px] mix-blend-screen"
        />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mb-20 grid gap-12 sm:grid-cols-[320px_1fr] sm:items-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[320px]"
            >
              <TiltPhoto src="/assets/profile/dhruv.png" alt={profile.name} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                05 — About
              </p>
              <h2 className="mb-6 text-6xl font-extrabold leading-[0.95] tracking-tighter sm:text-7xl md:text-8xl">
                Hi, I&apos;m <span className="text-accent">Dhruv</span>.
              </h2>
              <p className="max-w-xl text-lg leading-relaxed text-cream-muted">
                {profile.aboutIntro}
              </p>
            </motion.div>
          </div>

          <div className="grid gap-16 lg:grid-cols-2">
            <div className="space-y-6">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.date}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex gap-6 border-l border-cream-foreground/15 pl-6"
                >
                  <div className="w-24 shrink-0 font-mono text-base text-accent">
                    {item.date}
                  </div>
                  <div className="text-lg text-cream-muted">{item.event}</div>
                </motion.div>
              ))}
            </div>

            <div>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-cream-muted">
                Along the way
              </h3>
              <ul className="space-y-4">
                {alongTheWay.map((item) => (
                  <li key={item} className="flex gap-3 text-lg text-cream-muted">
                    <span className="text-accent">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-20 border-t border-cream-foreground/15 pt-16">
            <h3 className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-cream-muted">
              Skills
            </h3>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group, i) => (
                <motion.div
                  key={group.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <h4 className="mb-3 text-base font-medium">{group.label}</h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-cream-foreground/15 bg-white/[0.06] px-3 py-1.5 text-sm text-cream-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href={leetcode.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="group mt-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-cream-foreground/15 bg-white/[0.04] px-6 py-5 transition-colors hover:border-cream-foreground/30"
            >
              <div>
                <h4 className="text-base font-medium">LeetCode</h4>
                <p className="mt-1 text-sm text-cream-muted">
                  {leetcode.totalSolved} problems solved — {leetcode.easy} easy ·{" "}
                  {leetcode.medium} medium · {leetcode.hard} hard
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                View profile
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
