"use client";

import { motion } from "motion/react";
import { stack } from "@/data/content";

export function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-6 py-24">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        04 — Stack
      </p>
      <h2 className="mb-4 text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
        The tools, and{" "}
        <span className="font-display italic font-normal text-accent">
          where
        </span>{" "}
        they shipped.
      </h2>
      <p className="mb-10 max-w-xl text-muted leading-relaxed">
        Every tool here went into a real product. Hover a row to see which
        one.
      </p>

      <div className="divide-y divide-white/10 border-y border-white/10">
        {stack.map((row) => (
          <motion.div
            key={row.tool}
            initial="rest"
            whileHover="hover"
            animate="rest"
            className="relative overflow-hidden py-5"
          >
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-medium">{row.tool}</h3>
                <p className="text-sm text-muted">{row.use}</p>
              </div>
              <motion.span
                variants={{
                  rest: { opacity: 0, x: 12 },
                  hover: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.25 }}
                className="shrink-0 font-mono text-sm text-accent"
              >
                {row.projects}
              </motion.span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
