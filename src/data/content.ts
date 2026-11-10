export const profile = {
  name: "Dhruv Goyal",
  title: "Flutter & Frontend Developer",
  location: "Jaipur, Rajasthan",
  status: "Open to internships",
  email: "dhruvgm78@gmail.com",
  linkedin: "https://linkedin.com/in/dhruv-goyal-494991313",
  github: "https://github.com/DHRUV7801",
  resumeUrl: "/resume/Dhruv_Goyal_Resume.pdf",
  heroHeadline:
    "I designed Zen-Z's entire UI/UX: a live campus app used by real students.",
  heroSub:
    "Co-Founder & Design Head at Zen-Z. I design and build real products — from the app students use to the dashboard that runs it.",
} as const;

export const skills = {
  languages: ["C", "C++", "Python", "Dart", "JavaScript", "SQL"],
  frontendMobile: ["HTML", "CSS", "JavaScript", "Flutter"],
  databases: ["MySQL"],
  tools: ["GitHub", "Netlify", "Figma", "Canva"],
  dataTools: ["Microsoft Excel", "Power BI", "Tableau"],
  core: ["Data Structures & Algorithms", "UI/UX Design"],
} as const;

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
    { title: "Landing hero", image: "/assets/zen-z-site/01-hero.png" },
    { title: "Plans", image: "/assets/zen-z-site/02-plans.png" },
  ],
  logo: "/assets/zen-z/logo/zen-z-logo-transparent.jpg",
} as const;

export const reelCount = {
  name: "Reel Count",
  tagline: "Digital wellbeing, built independently in one week.",
  built: "October 2026 · built in 1 week",
  stack: "Flutter, Dart",
  github: "https://github.com/DHRUV7801/app",
  blurb:
    "Tracks screen time and reels/shorts watched across Instagram, YouTube, Facebook, and Snapchat. Daily limits, a color-changing counter, and a sound warning at the limit. Privacy-first — no login, no ads, no internet access, fully on-device.",
  screens: [
    {
      title: "Dashboard at a glance",
      caption: "Screen time today and reels watched today, per-app breakdown.",
      image: "/assets/reel-count/mobile-app-screenshots/01-dashboard-glance.png",
    },
    {
      title: "Screen time history",
      caption: "Weekly bar chart plus a per-app breakdown for the selected day.",
      image: "/assets/reel-count/mobile-app-screenshots/02-insights-history.png",
    },
    {
      title: "Per-app limits",
      caption: "Daily time limit and daily reel limit toggles, per app.",
      image: "/assets/reel-count/mobile-app-screenshots/03-per-app-limit-sheet.png",
    },
  ],
} as const;

export const sportX = {
  name: "SportX",
  tagline: "Gear up. Show up. Win big.",
  stack: "HTML, CSS, JavaScript",
  liveUrl: "https://sportx78.netlify.app",
  github: "https://github.com/DHRUV7801/SportX",
  blurb: "A sports e-commerce learning project, deployed on Netlify.",
  image: "/assets/sportx/01-hero.png",
} as const;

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
