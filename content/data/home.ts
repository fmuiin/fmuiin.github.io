// Everything the homepage says. Edit here; no component changes needed.
export interface Product {
  id: "selangkah" | "trustevolve" | "blips" | "arsata" | "tickets";
  name: string;
  url?: string;
  text: string;
  stack: string;
  highlight: string;
}

export const stats = [
  { value: "7+", label: "years building for the web" },
  { value: "1,500+", label: "registrations per W.Media event cycle" },
  { value: "80%", label: "shorter release cycle with CI/CD" },
];

export const teams = [
  "W.Media",
  "Arsata",
  "Tugu Reasuransi Indonesia",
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
  "Python",
  "TypeScript",
  "Node.js",
  "Express",
  "React",
  "Vue.js",
  "FastAPI",
  "OpenAI API",
  "Claude Code",
  "Laravel",
  "PHP",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Docker",
  "AWS",
  "Cloudflare",
  "GitHub Actions",
  "WhatsApp Business API",
  "WordPress",
];

export const products: Product[] = [
  {
    id: "selangkah",
    name: "SelangkahLabs",
    url: "https://selangkahlabs.com",
    text: "My own SaaS for job skills: 850+ case-based exercises in SQL, Python, AWS, AI and IELTS, with code that runs and is graded in the browser. It includes learning paths for AI engineering and forward deployed engineering.",
    stack: "React, TypeScript, Express, PostgreSQL, Docker, Cloudflare",
    highlight: "Designed, built and run solo",
  },
  {
    id: "trustevolve",
    name: "TrustEvolveAI",
    url: "https://github.com/fmuiin/trustevolveai",
    text: "An open-source platform that tests LLM safety before release: prompt injection, jailbreaks, hallucination, toxicity, privacy leakage, bias and robustness. It compares providers and flags regressions between model versions.",
    stack: "Python, FastAPI, Next.js, PostgreSQL, Redis, DeepEval",
    highlight: "Open source, in active development",
  },
  {
    id: "blips",
    name: "Blips Life",
    text: "The life reinsurance core system at Tugu Reasuransi Indonesia: underwriting, treaty and facultative acceptance, claims, and premium and fund processing. More than 30 staff use its claims and fund screens every day.",
    stack: "Laravel, Python, PostgreSQL, Vue.js",
    highlight: "Claims processed about 40% faster",
  },
  {
    id: "arsata",
    name: "PunyaIzin ERP and CRM",
    text: "The internal ERP for Arsata’s business-licensing unit, plus a CRM connected to WhatsApp for day-to-day work with customers. I designed the architecture and look after the infrastructure.",
    stack: "Laravel, MySQL, Reverb, WhatsApp Business API",
    highlight: "Architecture to operations",
  },
  {
    id: "tickets",
    name: "tickets.w.media",
    url: "https://tickets.w.media",
    text: "The ticketing platform behind W.Media’s events in Asia Pacific. It replaced a WordPress-based system with multi-tier tickets, dynamic pricing and automated Stripe payments.",
    stack: "Laravel, Vue.js, Redis, Stripe",
    highlight: "Registration 3x faster than before",
  },
];

