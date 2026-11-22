"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { profile, workItems } from "@/data/content";

type Item = {
  label: string;
  hint: string;
  action: () => void;
};

function go(href: string) {
  if (href.startsWith("/#") && window.location.pathname === "/") {
    document
      .querySelector(href.slice(1))
      ?.scrollIntoView({ behavior: "smooth" });
  } else if (href.startsWith("#")) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  } else if (href.startsWith("/")) {
    window.location.href = href;
  } else {
    window.open(href, "_blank", "noreferrer");
  }
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const items: Item[] = useMemo(
    () => [
      ...workItems.map((item) => ({
        label: item.title,
        hint: "Case study",
        action: () => go(`/work/${item.slug}`),
      })),
      { label: "Stack", hint: "Jump to section", action: () => go("/#stack") },
      { label: "About", hint: "Jump to section", action: () => go("/#about") },
      {
        label: "Contact",
        hint: "Jump to section",
        action: () => go("/#contact"),
      },
      {
        label: "GitHub",
        hint: "Open profile",
        action: () => go(profile.github),
      },
      {
        label: "LinkedIn",
        hint: "Open profile",
        action: () => go(profile.linkedin),
      },
      {
        label: "Resume",
        hint: "Download PDF",
        action: () => go(profile.resumeUrl),
      },
      {
        label: "Email",
        hint: "dhruvgm78@gmail.com",
        action: () => go(`mailto:${profile.email}`),
      },
    ],
    []
  );

  const filtered = useMemo(
    () =>
      query.trim() === ""
        ? items
        : items.filter((item) =>
            item.label.toLowerCase().includes(query.toLowerCase())
          ),
    [items, query]
  );

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        close();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close]);

  function onInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      const item = filtered[activeIndex];
      if (item) {
        item.action();
        close();
      }
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="pop hidden items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs text-muted transition-colors hover:border-white/40 md:inline-flex"
      >
        Search
        <span className="font-mono text-[10px] text-muted/70">⌘K</span>
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
                onClick={close}
              >
                <motion.div
                  initial={{ opacity: 0, y: -12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl"
                >
                  <input
                    autoFocus
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setActiveIndex(0);
                    }}
                    onKeyDown={onInputKeyDown}
                    placeholder="Jump to a section or link..."
                    className="w-full border-b border-white/10 bg-transparent px-5 py-4 text-sm text-foreground outline-none placeholder:text-muted"
                  />
                  <div className="max-h-80 overflow-y-auto py-2">
                    {filtered.length === 0 && (
                      <div className="px-5 py-6 text-center text-sm text-muted">
                        No matches
                      </div>
                    )}
                    {filtered.map((item, i) => (
                      <button
                        key={item.label}
                        type="button"
                        onMouseEnter={() => setActiveIndex(i)}
                        onClick={() => {
                          item.action();
                          close();
                        }}
                        className={`flex w-full items-center justify-between px-5 py-2.5 text-left text-sm transition-colors ${
                          i === activeIndex
                            ? "bg-accent/15 text-foreground"
                            : "text-muted"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-muted/70">
                          {item.hint}
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
