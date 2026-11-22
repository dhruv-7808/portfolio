"use client";

import { useMotionPreference } from "@/components/providers/MotionPreference";

export function MotionToggle() {
  const { reduced, toggle } = useMotionPreference();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={reduced}
      className="pop hidden items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs text-muted transition-colors hover:border-white/40 md:inline-flex"
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${reduced ? "bg-muted" : "bg-accent"}`}
      />
      Motion {reduced ? "off" : "on"}
    </button>
  );
}