export const moreProjects = [
  {
    name: "CareerLift",
    category: "AI",
    summary: "Résumé analysis, job matching and learning paths",
    detail:
      "Compares a résumé with a job description, suggests improvements and recommends what to learn next.",
    stack: "Next.js, Laravel, PostgreSQL, Redis, OpenAI API",
  },
  {
    name: "Hi-Lite SINDOnews",
    category: "Media",
    summary: "A lightweight, scroll-based mobile news portal",
    detail:
      "Built from scratch at MNC Portal. Pages weigh about 60% less than the main site, and interest-based recommendations improved retention by about 15%.",
    stack: "PHP, JavaScript, machine learning",
  },
  {
    name: "apps.w.media",
    category: "Media",
    summary: "A progressive web app for W.Media event attendees",
    detail:
      "Login, booking, agenda, chat, ratings and sponsor features for 500+ attendees per event. Ready to be packaged for iOS and Android.",
    stack: "React, PWA, Capacitor",
  },
  {
    name: "OpenAds",
    category: "Media",
    summary: "W.Media’s own ad server and dashboard",
    detail:
      "Took over from the Advanced Ads WordPress plugin, so campaigns and placements are managed in-house.",
    stack: "W.Media, internal product",
  },
  {
    name: "submit.w.media",
    category: "Media",
    summary: "An in-house awards submission system",
    detail: "Built so the team no longer depends on paid plugins.",
    stack: "W.Media, internal product",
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
];

// How I work with a team, each step backed by a real project
export const approach = [
  {
    title: "Learn how the work really runs",
    text: "I start with the people doing the job. At Tugu Reasuransi that meant learning treaties, facultative acceptance and claims well enough to model them in code.",
  },
  {
    title: "Build it into daily operations",
    text: "Software counts once people rely on it. For Arsata I designed an ERP and a CRM that works with WhatsApp, where the conversations with customers already happen.",
  },
  {
    title: "Run it, then teach it",
    text: "I stay for deployment, monitoring and cost, and I explain what I built. I have mentored developers through Dicoding, Bangkit and Coding Camp.",
  },
];

export const jobs = [
  {
    period: "Mar 2023 – now",
    role: "Senior Software Engineer",
    company: "W.Media Global, Singapore (remote)",
    points: [
      "Lead three core products: the ticketing platform, the event app and custom WordPress plugins, serving 1,500+ registrations per event cycle.",
      "Set up CI/CD with GitHub Actions and Docker-based environments, taking releases from hours to minutes.",
      "Built the event app that improved attendee experience by about 20% compared with events without it, based on event feedback.",
    ],
  },
  {
    period: "Sep 2026 – now",
    role: "Solution Architect (project-based)",
    company: "Arsata, Jakarta (hybrid)",
    points: [
      "Act as head of IT for two business units: PunyaIzin, a business-licensing service, and TerraRoyal, an architecture studio.",
      "Architected PunyaIzin’s internal ERP and a CRM integrated with the WhatsApp Business API.",
      "Moved the ERP from managed hosting to a self-managed server, lowering the monthly cost, and run the infrastructure for about 15 company domains.",
    ],
  },
  {
    period: "Aug 2024 – Jul 2026",
    role: "Full-Stack Engineer (part-time contract)",
    company: "Tugu Reasuransi Indonesia, Jakarta (hybrid)",
    points: [
      "Built Blips Life, the company’s life reinsurance core system, starting on the back end and later owning the front end too.",
      "Cut claim processing time by about 40% and heavy report load times by about 60%.",
      "Delivered claims and fund input screens used daily by 30+ staff, reducing manual data-entry errors by about 50%.",
    ],
  },
  {
    period: "Sep 2021 – Feb 2023",
    role: "Full-Stack Web Developer",
    company: "MNC Portal Indonesia, Jakarta",
    points: [
      "Maintained Okezone and SINDOnews, with tens of millions of monthly readers across 10+ sub-portals.",
      "Built Hi-Lite SINDOnews with AI/ML-powered article recommendations that improved user retention by about 15%.",
      "Worked with the ads team on placement and scheduling across the portals.",
    ],
  },
  {
    period: "Oct 2020 – Aug 2021",
    role: "Web Developer",
    company: "Rynest Technology Indonesia, Depok",
    points: [
      "Delivered four client projects in education, certification and healthcare, all on time.",
    ],
  },
  {
    period: "Mar 2019 – Sep 2020",
    role: "Web Developer",
    company: "Merry Riana Group, Jakarta",
    points: [
      "Built 20+ landing pages for campaigns that contributed to 40,000+ student enrolments.",
      "Maintained 6+ web platforms with uptime above 99%.",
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
