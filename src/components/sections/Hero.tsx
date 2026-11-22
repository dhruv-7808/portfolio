"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "motion/react";
import dynamic from "next/dynamic";
import { profile, zenZ } from "@/data/content";
import { useMotionPreference } from "@/components/providers/MotionPreference";

const CarScene = dynamic(
  () => import("@/components/three/CarScene").then((m) => m.CarScene),
  { ssr: false }
);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const { reduced } = useMotionPreference();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progressRef.current = v;
  });

  const textOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.22], [0, -40]);
  const hint = useTransform(scrollYProgress, [0, 0.08, 0.9, 1], [1, 0, 0, 1]);

  return (
    <div ref={containerRef} className={reduced ? "relative" : "relative h-[260vh]"}>
      <section
        className={
          reduced
            ? "flex min-h-screen flex-col justify-center overflow-hidden"
            : "sticky top-0 flex h-screen flex-col justify-center overflow-hidden"
        }
      >
        {!reduced && (
          <div className="pointer-events-none absolute inset-0">
            <CarScene progressRef={progressRef} />
          </div>
        )}

        <motion.div
          style={reduced ? undefined : { opacity: textOpacity, y: textY }}
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.08 }}
          className="relative z-10 mx-auto w-full max-w-6xl px-6"
        >
          <div className="max-w-2xl">
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-1.5 text-sm text-muted backdrop-blur"
            >
              <span className="h-2 w-2 rounded-full bg-accent" />
              {profile.status} · {profile.location} (IST)
            </motion.div>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted"
            >
              Design Head. Builder. Co-Founder of Zen-Z.
            </motion.p>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl"
            >
              I designed{" "}
              <span className="font-display italic font-normal text-accent">
                Zen-Z&apos;s
              </span>{" "}
              entire UI/UX: a live campus app used by real students.
            </motion.h1>

            <motion.h2
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-2 text-6xl font-extrabold leading-[0.95] tracking-tighter sm:text-7xl md:text-8xl"
            >
              {profile.name}
              <span className="text-accent">.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-6 max-w-xl text-lg text-muted leading-relaxed"
            >
              {profile.heroSub}
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                className="pop rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                See my work
              </a>
              <a
                href={profile.resumeUrl}
                className="pop rounded-full border border-white/15 px-6 py-3 text-sm font-medium transition-colors hover:border-white/40"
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
          </div>
        </motion.div>

        {!reduced && (
          <motion.div
            style={{ opacity: hint }}
            className="absolute inset-x-0 bottom-8 z-10 text-center text-xs uppercase tracking-widest text-muted"
          >
            Scroll to explore
          </motion.div>
        )}
      </section>
    </div>
  );
}
