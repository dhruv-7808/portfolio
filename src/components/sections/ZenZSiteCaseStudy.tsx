"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { zenZ } from "@/data/content";
import { DetailBlocks } from "@/components/ui/DetailBlocks";

export function ZenZSiteCaseStudy() {
  return (
    <section
      id="zen-z-site"
      className="relative my-16 px-4 sm:px-6"
      style={{ ["--local-accent" as string]: "#e23b2e" }}
    >
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-cream to-cream-2 py-20 text-cream-foreground sm:rounded-[2.5rem] sm:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[color:var(--local-accent)]/20 blur-[100px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-[color:var(--local-accent)]/10 blur-[110px]"
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[color:var(--local-accent)]">
              zen-z.site
            </p>
            <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Designed the{" "}
              <span className="font-display italic font-normal text-[color:var(--local-accent)]">
                marketing site
              </span>{" "}
              too.
            </h2>
            <p className="mt-4 leading-relaxed text-cream-muted">
              Built-by-hand, sticker-collage brand world — bold condensed
              type, hand-drawn tape labels, a &quot;Live at {zenZ.liveAt}
              &quot; badge, and a pull-string easter egg tied to the Zen-Z
              mascot.
            </p>
            <a
              href={zenZ.siteUrl}
              target="_blank"
              rel="noreferrer"
              className="pop mt-6 inline-block rounded-full border border-cream-foreground/20 px-5 py-2 text-sm font-medium"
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
                className="overflow-hidden rounded-2xl border border-cream-foreground/10 bg-white/[0.04]"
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
                <div className="p-4">
                  <h3 className="font-medium">{shot.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-cream-muted">
                    {shot.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <DetailBlocks
            blocks={zenZ.siteDetail}
            accentClass="text-[color:var(--local-accent)]"
            theme="cream"
          />
        </div>
      </div>
    </section>
  );
}
