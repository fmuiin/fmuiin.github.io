// Everything the homepage says. Edit here; no component changes needed.
export interface Product {
  id: "tickets" | "apps" | "submit" | "openads" | "selangkah";
  name: string;
  url?: string;
  text: string;
  stack: string;
  highlight: string;
}

export const stats = [
  { value: "7+", label: "years building for the web" },
  { value: "1,000+", label: "registrations per W.Media event cycle" },
  { value: "80%", label: "shorter release cycle with CI/CD" },
];

export const teams = [
  "W.Media",
  "MNC Portal Indonesia",
  "Okezone",
  "SINDOnews",
  "Merry Riana Group",
  "Rynest Technology",
  "Dicoding",
  "DBS Foundation Coding Camp",
  "Bangkit Academy",
  "Glints",
];

export const tools = [
  "Laravel",
  "PHP",
  "Node.js",
  "Express",
  "React",
  "Vue.js",
  "TypeScript",
  "WordPress",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Docker",
  "AWS",
  "GitHub Actions",
];

export const products: Product[] = [
  {
    id: "tickets",
    name: "tickets.w.media",
    url: "https://tickets.w.media",
    text: "The ticketing platform behind W.Media’s events in Asia Pacific. It replaced a WordPress-based system with multi-tier tickets, dynamic pricing and automated Stripe payments.",
    stack: "Laravel, Vue.js, Redis, Stripe",
    highlight: "Registration 3x faster than before",
  },
  {
    id: "apps",
    name: "apps.w.media",
    url: "https://apps.w.media",
    text: "A progressive web app for event attendees: login, booking, agenda, chat, ratings and sponsor features. Ready to be packaged for iOS and Android.",
    stack: "React, PWA, Capacitor",
    highlight: "500+ attendees served per event",
  },
  {
    id: "submit",
    name: "submit.w.media",
    text: "An in-house awards submission system, built so the team no longer depends on paid plugins.",
    stack: "W.Media, internal product",
    highlight: "Replaces paid plugins",
  },
  {
    id: "openads",
    name: "OpenAds",
    text: "W.Media’s own ad server and dashboard, which took over from the Advanced Ads WordPress plugin.",
    stack: "W.Media, internal product",
    highlight: "In place of a WordPress plugin",
  },
  {
    id: "selangkah",
    name: "SelangkahLabs",
    url: "https://selangkahlabs.com",
    text: "My own product: a learning platform for practising SQL, Python, AI and IELTS in the browser, in Indonesian and English.",
    stack: "React, TypeScript, Express, Docker",
    highlight: "Designed, built and run solo",
  },
];

export const moreProjects = [
  {
    name: "Hi-Lite SINDOnews",
    category: "Media",
    summary: "A lightweight, scroll-based mobile news portal",
    detail:
      "Built from scratch at MNC Portal. Pages weigh about 60% less than the main site, and interest-based recommendations improved retention by about 15%.",
    stack: "PHP, JavaScript, machine learning",
  },
  {
    name: "TrustEvolveAI",
    category: "AI",
    summary: "Trust scoring for business partners and vendors",
    detail:
      "Businesses were checking partners by hand. This pipeline gathers data from several sources, scores the risk and explains it on a dashboard.",
    stack: "Laravel, React, Python, PostgreSQL, OpenAI API",
  },
  {
    name: "CareerLift",
    category: "AI",
    summary: "Résumé analysis, job matching and learning paths",
    detail:
      "Compares a résumé with a job description, suggests improvements and recommends what to learn next.",
    stack: "Next.js, Laravel, PostgreSQL, Redis, OpenAI API",
  },
  {
    name: "Reinsurance Management System",
    category: "Business",
    summary: "Treaties, claims and financial reporting",
    detail:
      "Moves complex reinsurance work off spreadsheets, with automated calculations, audit trails and regulatory reports.",
    stack: "Laravel, Vue.js, PostgreSQL, Redis, Docker",
  },
  {
    name: "GrowthPedia",
    category: "Business",
    summary: "A shared knowledge base for growth teams",
    detail:
      "Experiment templates, tracked results and full-text search, so lessons don’t disappear when a test ends.",
    stack: "Laravel, Vue.js, MySQL, Elasticsearch",
  },
  {
    name: "LSP Perasuransian Syariah",
    category: "Business",
    summary: "Certification for sharia insurance agents",
    detail:
      "Digital registration and exams, cutting manual processing by about 70% for batches of 100+ candidates.",
    stack: "Rynest Technology",
  },
  {
    name: "Qonstanta",
    category: "Education & health",
    summary: "Online tutoring with live classes",
    detail:
      "Video lessons and more than a million practice questions for 500+ active students.",
    stack: "Rynest Technology",
  },
  {
    name: "Kitamedicare",
    category: "Education & health",
    summary: "Clinic appointments and admin",
    detail:
      "Handled 200+ bookings a month and roughly halved the clinic’s admin workload.",
    stack: "Rynest Technology",
  },
  {
    name: "Blips Life",
    category: "Education & health",
    summary: "Healthy habits with accountability partners",
    detail:
      "A mobile app with social challenges and streaks that keep a routine going.",
    stack: "React Native, Laravel, MySQL, Firebase",
  },
];

