---
name: portfolio-design
description: Dhruv's design conventions and process for this portfolio site — how hero/visual elements, project case studies, and content accuracy are handled here. Use this whenever working on this portfolio repo (D:\new E\portfolio): adding or redesigning a section, building a new project case study, choosing a hero treatment, or touching anything in src/data/content.ts. Also consult it before proposing any animation, 3D/WebGL effect, or scroll-driven interaction anywhere in this codebase — there's hard-won history here worth reading first. This is a living skill: update it whenever a new design decision or correction comes out of a session, so it stays accurate instead of going stale.
---

# Portfolio design conventions

This captures how Dhruv actually wants this site built, learned the hard way over several
rounds of trying things and getting corrected. Read it before making visual or structural
changes here — it'll save both of you a few iterations.

## 1. Default to static and simple. Animation has to earn its place.

Every attempt at scroll-driven or floating motion in the hero got walked back, in this order:
a scroll-driven 3D car → a 3D table-of-people scene → a 3D phone that floated/bobbed/wobbled →
finally a **plain static DOM/CSS phone mockup** whose only motion is its screenshot swapping
on a `setInterval` timer, completely decoupled from scroll. See `src/components/sections/Hero.tsx`
for the current, settled version.

The lesson isn't "no 3D ever" — it's that the default should be the simplest thing that
communicates the idea, and motion/3D should be proposed as an option to confirm, not shipped
as the first draft. If you're about to add scroll-linked animation, a WebGL scene, or any kind
of float/bob/wobble loop, say so explicitly and let it be approved before building it — don't
assume it's wanted just because it'd look impressive.

WebGL specifically has bitten this project a few times here: perspective skew that only shows
up at certain viewport widths, a camera that needs explicit re-aiming after any transform
change, and a glossy-material lighting artifact that looked like a bug. None of that is wrong
to attempt, but budget for it, and prefer CSS/DOM solutions when they can do the job (they
usually can for a "mockup" or "showcase" visual).

## 2. Case studies are told step by step, not laid out as a grid

When a project gets a case study, the content should read like someone explaining the project
out loud — a numbered sequence (01, 02, 03...) where each step is one beat of the story, not an
unordered grid of "detail blocks" plus a separate screenshot gallery. Screenshots get woven into
the steps they actually support, not dumped in a strip beforehand.

Concretely, look at `src/components/sections/ReelCountCaseStudy.tsx` and
`src/components/sections/ZenZCaseStudy.tsx` for the current shape: a numbered step list
(`space-y-16`, a `border-t` divider, a small `0N` numeral, heading, body — screenshot alongside
where one genuinely supports that step, alternating sides, full-width text-only where it
doesn't). Reuse this shape for any new project case study rather than inventing a new layout.

## 3. Home page gets an overview; the full story lives on its own page

Every case study exists in two forms:

- **`<Project>CaseStudy.tsx`** — the full, numbered narrative. Lives only at `src/app/work/<slug>/page.tsx`.
- **`<Project>Overview.tsx`** — a short version for the home page (`src/app/page.tsx`): header,
  stats/CTA, a handful of screenshots (or all of them, if the project warrants it — Zen-Z's
  overview deliberately kept its full screenshot carousel even with a trimmed narrative), and a
  **"Full case study →"** link to the `/work/<slug>` page.

Don't inline the full narrative on the home page, and don't strip the overview down so far it
loses the project's visual proof — the balance is "enough to be interesting, with an obvious
way to read the rest."

## 4. Section headers: the "0N — Name" label goes *before* the big title, always

Every section leads with a small eyebrow label (`0N — Section Name`, `font-mono`/`uppercase`,
`text-accent`) immediately above its large display heading — never sandwiched between a title
and its subtitle. If you're adding a new section and find the eyebrow ends up anywhere but
directly above the big heading, that's a sign the layout drifted from the established pattern;
fix the order rather than leaving it.

## 5. Verify tech-stack and link claims against the real thing before writing them

This project's content has repeatedly needed fixing because a project's described stack didn't
match its actual code (Reel Count was described as Flutter/Dart everywhere — portfolio copy,
resume, even its own earlier README framing — when it's actually Kotlin + Jetpack Compose with
no Flutter in it at all). Before writing or repeating a claim about what a project is built
with, what its GitHub link is, or what its live stats are, check it against the actual repo /
current account / current deployment rather than copying forward whatever the last draft said.
Same goes for GitHub links (current account is `dhruv-7808`, not the old suspended `DHRUV7801`)
and any numbers pulled into marketing copy (download counts, etc. — cross-check against
`src/data/content.ts`'s `zenZ.stats`, which is the source of truth, rather than whatever a
resume or old draft happens to say).

If you don't have firm evidence for a skill or stack claim, say so and ask, rather than
guessing or leaving an old unverified claim in place — Dhruv checks these more carefully than
most clients would and has caught the same mistake recreated in multiple places before.

## 6. Keep this skill current

When a session produces a new design decision, a correction, or a "we tried X, it didn't work,
here's what we did instead" — add it here, in the same voice as the rest of this file (explain
the *why*, point at the real file rather than re-pasting code). This file is meant to get better
with use, not stay frozen at whatever it says today.
