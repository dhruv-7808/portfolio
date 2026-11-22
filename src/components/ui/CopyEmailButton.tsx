"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="pop inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm transition-colors hover:border-white/40"
    >
      <span className="font-mono text-sm">{email}</span>
      <span className="relative grid h-4 w-4 place-items-center text-muted">
        {copied ? "✓" : "⧉"}
      </span>
    </button>
  );
}
