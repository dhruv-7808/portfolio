"use client";

import { motion } from "motion/react";
import { timeline, alongTheWay } from "@/data/content";

export function Achievements() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-32">
      <p className="mb-3 text-sm uppercase tracking-widest text-accent">
        03 — About
      </p>
      <h2 className="mb-16 text-3xl font-medium tracking-tight sm:text-4xl">
        Hi, I&apos;m Dhruv.
      </h2>

      <div className="grid gap-16 lg:grid-cols-2">
        <div className="space-y-6">
          {timeline.map((item, i) => (
            <motion.div
              key={item.date}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex gap-6 border-l border-white/10 pl-6"
            >
              <div className="w-20 shrink-0 font-mono text-sm text-accent">
                {item.date}
              </div>
              <div className="text-muted">{item.event}</div>
            </motion.div>
          ))}
        </div>

        <div>
          <h3 className="mb-4 text-sm uppercase tracking-widest text-muted">
            Along the way
          </h3>
          <ul className="space-y-3">
            {alongTheWay.map((item) => (
              <li key={item} className="flex gap-3 text-muted">
                <span className="text-accent">—</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
