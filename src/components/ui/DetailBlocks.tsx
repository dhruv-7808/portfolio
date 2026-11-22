"use client";

import { motion } from "motion/react";

export function DetailBlocks({
  blocks,
  accentClass = "text-accent",
  theme = "dark",
}: {
  blocks: readonly { heading: string; body: string }[];
  accentClass?: string;
  theme?: "dark" | "cream";
}) {
  const borderClass = theme === "cream" ? "border-cream-foreground/10" : "border-white/10";
  const bodyClass = theme === "cream" ? "text-cream-muted" : "text-muted";

  return (
    <div className={`mt-16 grid gap-10 border-t ${borderClass} pt-12 sm:grid-cols-2`}>
      {blocks.map((block, i) => (
        <motion.div
          key={block.heading}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
        >
          <h3 className={`mb-2 font-mono text-xs uppercase tracking-[0.15em] ${accentClass}`}>
            {block.heading}
          </h3>
          <p className={`${bodyClass} leading-relaxed`}>{block.body}</p>
        </motion.div>
      ))}
    </div>
  );
}
