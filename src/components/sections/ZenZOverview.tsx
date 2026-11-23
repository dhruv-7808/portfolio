"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { zenZ } from "@/data/content";
import { TiltLogo } from "@/components/ui/TiltLogo";

export function ZenZOverview() {
  return (
    <section id="zen-z" className="mx-auto max-w-6xl px-6 py-32">
      <div className="mb-16 grid items-center gap-10 md:grid-cols-12 md:gap-6">
        <div className="order-2 md:order-1 md:col-span-7">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent sm:text-base">
            01 — Zen-Z
          </p>
          <h1 className="text-7xl font-black leading-none tracking-tighter sm:text-8xl md:text-9xl">
            Zen-Z
          </h1>
          <h2 className="mt-6 text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Meet new people in{" "}
            <span className="font-display italic font-normal text-accent">
              six steps
            </span>
            .
          </h2>
          <p className="mt-4 max-w-xl text-muted leading-relaxed">
            I designed the complete booking flow in Figma, then shipped it to
            real students at JNU Jaipur.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={zenZ.playStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="pop rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background"
            >
              Get it on Google Play
            </a>
            <Link
              href="/work/zen-z"
              className="pop rounded-full border border-white/15 px-5 py-2 text-sm font-medium"
            >
              Full case study →
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {zenZ.stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-medium text-accent">
                  {stat.value}
                </div>
                <div className="text-xs text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="order-1 md:order-2 md:col-span-5">
          <TiltLogo
            src="/assets/zen-z/logo/zen-z-logo-nobg.png"
            alt="Zen-Z logo"
            className="mx-auto w-full max-w-sm md:max-w-none"
          />
        </div>
      </div>

      <div className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 [scrollbar-color:var(--accent)_transparent] [scrollbar-width:thin]">
        {zenZ.steps.map((step, i) => (
          <motion.div
            key={step.n}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="w-[240px] shrink-0 snap-start rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:w-[260px]"
          >
            <div className="relative mb-4 aspect-[9/16] overflow-hidden rounded-xl bg-black">
              <Image
                src={step.image}
                alt={step.title}
                fill
                className="object-cover"
                sizes="260px"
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
