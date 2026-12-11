export type SectionId = "home" | "about" | "skills" | "portfolio" | "contact";

export type NavItem = {
  label: string;
  sectionId: SectionId;
};

export type Experience = {
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: readonly string[];
};

export type SkillCategory = {
  title: string;
  description: string;
  skills: readonly string[];
};

export type Project = {
  slug: string;
  context: string;
  highlights: readonly string[];
  prdUrl?: string;
  requirements?: {
    summary: string;
    priorities: readonly string[];
  };
  title: string;
  description: string;
  image: { src: string; alt: string };
  liveUrl: string;
  repositoryUrl: string;
  technologies: readonly string[];
};

export const navigation: readonly NavItem[] = [
  { label: "Home", sectionId: "home" },
  { label: "About", sectionId: "about" },
  { label: "Skills", sectionId: "skills" },
  { label: "Projects", sectionId: "portfolio" },
  { label: "Contact", sectionId: "contact" },
];

export const experiences: readonly Experience[] = [
  {
    role: "AI Developer Intern",
    organization: "KodeHauz",
    period: "June 2026 – Present",
    summary:
      "Build Python and LangChain agent workflows that integrate knowledge graph retrieval and checkpointing. Reduced LLM token consumption by approximately 30% in development, as measured with LangSmith. Also build Next.js application features and maintain pytest coverage for agents, tools, and APIs.",
    highlights: ["Python", "LangChain", "LangSmith", "Next.js", "pytest"],
  },
  {
    role: "Systems & Network Engineering Intern",
    organization: "Galaxy Backbone",
    period: "May 2026 – October 2026",
    summary:
      "Co-authored 100+ High-Level Designs and Bills of Quantities for enterprise eLTE, fibre-optic, and leased-line connectivity. Conducted five technical site pre-surveys and contributed to Linux server infrastructure planning.",
    highlights: ["Network design", "Technical documentation", "Site surveys", "Linux"],
  },
  {
    role: "Lead AI Developer (KodeCamp 6.0 Finalist)",
    organization: "KodeCamp Bootcamp Finale Phase",
    period: "2026",
    summary:
      "Led the AI architecture for KodeBuddy AI, a full-stack retrieval-augmented learning assistant built with FastAPI, LangGraph, and pgvector embeddings with enrollment-scoped access control.",
    highlights: ["FastAPI", "LangGraph", "RAG", "pgvector"],
  },
  {
    role: "Coursera IoT Specialization",
    organization: "Coursera",
    period: "2026",
    summary:
      "Completed a comprehensive Internet of Things specialization spanning connected sensors, edge architectures, and cloud data pipelines that connect hardware telemetry to full-stack applications.",
    highlights: ["IoT", "Edge systems", "Cloud pipelines"],
  },
  {
    role: "Frontend Web Developer Intern",
    organization: "Genesys Tech Hub",
    period: "October 2022 – July 2023",
    summary:
      "Built responsive React interfaces, integrated APIs, and implemented state management for a learning management system with designers and backend developers.",
    highlights: ["React", "API integration", "State management"],
  },
];

export const education = {
  institution: "Ahmadu Bello University, Zaria",
  degree: "B.Eng. in Computer Engineering",
  expectedGraduation: "November 2027",
  academicStanding: "4.69/5.00 CGPA (First Class standing)",
};

export const certifications = [
  "AI for Developers (KodeCamp)",
  "Developing Back-End Apps with Node.js and Express (IBM / Coursera)",
  "Advanced Relational Database and SQL (Coursera)",
  "Node.js & MongoDB: Developing Back-end Database Applications (IBM / Coursera)",
] as const;

export const skillCategories: readonly SkillCategory[] = [
  {
    title: "AI & Observability",
    description: "Agent workflows, retrieval, and observability for LLM applications.",
    skills: [
      "LangChain", "LangGraph", "LangSmith", "Mastra", "RAG", "Agentic AI",
      "Context engineering", "Tool calling", "Knowledge graphs", "Scikit-learn",
      "Prompt & guardrail engineering",
    ],
  },
  {
    title: "Frontend Engineering",
    description: "Web and mobile interfaces, forms, and application state.",
    skills: [
      "JavaScript", "TypeScript", "React", "Next.js", "React Native",
      "Tailwind CSS", "Material UI", "Redux Toolkit", "React Hook Form",
    ],
  },
  {
    title: "Backend Engineering & Security",
    description: "APIs, asynchronous services, authentication, and authorization.",
    skills: [
      "Python", "FastAPI", "Node.js", "Express.js", "REST APIs", "SQLAlchemy",
      "Pydantic", "AsyncIO", "JWT", "OAuth 2.0", "RBAC",
      "Resource-level authorization",
    ],
  },
  {
    title: "Databases & Infrastructure",
    description: "Relational, document, graph, and vector data stores.",
    skills: [
      "SQL", "PostgreSQL", "MongoDB", "Neo4j", "Redis", "pgvector",
      "ChromaDB", "FAISS", "Pinecone", "Linux", "IoT systems & sensors",
      "Network infrastructure",
    ],
  },
  {
    title: "Testing & Developer Tools",
    description: "Automated testing, code checks, migrations, and containers.",
    skills: [
      "pytest", "Playwright", "Ruff", "Flake8", "Biome", "Git", "GitHub",
      "Docker", "Docker Compose", "Alembic",
    ],
  },
  {
    title: "Leadership & Collaboration",
    description: "Clear technical direction across people, products, and constraints.",
    skills: [
      "AI team coordination", "Technical documentation", "Cross-functional collaboration",
      "Analytical problem-solving", "Agile iteration", "Stakeholder communication",
    ],
  },
];

