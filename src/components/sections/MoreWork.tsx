"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { workItems } from "@/data/content";

export function MoreWork({ exclude }: { exclude: string }) {
  const items = workItems.filter((item) => item.slug !== exclude);

  return (
    <section className="mx-auto max-w-6xl border-t border-white/10 px-6 py-24">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        More work
      </p>
      <h2 className="mb-10 text-3xl font-bold tracking-tighter sm:text-4xl">
        Keep exploring.
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <motion.div
            key={item.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
          >
            <Link
              href={`/work/${item.slug}`}
              className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-medium">{item.title}</h3>
                <p className="mt-1 text-xs text-muted">{item.role}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
