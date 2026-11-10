"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { zenZ } from "@/data/content";

export function ZenZCaseStudy() {
  return (
    <section id="zen-z" className="mx-auto max-w-6xl px-6 py-32">
      <div className="mb-16 max-w-2xl">
        <p className="mb-3 text-sm uppercase tracking-widest text-accent">
          01 — Zen-Z
        </p>
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
          Meet new people in six steps.
        </h2>
        <p className="mt-4 text-muted">
          I designed the complete booking flow in Figma, then shipped it to
          real students at JNU Jaipur. Every screen below is the app as it
          runs today.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={zenZ.playStoreUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background"
          >
            Get it on Google Play
          </a>
          <a
            href={zenZ.iosUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/15 px-5 py-2 text-sm font-medium"
          >
            iPhone? Get it here
          </a>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {zenZ.steps.map((step, i) => (
          <motion.div
            key={step.n}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
          >
            <div className="relative mb-4 aspect-[9/16] overflow-hidden rounded-xl bg-black">
              <Image
                src={step.image}
                alt={step.title}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 320px, 45vw"
              />
            </div>
            <div className="mb-1 text-xs font-mono text-accent">{step.n}</div>
            <h3 className="font-medium">{step.title}</h3>
            <p className="mt-1 text-sm text-muted">{step.caption}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
