"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { zenZ } from "@/data/content";

export function ZenZSiteCaseStudy() {
  return (
    <section
      id="zen-z-site"
      className="mx-auto max-w-6xl px-6 py-24"
      style={{ ["--local-accent" as string]: "#e23b2e" }}
    >
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 text-sm uppercase tracking-widest text-[color:var(--local-accent)]">
          zen-z.site
        </p>
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
          Designed the marketing site too.
        </h2>
        <p className="mt-4 text-muted">
          Built-by-hand, sticker-collage brand world — bold condensed type,
          hand-drawn tape labels, a &quot;Live at {zenZ.liveAt}&quot; badge,
          and a pull-string easter egg tied to the Zen-Z mascot.
        </p>
        <a
          href={zenZ.siteUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-block rounded-full border border-white/15 px-5 py-2 text-sm font-medium"
        >
          Visit zen-z.site
        </a>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {zenZ.siteShots.map((shot, i) => (
          <motion.div
            key={shot.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
          >
            <div className="relative aspect-[16/10]">
              <Image
                src={shot.image}
                alt={shot.title}
                fill
                className="object-cover object-top"
                sizes="(min-width: 1024px) 560px, 100vw"
              />
            </div>
            <div className="p-4 text-sm text-muted">{shot.title}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