export const projects: readonly Project[] = [
  {
    title: "Zentixo",
    slug: "zentixo",
    context: "I built Zentixo because entering every transaction by hand made it hard to track my spending consistently. I wanted to see how my spending compared with my budgets and what I had coming up while there was still time to adjust.",
    highlights: [
      "Built support for multi-currency transactions, shared budgets, savings goals, recurring transactions, and financial analytics.",
      "Built a conversational agent with 12 structured tools, streaming responses, persistent conversations, model fallback, and user confirmation before destructive actions.",
      "Designed for monetary precision and safe retries of recurring transactions. Added receipt and statement extraction with editable drafts and explicit consent for AI features.",
    ],
    requirements: {
      summary: "Make it easier to record spending and understand how the month is going.",
      priorities: [
        "Let people record income and expenses through forms, chat, voice, receipts, and statement imports.",
        "Connect spending to budgets, savings goals, and recurring entries, with support for multiple currencies and shared budgets.",
        "Require consent for AI processing, keep extracted records editable before saving, and ask for confirmation before destructive assistant actions.",
      ],
    },
    description:
      "An AI-powered personal finance platform in development for multi-currency transactions, shared budgets, savings goals, and financial analytics. Its conversational agent uses 12 structured tools and asks for confirmation before destructive actions.",
    image: { src: "/images/zentixo.webp", alt: "Zentixo application preview" },
    liveUrl: "https://zentixo.vercel.app/",
    repositoryUrl: "https://github.com/Anyadiegwu/zentixo",
    technologies: [
      "Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL",
      "LangChain", "LangGraph", "SQLAlchemy", "Docker",
    ],
  },
  {
    title: "SwiftIT",
    slug: "swiftit",
    context: "I built SwiftIT because applying for jobs meant entering the same details across applications and re-explaining my background whenever I asked a chatbot for help. I wanted to capture my experience and preferences once and reuse that context when preparing applications.",
    highlights: [
      "Built a multi-step onboarding flow and a CV analysis pipeline that turns unstructured documents into validated applicant profiles for review before saving.",
      "Built document-aware chat with persistent conversations and applicant-specific context, with a fallback from Gemini to OpenRouter.",
      "Scoped database access to individual applicants and added automated backend and Playwright tests.",
    ],
    requirements: {
      summary: "Capture an applicant profile once and use it to tailor job application help across conversations.",
      priorities: [
        "Offer optional CV import in a guided onboarding flow and let applicants review and correct extracted information before saving it.",
        "Use the applicant's profile and attached documents to tailor help with CVs, cover letters, and interview preparation.",
        "Keep past conversations available to resume and use a fallback provider if the primary model fails.",
      ],
    },
    description:
      "An AI-powered job application assistant with a working MVP. It turns CVs into structured applicant profiles for user review and provides document-aware chat with persistent conversations.",
    image: { src: "/images/swiftit.webp", alt: "SwiftIT application preview" },
    liveUrl: "https://swift-it-six.vercel.app/",
    repositoryUrl: "https://github.com/Anyadiegwu/SwiftIT",
    technologies: [
      "Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL",
      "SQLAlchemy", "Pydantic", "Docker",
    ],
  },
  {
    title: "Spotify Clone",
    slug: "spotify-clone",
    context: "I built this project to learn how to integrate third-party services into an application.",
    highlights: [
      "Used the Spotify Web API to connect the React interface to Spotify.",
      "Built the player around Spotify authorization and playback through an active Spotify device.",
    ],
    description:
      "A Spotify-inspired music player powered by the Spotify Web API, with authorization-aware access and playback through an active Spotify device.",
    image: {
      src: "/images/spotify.webp",
      alt: "Spotify-inspired music player interface",
    },
    liveUrl: "https://a-spotify-clone.vercel.app/",
    repositoryUrl: "https://github.com/Anyadiegwu/a-spotify-clone",
    technologies: ["React", "JavaScript", "Spotify API"],
  },
];
