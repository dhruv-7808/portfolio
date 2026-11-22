"use client";

import { useId } from "react";

export function SealButton({ label }: { label: string }) {
  const pathId = useId();

  return (
    <div className="relative size-36 shrink-0 md:size-44">
      <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path
            id={pathId}
            d="M100,100 m-85,0 a85,85 0 1,1 170,0 a85,85 0 1,1 -170,0"
            fill="none"
          />
        </defs>
        <text className="fill-white text-[13px] uppercase tracking-[0.25em]">
          <textPath href={`#${pathId}`}>{label}</textPath>
        </text>
      </svg>
      <div className="absolute inset-[18%] flex items-center justify-center rounded-full bg-accent shadow-[0_30px_70px_-20px_rgba(255,59,48,0.75)]">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </div>
    </div>
  );
}
