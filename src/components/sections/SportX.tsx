"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { sportX } from "@/data/content";

export function SportX() {
  return (
    <section id="sportx" className="mx-auto max-w-6xl px-6 py-24">
      <p className="mb-3 text-sm uppercase tracking-widest text-orange-500">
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
        <div className="flex items-center justify-between p-6">
          <div>
            <h3 className="font-medium">{sportX.name}</h3>
            <p className="text-sm text-muted">{sportX.blurb}</p>
          </div>
          <span className="text-sm text-orange-500">
            {sportX.stack} →
          </span>
        </div>
      </motion.a>
    </section>
  );
}
