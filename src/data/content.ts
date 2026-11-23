type StoryStep = {
  n: string;
  heading: string;
  body: string;
  image?: string;
};

export const profile = {
  name: "Dhruv Goyal",
  title: "Full-Stack Developer & Flutter",
  location: "Jaipur, Rajasthan",
  status: "Open to internships",
  email: "dhruvgm78@gmail.com",
  linkedin: "https://linkedin.com/in/dhruv-goyal-494991313",
  github: "https://github.com/dhruv-7808",
  leetcode: "https://leetcode.com/u/dhruv-78/",
  resumeUrl: "/resume/Dhruv_Goyal_Resume.pdf",
  heroSub:
    "Co-Founder & Design Head at Zen-Z. I design and build real products — from the app students use to the dashboard that runs it.",
  aboutIntro:
    "Co-Founder & Design Head at Zen-Z, designing and building real products — from the app students use to the dashboard that runs it. I'm a B.Tech CSE student at Jaipur National University (CGPA 9.0), mostly self-taught, and I build on my own outside Zen-Z too — Reel Count was designed and shipped solo in a week. Open to internships, based in Jaipur, Rajasthan.",
} as const;

export const leetcode = {
  url: "https://leetcode.com/u/dhruv-78/",
  totalSolved: 203,
  easy: 91,
  medium: 98,
  hard: 14,
  streakBadges: 4,
} as const;

export const skills = {
  languages: ["C", "C++", "Python", "Dart", "JavaScript", "SQL"],
  frontendMobile: ["HTML", "CSS", "JavaScript", "Flutter"],
  databases: ["MySQL"],
  tools: ["GitHub", "Netlify", "Figma", "Canva"],
  dataTools: ["Microsoft Excel", "Power BI", "Tableau"],
  core: ["Data Structures & Algorithms", "UI/UX Design"],
} as const;

export const stack = [
  {
    tool: "Figma",
    use: "Complete UI/UX design — every screen, end to end",
    projects: "Zen-Z, Zen-Z admin dashboard",
  },
  {
    tool: "Canva",
    use: "Marketing visuals and social content",
    projects: "zen-z.site, Zen-Z social",
  },
  {
    tool: "Kotlin & Jetpack Compose",
    use: "Native Android app development",
    projects: "Reel Count",
  },
  {
    tool: "HTML, CSS & JavaScript",
    use: "Frontend web development",
    projects: "SportX, zen-z.site",
  },
  {
    tool: "Next.js, Motion & Three.js",
    use: "This portfolio — 3D, animation, and interaction",
    projects: "dhruvgoyal's portfolio",
  },
  {
    tool: "C, C++, Python & SQL",
    use: "Data structures, algorithms, and backend logic",
    projects: "Coursework & self-study",
  },
] as const;

