import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "selangkahlabs",
    title: "SelangkahLabs",
    description:
      "My own SaaS for practising job skills, with 850+ case-based exercises in SQL, Python, AWS, AI and IELTS that are graded in the browser.",
    coverImage: "/images/projects/selangkahlabs.png",
    overview:
      "SelangkahLabs is a freemium learning platform I designed, built and run on my own. It covers 20+ topics in Indonesian and English, including AI engineering and forward deployed engineering tracks.",
    problem:
      "People moving into tech or AI roles need practice on realistic work cases, without installing anything or waiting for someone to mark their answers.",
    solution:
      "Learners run SQL and Python in the browser and get immediate feedback. Paid memberships work through QRIS and bank virtual accounts, and finished tracks earn a PDF certificate with a verification link.",
    architecture:
      "React and TypeScript frontend with a Node.js and Express API on PostgreSQL. It runs in Docker on a VPS behind Cloudflare, with off-site database backups to R2 and uptime monitoring.",
    techStack: [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Docker",
      "Cloudflare",
    ],
    challenges: [
      "Running and grading learners’ code directly in the browser",
      "Activating memberships automatically after local payment methods",
      "Keeping a production service reliable as a team of one",
    ],
    keyLearnings: [
      "Owning a product end to end, from content and pricing to backups",
      "Integrating Indonesian payment methods",
      "Keeping infrastructure small enough for one person to run",
    ],
    screenshots: [],
    githubLink: undefined,
    demoLink: "https://selangkahlabs.com",
    featured: true,
  },
  {
    slug: "trustevolve-ai",
    title: "TrustEvolveAI",
    description:
      "Open-source platform that evaluates LLM safety across seven categories before a model or prompt reaches production.",
    coverImage: "/images/projects/trustevolve.png",
    overview:
      "TrustEvolveAI brings automated testing to LLM applications. It checks prompt injection, jailbreaks, hallucination, toxicity, privacy leakage, bias and robustness. The evaluation workflow runs end to end, and the project is in active development.",
    problem:
      "Traditional software goes through unit tests, integration tests and security audits, but LLM applications often ship without comparable safety checks.",
    solution:
      "Teams connect a model provider, run evaluations and get a weighted safety score with pass, warning and fail thresholds. The platform compares OpenAI, Claude, Gemini and OpenRouter models, runs on a schedule, flags regressions and exports PDF, HTML or JSON reports.",
    architecture:
      "Next.js frontend and FastAPI backend on PostgreSQL, with Redis and ARQ workers running evaluations asynchronously. Everything runs through Docker Compose, with a GitHub Actions pipeline for linting, type checks and tests.",
    techStack: [
      "Python",
      "FastAPI",
      "Next.js",
      "PostgreSQL",
      "Redis",
      "DeepEval",
      "Presidio",
      "Docker",
    ],
    challenges: [
      "Scoring outputs that change from run to run",
      "Combining pattern matching with semantic analysis",
      "Running long evaluations without blocking the app",
    ],
    keyLearnings: [
      "Treating LLM safety as a repeatable test, not a one-time audit",
      "Detecting regressions between model versions",
      "Measuring faithfulness against reference answers",
    ],
    screenshots: [],
    githubLink: "https://github.com/fmuiin/trustevolveai",
    demoLink: undefined,
    featured: true,
  },
  {
    slug: "blips-life",
    title: "Blips Life",
    description:
      "End-to-end life reinsurance core system (insurtech) for Tugu Reasuransi Indonesia, covering underwriting, acceptance, claims, and premium and fund processing.",
    coverImage: "/images/projects/blips.png",
    overview:
      "Built and maintained Blips Life, Tugure’s core system for life reinsurance. It covers underwriting, treaty and facultative acceptance, direct and indirect business, claims, and premium and fund processing. I started on the backend and later took ownership of the frontend as well.",
    problem:
      "Claims and fund entry ran partly outside the system, which slowed claim processing, and heavy policy, premium and reporting pages took a long time to load.",
    solution:
      "Developed core backend modules for underwriting, claims and fund input so the whole claims and fund-entry process runs in-system, then built the Vue.js screens that 30+ staff use for that work every day. Claim processing time dropped by about 40%, heavy report and page loads by about 60%, and manual data-entry errors by about 50%.",
    architecture:
      "Laravel and Python services on PostgreSQL for business logic, policy, premium and reporting data, with a Vue.js frontend.",
    techStack: ["Laravel", "Python", "PostgreSQL", "Vue.js"],
    challenges: [
      "Modelling treaty and facultative reinsurance business in code",
      "Speeding up heavy policy, premium and reporting queries",
      "Taking over an existing frontend while keeping daily operations running",
    ],
    keyLearnings: [
      "Reinsurance domain modelling: treaties, facultative acceptance and claims",
      "PostgreSQL query optimisation for reporting-heavy workloads",
      "Owning both backend and frontend of a system used daily by operations staff",
    ],
    screenshots: [],
    githubLink: undefined,
    demoLink: undefined,
    featured: true,
  },
  {
    slug: "careerlift",
    title: "CareerLift",
    description:
      "Career development platform with AI-powered resume analysis, job matching, and personalized learning path recommendations.",
    coverImage: "/images/projects/careerlift.png",
    overview:
      "Created a comprehensive career development platform that helps professionals optimize their resumes, find matching opportunities, and build targeted skills.",
    problem:
      "Job seekers struggle to optimize their profiles for ATS systems and identify the right skill gaps to address for their target roles.",
    solution:
      "Developed an AI-powered platform that analyzes resumes against job descriptions, provides optimization suggestions, and recommends personalized learning paths.",
    architecture:
      "Next.js frontend with Laravel API backend, PostgreSQL database, Redis queues, and OpenAI integration for NLP processing.",
    techStack: ["Next.js", "Laravel", "PostgreSQL", "Redis", "OpenAI API", "AWS"],
    challenges: [
      "Parsing diverse resume formats accurately",
      "Building meaningful job-resume matching algorithms",
      "Creating personalized learning recommendations at scale",
    ],
    keyLearnings: [
      "NLP techniques for document analysis",
      "Recommendation system architecture",
      "Building user-centric AI features",
    ],
    screenshots: [],
    githubLink: undefined,
    demoLink: undefined,
    featured: true,
  },
  {
    slug: "wmedia-ticketing-system",
    title: "W.Media Ticketing System",
    description:
      "Enterprise event ticketing platform handling thousands of concurrent users with real-time seat selection and payment processing.",
    coverImage: "/images/projects/wmedia.png",
    overview:
      "Built a comprehensive ticketing system for W.Media that manages event registration, seat allocation, payment processing, and attendee check-in for large-scale technology conferences across Asia Pacific.",
    problem:
      "W.Media needed a scalable solution to handle ticket sales for multiple simultaneous events, supporting thousands of concurrent users during peak registration periods.",
    solution:
      "Designed and implemented a microservices-based ticketing platform with real-time seat availability, queue management, and integrated payment gateways.",
    architecture:
      "Microservices architecture with Laravel backend, Vue.js frontend, Redis for caching and queue management, PostgreSQL for data persistence, and AWS infrastructure.",
    techStack: ["Laravel", "Vue.js", "PostgreSQL", "Redis", "AWS", "Docker"],
    challenges: [
      "Handling race conditions during concurrent seat selection",
      "Implementing real-time availability updates across multiple browser sessions",
      "Scaling the payment processing pipeline for peak loads",
    ],
    keyLearnings: [
      "Optimistic locking patterns for concurrent resource allocation",
      "Event-driven architecture for real-time updates",
      "Load testing and capacity planning strategies",
    ],
    screenshots: [],
    githubLink: undefined,
    demoLink: undefined,
    featured: true,
  },
  {
    slug: "growthpedia",
    title: "GrowthPedia",
    description:
      "Knowledge management platform for growth teams with collaborative documentation, experiment tracking, and analytics dashboards.",
    coverImage: "/images/projects/growthpedia.png",
    overview:
      "Built a knowledge management system that helps growth teams document experiments, track results, and share learnings across the organization.",
    problem:
      "Growth teams lose institutional knowledge when experiments aren't properly documented and results aren't shared across teams.",
    solution:
      "Created a collaborative platform with structured experiment templates, automated result tracking, and searchable knowledge base.",
    architecture:
      "Laravel monolith with Vue.js SPA, MySQL database, Elasticsearch for full-text search, and S3 for file storage.",
    techStack: ["Laravel", "Vue.js", "MySQL", "Elasticsearch", "AWS S3", "Docker"],
    challenges: [
      "Designing flexible experiment templates",
      "Implementing full-text search across diverse content types",
      "Building real-time collaboration features",
    ],
    keyLearnings: [
      "Search engine integration patterns",
      "Collaborative editing architecture",
      "Metrics-driven product development",
    ],
    screenshots: [],
    githubLink: undefined,
    demoLink: undefined,
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
