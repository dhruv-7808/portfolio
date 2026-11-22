"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "motion/react";
import { workItems } from "@/data/content";

export function SelectedWork() {
  const [hovered, setHovered] = useState<string | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 300, damping: 30, mass: 0.5 });
  const y = useSpring(mouseY, { stiffness: 300, damping: 30, mass: 0.5 });

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const hoveredItem = workItems.find((item) => item.slug === hovered);

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-24">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        02 — Selected work
      </p>
      <h2 className="mb-12 text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
        Selected{" "}
        <span className="font-display italic font-normal text-accent">
          work
        </span>
        .
      </h2>

      <div
        onMouseMove={onMouseMove}
        onMouseLeave={() => setHovered(null)}
        className="relative border-t border-white/10"
      >
        {workItems.map((item) => (
          <Link
            key={item.slug}
            href={`/work/${item.slug}`}
            onMouseEnter={() => setHovered(item.slug)}
            className="group grid grid-cols-1 gap-2 border-b border-white/10 py-8 transition-colors md:grid-cols-12 md:items-center md:gap-6"
          >
            <h3
              className={`md:col-span-6 text-3xl font-bold tracking-tight transition-colors duration-300 sm:text-4xl ${
                hovered && hovered !== item.slug
                  ? "text-white/20"
                  : "text-foreground"
              }`}
            >
              {item.title}
            </h3>
            <p
              className={`md:col-span-4 text-sm transition-colors duration-300 ${
                hovered && hovered !== item.slug ? "text-white/10" : "text-muted"
              }`}
            >
              {item.role}
            </p>
            <span
              className={`md:col-span-2 md:text-right text-sm transition-colors duration-300 ${
                hovered && hovered !== item.slug ? "text-white/10" : "text-muted"
              }`}
            >
              {item.year}
            </span>
          </Link>
        ))}

        <AnimatePresence>
          {hoveredItem && (
            <motion.div
              key={hoveredItem.slug}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.25 }}
              style={{ left: x, top: y, translateX: "-50%", translateY: "-50%" }}
              className="pointer-events-none absolute z-20 hidden h-56 w-80 overflow-hidden rounded-2xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] md:block"
            >
              <Image
                src={hoveredItem.image}
                alt={hoveredItem.title}
                fill
                className="object-cover"
                style={{ objectPosition: hoveredItem.previewPosition }}
                sizes="320px"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-xs font-medium uppercase tracking-wide text-white">
                  View
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