export const zenZ = {
  name: "Zen-Z",
  role: "Co-Founder & Design Head",
  tagline: "A table of new people, built by hand.",
  liveAt: "JNU Jaipur",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.campussocial.app",
  iosUrl: "https://zen-z-app.vercel.app/",
  siteUrl: "https://zen-z.site/",
  stats: [
    { value: "150+", label: "students in the first 2 days" },
    { value: "140K+", label: "views on Instagram" },
    { value: "100+", label: "downloads on Google Play" },
    { value: "15-20+", label: "meetup groups formed" },
  ],
  steps: [
    {
      n: "01",
      title: "Pick an activity",
      caption:
        "Cafés and dinners (free to book), movies, or games — box cricket, football, 8-ball pool, pickleball.",
      image: "/assets/zen-z/mobile-app-screenshots/01-discover-home.png",
    },
    {
      n: "02",
      title: "Choose a slot",
      caption: "One fixed weekly time to meet.",
      image: "/assets/zen-z/mobile-app-screenshots/02-pick-slot.png",
    },
    {
      n: "03",
      title: "Set a budget",
      caption: "Under ₹200, ₹200–400, or ₹400+ — matched with similar budgets.",
      image: "/assets/zen-z/mobile-app-screenshots/03-budget-range.png",
    },
    {
      n: "04",
      title: "Pick your group",
      caption: "Surprise me (mixed), women only, or men only.",
      image: "/assets/zen-z/mobile-app-screenshots/04-group-dynamic.png",
    },
    {
      n: "05",
      title: "Confirm the plan",
      caption: "Review your choices, bring a +1, and save your seat.",
      image: "/assets/zen-z/mobile-app-screenshots/05-confirm-plan.png",
    },
  ],
  appDetail: [
    {
      heading: "The problem",
      body: "Most meetup apps feel like dating apps — swipe, match, hope for the best. College students wanted something lower-pressure: a way to show up to a real plan with a small group, without the awkwardness of a one-on-one.",
    },
    {
      heading: "The approach",
      body: "Instead of algorithmic swiping, a quiz about tastes and opinions gets answered first. A real person on the team reads those answers and builds each table of 4-5 by hand — matched on vibe, not just availability.",
    },
    {
      heading: "Safety by design",
      body: "No photos are shown to other members before the plan, there are 18+ checks on every account, a one-tap report option, and automatic refunds if a group never forms. These constraints shaped the entire flow, not just a settings page.",
    },
    {
      heading: "The result",
      body: "150+ students in the first 2 days, 100+ downloads on Google Play, and 15-20+ real meetup groups formed by a team of 4-5 — with the admin side (see the dashboard case study) showing a 65% booked-to-paid conversion rate.",
    },
  ],
  siteDetail: [
    {
      heading: "Why a sticker-collage look",
      body: "Zen-Z is built by hand, so the site needed to feel hand-made too — not another clean SaaS template. The cream background, hand-drawn tape labels, and a circular \"built by hand\" stamp all push against the generic startup-site look.",
    },
    {
      heading: "An interactive headline",
      body: "The hero sentence — \"Spend [a café evening] with [4 people you haven't met]\" — is built as two pill-shaped, dropdown-styled inline selectors inside the sentence itself, so the copy reads like a real decision instead of static marketing text.",
    },
    {
      heading: "A playful signature",
      body: "A hand-drawn \"pull me ↓\" string hangs from the top of the page down to the Zen-Z mascot — a small, deliberately analog touch that matches the brand's whole \"built by hand\" premise.",
    },
  ],
  adminDetail: [
    {
      heading: "Why a manual matching board",
      body: "Zen-Z doesn't auto-match strangers — a teammate reads quiz answers and builds every table by hand. The admin dashboard exists to make that manual process fast: a drag-and-drop board groups the unmatched pool into tables of 4-5 for a given activity and slot.",
    },
    {
      heading: "Reading the funnel",
      body: "The analytics view exists to answer one question: where do people drop off? The booking funnel (Booked → Paid → Matched) showed a 65% paid-conversion rate and a 41% matched-conversion rate — real numbers the team uses to decide what to fix next, not vanity metrics.",
    },
    {
      heading: "Built for one person to run",
      body: "Pending reports, unmatched-needs-action counts, and payments-to-check are all surfaced on the dashboard home, so a single teammate can see what needs attention that day without digging through raw data.",
    },
  ],
  adminStats: [
    { value: "54", label: "bookings (all-time)" },
    { value: "65%", label: "paid conversion" },
    { value: "41%", label: "matched conversion" },
    { value: "5", label: "active groups formed" },
  ],
  adminScreens: [
    {
      title: "Dashboard overview",
      caption:
        "Bookings this week, groups formed, unmatched-needs-action, pending reports, payments to check.",
      image: "/assets/zen-z-admin/01-dashboard-overview.png",
    },
    {
      title: "Matching queue",
      caption:
        "Drag-and-drop board: activity + slot on one side, unmatched pool and groups of 4-5 on the other.",
      image: "/assets/zen-z-admin/02-matching-queue.png",
    },
    {
      title: "Analytics",
      caption:
        "Booking funnel (booked → paid → matched) and weekly bookings by activity type.",
      image: "/assets/zen-z-admin/03-analytics-funnel.png",
    },
  ],
  siteShots: [
    {
      title: "Landing hero",
      caption:
        "An interactive headline — \"Spend a café evening with 4 people you haven't met\" — plus a \"Live at JNU Jaipur\" badge, real app screenshots, and a hand-drawn \"pull me\" cord tied to the Zen-Z mascot.",
      image: "/assets/zen-z-site/01-hero.png",
    },
    {
      title: "Plans",
      caption:
        "\"What are you up for this week?\" — every plan type with its price: cafés and dinners free to book, movies from ₹126, and sports priced per table.",
      image: "/assets/zen-z-site/02-plans.png",
    },
  ],
  logo: "/assets/zen-z/logo/zen-z-logo-transparent.jpg",
} as const;

