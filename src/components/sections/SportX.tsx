"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { sportX } from "@/data/content";
import { DetailBlocks } from "@/components/ui/DetailBlocks";

export function SportX() {
  return (
    <section id="sportx" className="mx-auto max-w-6xl px-6 py-24">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-orange-500">
        Also built — SportX
      </p>
      <motion.a
        href={sportX.liveUrl}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
      >
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={sportX.image}
            alt="SportX"
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(min-width: 1024px) 1152px, 100vw"
          />
        </div>
        <div className="flex items-start justify-between gap-6 p-6">
          <div>
            <h3 className="font-medium">{sportX.name}</h3>
            <p className="text-sm text-muted">{sportX.blurb}</p>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              {sportX.caption}
            </p>
          </div>
          <span className="shrink-0 text-sm text-orange-500">
            {sportX.stack} →
          </span>
        </div>
      </motion.a>

      <DetailBlocks blocks={sportX.detail} accentClass="text-orange-500" />
    </section>
  );
}
