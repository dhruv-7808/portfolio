"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { profile, zenZ } from "@/data/content";
import { useMotionPreference } from "@/components/providers/MotionPreference";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

// The source screenshots (717x1600) include the phone's own status bar
// (clock/signal/battery) at the top. Crop it with CSS instead of touching
// the shared screenshot assets used elsewhere on the site: an oversized
// wrapper is shifted up so only the top sliver falls outside the frame.
const CROP_TOP = 0.055;
const SCREEN_ASPECT = "717 / 1512"; // 1600 * (1 - CROP_TOP)

function PhoneMockup() {
  const { reduced } = useMotionPreference();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      setStep((s) => (s + 1) % zenZ.steps.length);
    }, 4500);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <div className="relative mx-auto w-full max-w-[280px]">
      <Image
        src="/assets/zen-z/logo/zen-z-logo-nobg.png"
        alt=""
        width={600}
        height={667}
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 w-[190%] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-80 [filter:drop-shadow(0_0_90px_rgba(255,59,48,0.5))]"
      />
      <div
        className="relative mx-auto overflow-hidden rounded-[2rem] border-[10px] border-neutral-900 bg-black shadow-[0_50px_90px_-25px_rgba(0,0,0,0.85)]"
        style={{
          aspectRatio: SCREEN_ASPECT,
          transform: "perspective(1200px) rotateY(-10deg) rotateX(2deg)",
        }}
      >
        <div
          className="absolute inset-x-0"
          style={{
            top: `-${(CROP_TOP / (1 - CROP_TOP)) * 100}%`,
            height: `${(1 / (1 - CROP_TOP)) * 100}%`,
          }}
        >
          {zenZ.steps.map((s, i) => (
            <Image
              key={s.image}
              src={s.image}
              alt={s.title}
              fill
              priority={i === 0}
              sizes="280px"
              className={`object-cover transition-opacity duration-500 ${
                i === step ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const { reduced } = useMotionPreference();

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-background">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-6 md:grid-cols-12 md:gap-6">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.08 }}
          className="max-w-2xl md:col-span-7"
        >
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
        </motion.div>

        <div className="hidden md:col-span-5 md:block">
          <PhoneMockup />
        </div>
      </div>

      {!reduced && (
        <div className="absolute inset-x-0 bottom-8 z-10 text-center text-xs uppercase tracking-widest text-muted">
          Scroll to explore
        </div>
      )}
    </section>
  );
}
