import type { Project } from "@/types";

export const projects: Project[] = [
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
    slug: "trustevolve-ai",
    title: "TrustEvolveAI",
    description:
      "AI-powered trust scoring platform that analyzes business relationships and provides intelligent risk assessment recommendations.",
    coverImage: "/images/projects/trustevolve.png",
    overview:
      "Developed an AI-driven platform that evaluates trust metrics in business relationships using machine learning models and natural language processing.",
    problem:
      "Businesses needed an automated way to assess and monitor trustworthiness of their partners and vendors without manual due diligence for every transaction.",
    solution:
      "Built an AI pipeline that aggregates data from multiple sources, applies ML models for risk scoring, and provides actionable insights through an intuitive dashboard.",
    architecture:
      "Monolithic Laravel application with Python ML microservice, PostgreSQL database, Redis caching, and React dashboard.",
    techStack: [
      "Laravel",
      "React",
      "Python",
      "PostgreSQL",
      "Redis",
      "OpenAI API",
    ],
    challenges: [
      "Integrating multiple data sources with varying reliability",
      "Building explainable AI models for compliance requirements",
      "Optimizing ML inference for real-time scoring",
    ],
    keyLearnings: [
      "Prompt engineering for structured data extraction",
      "Building hybrid AI systems combining rules and ML",
      "Data pipeline architecture for ML applications",
    ],
    screenshots: [],
    githubLink: "https://github.com/fmuiin/trustevolve-ai",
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
    githubLink: "https://github.com/fmuiin/careerlift",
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
];

export const featuredProjects = projects.filter((p) => p.featured);
