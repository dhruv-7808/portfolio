"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { reelCount } from "@/data/content";

export function ReelCountOverview() {
  const previewSteps = reelCount.steps.filter((step) => step.image);

  return (
    <section
      id="reel-count"
      className="mx-auto max-w-6xl px-6 py-32"
      style={{ ["--local-accent" as string]: "#b5651d" }}
    >
      <div className="mb-16 max-w-2xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[color:var(--local-accent)]">
          03 — Reel Count
        </p>
        <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
          A tested habit-breaker, built in{" "}
          <span className="font-display italic font-normal text-[color:var(--local-accent)]">
            a week
          </span>
          .
        </h2>
        <p className="mt-4 text-muted leading-relaxed">{reelCount.blurb}</p>
        <div className="mt-4 text-sm text-muted">
          {reelCount.built} · {reelCount.stack}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={reelCount.github}
            target="_blank"
            rel="noreferrer"
            className="pop inline-block rounded-full border border-white/15 px-5 py-2 text-sm font-medium"
          >
            Code
          </a>
          <Link
            href="/work/reel-count"
            className="pop inline-block rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background"
          >
            Full case study →
          </Link>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {previewSteps.map((step, i) => (
          <motion.div
            key={step.n}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
          >
            <div className="relative mb-4 aspect-[9/16] overflow-hidden rounded-xl bg-black">
              <Image
                src={step.image as string}
                alt={step.heading}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 320px, 90vw"
              />
            </div>
            <h3 className="font-medium">{step.heading}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
