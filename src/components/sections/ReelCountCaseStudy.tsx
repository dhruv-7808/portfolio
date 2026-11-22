"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { reelCount } from "@/data/content";
import { DetailBlocks } from "@/components/ui/DetailBlocks";

export function ReelCountCaseStudy() {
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
        <a
          href={reelCount.github}
          target="_blank"
          rel="noreferrer"
          className="pop mt-6 inline-block rounded-full border border-white/15 px-5 py-2 text-sm font-medium"
        >
          Code
        </a>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {reelCount.screens.map((screen, i) => (
          <motion.div
            key={screen.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
          >
            <div className="relative mb-4 aspect-[9/16] overflow-hidden rounded-xl bg-black">
              <Image
                src={screen.image}
                alt={screen.title}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 320px, 90vw"
              />
            </div>
            <h3 className="font-medium">{screen.title}</h3>
            <p className="mt-1 text-sm text-muted">{screen.caption}</p>
          </motion.div>
        ))}
      </div>

      <DetailBlocks
        blocks={reelCount.detail}
        accentClass="text-[color:var(--local-accent)]"
      />
    </section>
  );
}
