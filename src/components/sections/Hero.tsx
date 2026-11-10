"use client";

import { motion } from "motion/react";
import dynamic from "next/dynamic";
import { profile, zenZ } from "@/data/content";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section className="relative mx-auto flex min-h-[90vh] max-w-6xl flex-col justify-center gap-8 px-6 py-24">
      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
        className="relative z-10 max-w-2xl"
      >
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-sm text-muted"
        >
          <span className="h-2 w-2 rounded-full bg-accent" />
          {profile.status} · {profile.location} (IST)
        </motion.div>

        <motion.h1
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="text-4xl font-medium leading-tight tracking-tight sm:text-5xl"
        >
          {profile.heroHeadline}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mt-6 max-w-xl text-lg text-muted"
        >
          {profile.heroSub}
        </motion.p>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a
            href="#zen-z"
            className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            See my work
          </a>
          <a
            href={profile.resumeUrl}
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium transition-colors hover:border-white/40"
          >
            Resume PDF
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4"
        >
          {zenZ.stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-medium text-accent">
                {stat.value}
              </div>
              <div className="text-xs text-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block">
        <HeroScene />
      </div>
    </section>
  );
}