export const reelCount = {
  name: "Reel Count",
  tagline: "Digital wellbeing, built independently in one week.",
  built: "October 2026 · built in 1 week",
  stack: "Kotlin, Jetpack Compose",
  github: "https://github.com/dhruv-7808/reel-count",
  blurb:
    "Tracks screen time and reels/shorts watched across Instagram, YouTube, Facebook, and Snapchat. Daily limits, a color-changing counter, and a sound warning at the limit. Privacy-first — no login, no ads, no internet access, fully on-device.",
  previewImage: "/assets/reel-count/mobile-app-screenshots/01-dashboard-glance.png",
  steps: [
    {
      n: "01",
      heading: "The problem",
      body: "I was watching more reels than I wanted to admit. Most screen-time apps just show a number at the end of the day — I wanted something that interrupted the habit in the moment, not a report I'd ignore.",
    },
    {
      n: "02",
      heading: "Built solo, in a week",
      body: "Designed and built alone in October 2026, in a single week — from the first screen to a working app with daily limits, counters, and per-app settings.",
    },
    {
      n: "03",
      heading: "A dashboard that doesn't hide the number",
      body: "Screen time today and reels watched today, broken down per app — the first thing you see, not something you have to dig for.",
      image: "/assets/reel-count/mobile-app-screenshots/01-dashboard-glance.png",
    },
    {
      n: "04",
      heading: "A counter that escalates",
      body: "The on-screen counter changes color as you approach your limit — mint green, then amber, then red — and plays a sound once you cross it, so the warning is felt, not just read. History backs it up with a weekly bar chart.",
      image: "/assets/reel-count/mobile-app-screenshots/02-insights-history.png",
    },
    {
      n: "05",
      heading: "Limits you set, per app",
      body: "Daily time limit and daily reel limit toggles, per app — Instagram, YouTube, Facebook, and Snapchat each configured on their own.",
      image: "/assets/reel-count/mobile-app-screenshots/03-per-app-limit-sheet.png",
    },
    {
      n: "06",
      heading: "Privacy as a feature, not a footnote",
      body: "No login, no ads, no internet access at all. Every number — screen time, reel counts, limits — is calculated and stored entirely on-device.",
    },
  ] as StoryStep[],
} as const;

export const sportX = {
  name: "SportX",
  tagline: "Gear up. Show up. Win big.",
  stack: "HTML, CSS, JavaScript",
  liveUrl: "https://sportx78.netlify.app",
  github: "https://github.com/DHRUV7801/SportX",
  blurb: "A sports e-commerce learning project, deployed on Netlify.",
  caption:
    "Hero section: a bold \"Gear Up. Show Up. Win Big.\" headline over a bestseller product shot, with trust stats — 50K+ athletes, a 4.9★ average rating, and 200+ products.",
  detail: [
    {
      heading: "What this project was for",
      body: "Before Zen-Z, SportX was where I practiced core frontend fundamentals — layout, responsive design, and interaction — without a design system or framework to lean on.",
    },
    {
      heading: "What's on the page",
      body: "A full storefront flow: a hero with trust stats, a bestsellers product grid with ratings and discounts, and a testimonials section — built with plain HTML, CSS, and JavaScript, deployed on Netlify.",
    },
  ],
  image: "/assets/sportx/01-hero.png",
} as const;

export const workItems = [
  {
    slug: "zen-z",
    title: "Zen-Z app",
    role: "Co-Founder & Design Head · mobile app",
    year: "2026",
    overview:
      "The booking flow students use every week to get matched into a table of 4-5 for a café, dinner, movie, or game — designed end to end in Figma.",
    image: zenZ.steps[0].image,
    previewPosition: "50% 6%",
  },
  {
    slug: "zen-z-admin",
    title: "Zen-Z admin dashboard",
    role: "Design · matching board, moderation, payments queue",
    year: "2026",
    overview:
      "The internal tool the team uses to turn bookings into real tables by hand — a drag-and-drop matching queue plus live funnel analytics.",
    image: zenZ.adminScreens[0].image,
    previewPosition: "50% 0%",
  },
  {
    slug: "zen-z-site",
    title: "zen-z.site",
    role: "Marketing site · design & build",
    year: "2026",
    overview:
      "The public face of Zen-Z — a hand-built, sticker-collage landing page designed to feel as personal as the product it's selling.",
    image: zenZ.siteShots[0].image,
    previewPosition: "50% 0%",
  },
  {
    slug: "reel-count",
    title: "Reel Count",
    role: "Independent build · Flutter app",
    year: "2026",
    overview:
      "A fully offline digital-wellbeing app I designed and built alone in a week, to break my own reels-scrolling habit.",
    image: reelCount.previewImage,
    previewPosition: "50% 6%",
  },
  {
    slug: "sportx",
    title: "SportX",
    role: "Frontend learning project · e-commerce",
    year: "2025",
    overview:
      "An early frontend project — a sports e-commerce storefront built to practice vanilla HTML, CSS, and JavaScript.",
    image: sportX.image,
    previewPosition: "50% 0%",
  },
] as const;

export const timeline = [
  { date: "Jul 2026", event: "Started Zen-Z" },
  { date: "Aug 2026", event: "First commit: schema, app, and admin" },
  {
    date: "Sep 2026",
    event:
      "Launched on Google Play (150+ users in 2 days); pitched Zen-Z at a Shark Tank-style inter-college competition",
  },
  { date: "Oct 2026", event: "Built Reel Count independently in 1 week" },
  { date: "Now", event: "Running Zen-Z; looking for an internship" },
] as const;

export const alongTheWay = [
  "Pitched Zen-Z at a Shark Tank-style inter-college competition",
  "Hackathon experience across both frontend and backend tasks",
  "Designed the complete UI/UX for Zen-Z in Figma and Canva",
] as const;

export const education = {
  degree: "B.Tech in Computer Science and Engineering",
  school: "Jaipur National University, Jaipur",
  detail: "Expected 2028 · CGPA 9.0 (4 semesters completed)",
} as const;