export const jobs = [
  {
    period: "Mar 2023 – now",
    role: "Senior Software Engineer",
    company: "W.Media Global, Singapore (remote)",
    points: [
      "Lead three core products: the ticketing platform, the event app and custom WordPress plugins.",
      "Set up automated testing and deployment, taking releases from hours to minutes.",
    ],
  },
  {
    period: "Sep 2021 – Feb 2023",
    role: "Full-Stack Web Developer",
    company: "MNC Portal Indonesia, Jakarta",
    points: [
      "Maintained Okezone and SINDOnews, with tens of millions of monthly readers across 10+ sub-portals.",
      "Worked with the ads team on placement and scheduling across the portals.",
    ],
  },
  {
    period: "Oct 2020 – Aug 2021",
    role: "Web Developer",
    company: "Rynest Technology Indomedia, Depok",
    points: [
      "Delivered four client projects in education, certification and healthcare, all on time.",
    ],
  },
  {
    period: "Jul 2019 – Sep 2020",
    role: "Web Developer",
    company: "Merry Riana Group, Jakarta",
    points: [
      "Built 20+ landing pages that brought in thousands of leads for seminars and courses.",
      "Maintained six web platforms with uptime above 99%.",
    ],
  },
];

export const talks = [
  {
    title: "Coding Camp 2025 and 2026",
    text: "Full-stack instructor and back-end advisor, DBS Foundation and Dicoding",
  },
  {
    title: "Dicoding Bootcamp",
    text: "Contributor and mentor, batches 11 and 13",
  },
  {
    title: "Bangkit Academy 2024 and 2025",
    text: "Contributor to the Google-backed talent programme",
  },
  {
    title: "SMK/MAK Teacher Acceleration Scholarship",
    text: "Supported vocational school teachers, with Dicoding",
  },
  {
    title: "Glints ExpertClass",
    text: "Speaker: web development with Laravel from scratch",
  },
  {
    title: "Dicoding Expert Session 2024",
    text: "Speaker",
  },
  {
    title: "Remote Worker community",
    text: "Speaker: Laravel 9 CRUD APIs and faster databases with Redis",
  },
  {
    title: "Wired for Work 2.0",
    text: "Mentor for early-career developers",
  },
];

export const articles = [
  {
    title:
      "I Do Not Let AI Build Everything. Here Is How I Use Claude and Kiro Instead",
    text: "Give context, keep the scope small, and review every line.",
  },
  {
    title: "AI Turned My Brain Into a Wardrobe",
    text: "What it costs an engineer when every lane is open at once.",
  },
  {
    title: "AI Can Write Code. But Can You Build a SaaS?",
    text: "Why architecture, security and reliability still decide the outcome.",
  },
  {
    title:
      "Fixing N+1 Queries Is the Single Biggest Performance Win Most Teams Ignore",
    text: "A practical look at database performance in Laravel.",
  },
];
