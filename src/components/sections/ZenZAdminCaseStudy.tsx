"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { zenZ } from "@/data/content";
import { DetailBlocks } from "@/components/ui/DetailBlocks";

export function ZenZAdminCaseStudy() {
  return (
    <section id="zen-z-admin" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Zen-Z admin dashboard
        </p>
        <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
          Designed the UI that{" "}
          <span className="font-display italic font-normal text-accent">
            runs
          </span>{" "}
          Zen-Z.
        </h2>
        <p className="mt-4 text-muted leading-relaxed">
          The matching board, moderation queue, and payments tracking —
          designed so one person on the team can build every table by hand,
          fast.
        </p>
      </div>

      <div className="mb-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
        {zenZ.adminStats.map((stat) => (
          <div key={stat.label}>
            <div className="text-2xl font-medium text-accent">
              {stat.value}
            </div>
            <div className="text-xs text-muted">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {zenZ.adminScreens.map((screen, i) => (
          <motion.div
            key={screen.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={screen.image}
                alt={screen.title}
                fill
                className="object-cover object-top"
                sizes="(min-width: 1024px) 360px, 90vw"
              />
            </div>
            <div className="p-4">
              <h3 className="font-medium">{screen.title}</h3>
              <p className="mt-1 text-sm text-muted">{screen.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <DetailBlocks blocks={zenZ.adminDetail} />
    </section>
  );
}
