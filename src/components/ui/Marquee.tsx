"use client";

import { useEffect, useRef, useState } from "react";

export function Marquee({
  text,
  className = "",
  speed = 60,
  repeat = 6,
}: {
  text: string;
  className?: string;
  speed?: number;
  repeat?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [duration, setDuration] = useState(40);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth > 0) setDuration(halfWidth / speed);
  }, [speed, text, repeat]);

  const copies = Array.from({ length: repeat });

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div
        ref={trackRef}
        className="animate-marquee inline-flex w-max"
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <span className="inline-flex shrink-0">
          {copies.map((_, i) => (
            <span key={`a-${i}`} className="inline-block px-4">
              {text}
            </span>
          ))}
        </span>
        <span className="inline-flex shrink-0" aria-hidden="true">
          {copies.map((_, i) => (
            <span key={`b-${i}`} className="inline-block px-4">
              {text}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
