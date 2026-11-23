"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { reelCount } from "@/data/content";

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

      <div className="space-y-16">
        {reelCount.steps.map((step, i) => (
          <motion.div
            key={step.n}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="grid gap-8 border-t border-white/10 pt-10 md:grid-cols-12 md:items-center"
          >
            <div
              className={
                step.image
                  ? `md:col-span-6 ${i % 2 === 0 ? "md:order-1" : "md:order-2"}`
                  : "md:col-span-12"
              }
            >
              <div className="mb-3 font-mono text-sm text-[color:var(--local-accent)]">
                {step.n}
              </div>
              <h3 className="text-2xl font-bold tracking-tight">
                {step.heading}
              </h3>
              <p className="mt-3 max-w-xl text-muted leading-relaxed">
                {step.body}
              </p>
            </div>

            {step.image && (
              <div
                className={`md:col-span-6 ${i % 2 === 0 ? "md:order-2" : "md:order-1"}`}
              >
                <div className="relative mx-auto aspect-[9/16] w-full max-w-[260px] overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <Image
                    src={step.image}
                    alt={step.heading}
                    fill
                    className="object-cover"
                    sizes="260px"
                  />
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
