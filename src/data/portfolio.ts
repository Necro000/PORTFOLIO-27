export type ProjectCategory =
  | "All"
  | "Full-Stack"
  | "AI & Security"
  | "Web"
  | "Automation";

export interface ArchitectureStep {
  step: string;
  label: string;
  detail: string;
}

export interface FlagshipProject {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, "All">;
  badge: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  videoUrl?: string;
  videoPoster?: string;
  previewImage?: string;
  previewKind: "image" | "ss-building" | "naukri-rag" | "code-review" | "video-engine";
  accent: "amber" | "cyan" | "emerald";
  architectureSteps: ArchitectureStep[];
}

export interface CompactProject {
  id: string;
  title: string;
  subtitle: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  accent: "amber" | "cyan" | "emerald";
  skills: string[];
}

export interface TimelineItem {
  id: string;
  type: "experience" | "freelance" | "certification" | "education";
  title: string;
  organization: string;
  period: string;
  badge?: string;
  details: string[];
}

export const PROFILE = {
  name: "Sohit Kumar",
  monogram: "SK",
  handle: "Necro000",
  role: "Full-Stack Developer • AI & Web",
  subtitle: "Software Engineer | Full-Stack Web & Agentic AI Developer",
  headline: "I build full-stack web apps & agentic AI systems that ship.",
  location: "Dhilwan, Kapurthala, Punjab, India",
  availability: "OPEN TO WORK • IMMEDIATE JOINER",
  relocation: "Open to Remote • Hybrid • Relocation",
  email: "sohit8844@gmail.com",
  linkedin: "https://linkedin.com/in/sohit-kumar-758b1b384",
  github: "https://github.com/Necro000",
  resumeUrl: "/Sohit_Kumar_Resume_ATS.pdf",
  photoUrl: "/images/sohit-photo.jpg",
  bio: "MCA graduate (8.67 CGPA) and IIT Roorkee (iHUB Divyasampark) Agentic Systems trainee who ships full-stack web platforms (Next.js, React, TypeScript, Node.js, PostgreSQL) and autonomous AI workflows (Python, LangGraph, RAG, FastAPI, MCP). Experienced in real UK client delivery, multi-layer ML security systems, cloud storage engineering, and automated UI motion pipelines.",
  heroMetrics: [
    { label: "IIT Roorkee", value: "Agentic AI", accent: "cyan" as const },
    { label: "MCA CGPA", value: "8.67", accent: "amber" as const },
    { label: "Deployed Apps", value: "9+ Live", accent: "emerald" as const },
    { label: "Chess Champ", value: "1st Place", accent: "amber" as const },
  ],
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "AI & Security",
  "Web",
  "Automation",
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "ss-building-services",
    title: "SS Building Services Luton Ltd",
    shortTitle: "SS Building Luton",
    category: "Web",
    badge: "Live UK Client",
    summary:
      "End-to-end production website delivered for a UK home extensions, loft conversions & refurbishment contractor in Luton, Bedfordshire.",
    highlights: [
      "Responsive desktop (1440px) and mobile (390px) layout built for fast client conversion.",
      "Conversion-focused dark amber visual system tailored to a UK construction brand.",
      "Real project gallery showcase with structured quote/callback inquiry flow.",
      "Complete SEO metadata and production deployment for live client traffic.",
    ],
    metrics: [
      { label: "Client", value: "UK Live" },
      { label: "Desktop", value: "1440px" },
      { label: "Mobile", value: "390px" },
    ],
    stack: ["React", "Vite", "Tailwind CSS", "TypeScript", "Google Antigravity"],
    liveUrl: "https://ssbuildingserviceslutonltd.co.uk",
    videoUrl: "/videos/ss-building-showcase.mp4",
    videoPoster: "/images/projects/ss-building.png",
    previewImage: "/images/projects/ss-building.png",
    previewKind: "image",
    accent: "amber",
    architectureSteps: [
      { step: "01", label: "Client Brief", detail: "Scope, services & UK brand direction" },
      { step: "02", label: "Component System", detail: "Modular React + TypeScript sections" },
      { step: "03", label: "Responsive UI & SEO", detail: "1440px desktop, 390px mobile & metadata" },
      { step: "04", label: "Quote Flow", detail: "Callback & project inquiry conversion" },
      { step: "05", label: "Production Launch", detail: "Live custom .co.uk domain delivery" },
    ],
  },
  {
    id: "orbit-storage",
    title: "Orbit — Cloud File Storage Platform",
    shortTitle: "Orbit Cloud",
    category: "Full-Stack",
    badge: "Distributed Monorepo",
    summary:
      "Production-grade cloud storage platform supporting direct-to-S3 multipart uploads, nested folders, RBAC ACL sharing (Viewer/Editor), and expiring password-protected links.",
    highlights: [
      "Direct-to-S3 multipart upload pipeline with nested folder hierarchies.",
      "RBAC ACL sharing (Viewer/Editor) and expiring password-protected share links.",
      "10-version file history with atomic revert and 30-day soft-delete trash auto-purge.",
      "Async thumbnail generation orchestrated with Redis, BullMQ, and Sharp workers.",
    ],
    metrics: [
      { label: "History", value: "10 Versions" },
      { label: "Trash Policy", value: "30-Day Purge" },
      { label: "Workers", value: "BullMQ + Sharp" },
    ],
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "AWS S3",
      "Docker",
    ],
    liveUrl: "https://orbit-web-ivory.vercel.app",
    githubUrl: "https://github.com/Necro000/Orbit",
    previewImage: "/images/projects/orbit-dashboard.png",
    previewKind: "image",
    accent: "cyan",
    architectureSteps: [
      { step: "01", label: "Next.js Client", detail: "React 19 UI, folder tree & share modals" },
      { step: "02", label: "Express API + ACL", detail: "JWT auth, RBAC Viewer/Editor checks" },
      { step: "03", label: "Postgres + S3", detail: "Metadata, 10-version history & multipart S3" },
      { step: "04", label: "BullMQ Workers", detail: "Redis queue + async Sharp thumbnails" },
    ],
  },
  {
    id: "ai-phishing-detection",
    title: "AI Phishing Detection Platform",
    shortTitle: "AI Phishing Scanner",
    category: "AI & Security",
    badge: "91.06% Acc • <1.5ms",
    summary:
      "Multi-layer URL & email threat scanner built during Innovexis internship combining lexical heuristics, tiered VirusTotal caching (15m/24h), SSRF protection, and an in-process ML model.",
    highlights: [
      "91.06% accuracy and 94.81% recall trained across 235k+ real-world URLs.",
      "Sub-1.5ms in-process ML inference latency with SSRF guardrails.",
      "Tiered VirusTotal caching (15m hot / 24h safe) to protect API quotas.",
      "Supabase Row-Level Security (RLS) isolating user scan logs cleanly.",
    ],
    metrics: [
      { label: "Accuracy", value: "91.06%" },
      { label: "Recall", value: "94.81%" },
      { label: "Latency", value: "<1.5 ms" },
      { label: "Dataset", value: "235k+ URLs" },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Python",
      "ML",
      "VirusTotal API",
      "Supabase RLS",
      "REST API",
    ],
    liveUrl: "https://ai-phishing-detection-platform-rouge.vercel.app",
    githubUrl: "https://github.com/Necro000/AI-Phishing-Detection-Platform",
    previewImage: "/images/projects/ai-phishing-dashboard.png",
    previewKind: "image",
    accent: "emerald",
    architectureSteps: [
      { step: "01", label: "URL / Email Input", detail: "User submission via Next.js dashboard" },
      { step: "02", label: "SSRF & Heuristics", detail: "Private-IP guard + lexical feature checks" },
      { step: "03", label: "Tiered VT Cache", detail: "15m / 24h cache before external lookups" },
      { step: "04", label: "In-Process ML", detail: "Fast inference (<1.5ms) on 235k+ features" },
      { step: "05", label: "Threat Verdict", detail: "Confidence score stored via Supabase RLS" },
    ],
  },
  {
    id: "naukri-support-rag",
    title: "Naukri-Support — Agentic RAG + MCP Server",
    shortTitle: "Naukri-Support RAG",
    category: "AI & Security",
    badge: "LangGraph + MCP",
    summary:
      "Employer-support Agentic RAG system orchestrated with LangGraph and all-MiniLM-L6-v2 embeddings, featuring strict PII masking, prompt-injection defense, and dual REST + MCP exposure.",
    highlights: [
      "Calibrated cosine similarity threshold of 0.4296 with ungrounded-query refusal.",
      "Pre-retrieval PII masking and prompt-injection defense layers.",
      "Stateful LangGraph workflow backed by SQLite checkpointing.",
      "Dual interface exposing both FastAPI REST endpoints and an MCP server with retries & timeouts.",
    ],
    metrics: [
      { label: "Threshold", value: "0.4296" },
      { label: "Protocol", value: "REST + MCP" },
      { label: "Safety", value: "PII + Guard" },
    ],
    stack: [
      "Python",
      "LangGraph",
      "FastAPI",
      "MCP",
      "SentenceTransformers",
      "SQLite",
    ],
    liveUrl: "https://naukri-support.vercel.app",
    githubUrl: "https://github.com/Necro000/Naukri-Support",
    previewKind: "naukri-rag",
    accent: "cyan",
    architectureSteps: [
      { step: "01", label: "User Query", detail: "Employer question via web or MCP client" },
      { step: "02", label: "PII & Injection Guard", detail: "Redacts sensitive tokens & blocks jailbreaks" },
      { step: "03", label: "MiniLM-L6-v2 RAG", detail: "Vector search with 0.4296 cosine cutoff" },
      { step: "04", label: "LangGraph State", detail: "SQLite checkpointing, retries & refusal" },
      { step: "05", label: "FastAPI & MCP", detail: "Grounded response over REST & MCP tools" },
    ],
  },
  {
    id: "ai-code-review",
    title: "AI Code Review Assistant",
    shortTitle: "AI Code Review",
    category: "Full-Stack",
    badge: "Multi-LLM + Realtime",
    summary:
      "Automated PR review & static analysis platform combining ESLint, Pylint, Checkstyle, and Cppcheck with Gemini/Groq LLM line-level refactoring and collaborative Socket.io rooms.",
    highlights: [
      "Multi-language static analysis across JS/TS, Python, Java, and C++.",
      "Automated 0–100 code quality scoring with Recharts analytics dashboards.",
      "Line-level refactoring suggestions powered by Gemini and Groq LLMs.",
      "GitHub OAuth 2.0, PostgreSQL + Prisma ORM, real-time Socket.io rooms, Dockerized.",
    ],
    metrics: [
      { label: "Scoring", value: "0–100" },
      { label: "Analyzers", value: "4 Languages" },
      { label: "Collab", value: "Socket.io" },
    ],
    stack: [
      "React 19",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Socket.io",
      "Gemini & Groq",
      "Docker",
    ],
    liveUrl: "https://ai-code-review-assistant-lyart-kappa.vercel.app",
    githubUrl: "https://github.com/Necro000/Ai-Code-Review-Assistant",
    previewImage: "/images/projects/ai-code-review.png",
    previewKind: "image",
    accent: "amber",
    architectureSteps: [
      { step: "01", label: "GitHub OAuth PR", detail: "Authenticate & ingest pull request diff" },
      { step: "02", label: "Static Analyzers", detail: "ESLint, Pylint, Checkstyle & Cppcheck" },
      { step: "03", label: "Multi-LLM Engine", detail: "Gemini & Groq line-level refactors" },
      { step: "04", label: "0–100 Score", detail: "Aggregate metrics persisted via Prisma" },
      { step: "05", label: "Socket.io Room", detail: "Live collaborative code review sync" },
    ],
  },
  {
    id: "url-video-engine",
    title: "Zero-Cost URL → UI Animation Video Engine",
    shortTitle: "URL → Video Engine",
    category: "Automation",
    badge: "Built in Code",
    summary:
      "Automated marketing pipeline that accepts any deployed URL, scouts Desktop (1440px) & Mobile (390px) views via Playwright, extracts brand colors/KPIs/real DOM cards, renders 3D Remotion animations, synthesizes -14 LUFS procedural SFX, and exports 16:9 + 4:5 LinkedIn showcase videos via GitHub Actions at ₹0 cost.",
    highlights: [
      "Playwright scout automatically captures Desktop (1440px) and Mobile (390px) DOM assets.",
      "Extracts real brand palette, KPIs, and UI cards directly into Remotion compositions.",
      "Procedural Python + NumPy audio DSP normalized cleanly to -14 LUFS.",
      "Automated QA contact sheet and dual 16:9 + 4:5 MP4 exports via GitHub Actions at ₹0 cost.",
    ],
    metrics: [
      { label: "Cost", value: "₹0 / Run" },
      { label: "Audio", value: "-14 LUFS" },
      { label: "Exports", value: "16:9 + 4:5" },
    ],
    stack: [
      "React",
      "TypeScript",
      "Remotion",
      "Playwright",
      "Python + NumPy",
      "FFmpeg",
      "GitHub Actions",
    ],
    previewKind: "video-engine",
    accent: "emerald",
    architectureSteps: [
      { step: "01", label: "Live URL Input", detail: "Target any deployed web application" },
      { step: "02", label: "Playwright Scout", detail: "Extract 1440px/390px DOM, colors & KPIs" },
      { step: "03", label: "Remotion Engine", detail: "Render choreographed 3D UI animations" },
      { step: "04", label: "Python Audio DSP", detail: "Synthesize & master -14 LUFS SFX" },
      { step: "05", label: "Dual MP4 Export", detail: "QA sheet + 16:9 & 4:5 videos via CI" },
    ],
  },
];

export const MORE_PROJECTS: CompactProject[] = [
  {
    id: "rupeeradar",
    title: "RupeeRadar",
    subtitle: "UPI spend tracker powered by FastAPI, Next.js & Groq",
    stack: ["Next.js", "FastAPI", "Groq"],
    liveUrl: "https://rupee-radar-tan.vercel.app",
    githubUrl: "https://github.com/Necro000/rupee-radar",
  },
  {
    id: "ai-trading-research",
    title: "AI Trading Research Assistant",
    subtitle: "Automated research synthesis & market analysis workspace",
    stack: ["Next.js", "TypeScript", "AI"],
    liveUrl: "https://ai-trading-research-assistant-six.vercel.app",
    githubUrl: "https://github.com/Necro000/ai-trading-research-assistant",
  },
  {
    id: "insurance-platform",
    title: "Insurance Management Platform",
    subtitle: "Multi-role RBAC workflows with Tesseract.js OCR processing",
    stack: ["React", "RBAC", "Tesseract.js"],
    liveUrl: "https://insurance-management-platform-nu.vercel.app",
    githubUrl: "https://github.com/Necro000/Insurance-Management-Platform",
  },
  {
    id: "quiz-assessment",
    title: "Online Quiz Assessment Platform",
    subtitle: "Anti-cheat proctoring checks with server-authoritative grading",
    stack: ["Full-Stack", "Auth", "Server Grading"],
    liveUrl: "https://quiz-management-online-assessment-p-murex.vercel.app",
    githubUrl:
      "https://github.com/Necro000/Quiz-Management-Online-Assessment-Platform",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    description: "Typed systems, scripting, querying & semantic web markup",
    accent: "amber",
    skills: [
      "TypeScript",
      "JavaScript (ES6+)",
      "Python",
      "SQL",
      "PHP",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Motion",
    description: "Accessible interfaces, dashboards & programmatic video UI",
    accent: "cyan",
    skills: [
      "Next.js (15/16)",
      "React (18/19)",
      "Tailwind CSS",
      "TanStack Query",
      "Remotion",
      "Three.js (WebGL)",
      "Vite",
      "Recharts",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description: "Auth, validation, real-time sockets & typed API contracts",
    accent: "emerald",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Socket.io",
      "Zod",
      "JWT",
      "OAuth 2.0",
      "Prisma ORM",
      "Supabase",
    ],
  },
  {
    id: "ai",
    title: "AI & Agentic Systems",
    description: "Grounded RAG, tool protocols, automation & LLM orchestration",
    accent: "amber",
    skills: [
      "LangGraph",
      "LangChain",
      "RAG",
      "MCP",
      "SentenceTransformers",
      "Groq & Gemini LLMs",
      "Playwright Automation",
      "Google Antigravity",
    ],
  },
  {
    id: "devops",
    title: "Data & DevOps",
    description: "Queues, relational storage, object stores & CI/CD pipelines",
    accent: "cyan",
    skills: [
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "SQLite",
      "AWS S3",
      "Docker",
      "Docker Compose",
      "GitHub Actions (CI/CD)",
      "Git/GitHub",
      "Postman",
    ],
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "innovexis",
    type: "experience",
    title: "Web Developer Intern",
    organization: "Innovexis Pvt. Ltd.",
    period: "Jul 2026 – Sep 2026",
    badge: "Internship",
    details: [
      "Built full-stack web platforms and AI security systems including AI Phishing Detection Platform and PokeAPI Explorer.",
      "Engineered tiered caching, SSRF safeguards, and Supabase RLS policies for reliable production usage.",
    ],
  },
  {
    id: "freelance-uk",
    type: "freelance",
    title: "Freelance Web Developer",
    organization: "SS Building Services Luton Ltd (UK)",
    period: "Live Client Delivery",
    badge: "Production UK",
    details: [
      "Delivered a complete production website end-to-end using React, TypeScript, Tailwind CSS, and Google Antigravity.",
      "Implemented responsive desktop & mobile views, project gallery, quote inquiry flow, and SEO metadata.",
    ],
  },
  {
    id: "iit-roorkee",
    type: "certification",
    title: "Certification Program in Agentic Systems & Design",
    organization: "iHUB Divyasampark, IIT Roorkee",
    period: "Mar 2026 – Present",
    badge: "IIT Roorkee",
    details: [
      "Deepening production architecture patterns for autonomous agents, LangGraph orchestration, RAG evaluation, and MCP tool servers.",
    ],
  },
  {
    id: "mca",
    type: "education",
    title: "Master of Computer Applications (MCA)",
    organization: "St. Soldier Management & Technical Institute, Jalandhar",
    period: "2024 – 2026",
    badge: "CGPA: 8.67 / 10",
    details: [
      "Focused on full-stack web architecture, distributed databases, machine learning, and software engineering.",
    ],
  },
  {
    id: "bca",
    type: "education",
    title: "Bachelor of Computer Applications (BCA)",
    organization: "Guru Nanak Prem Karamsar College, Nadala",
    period: "2021 – 2024",
    badge: "70.4%",
    details: [
      "Built strong foundations in computer science, programming languages, DBMS, and web technologies.",
    ],
  },
];

export const TRAININGS = [
  {
    title: "MERN Stack & Full-Stack Development",
    org: "07 Services, Jalandhar",
    period: "Jun – Dec 2025",
  },
  {
    title: "Build Your AI Second Brain",
    org: "Masai Workshop",
    period: "Aug 2026",
  },
  {
    title: "RupeeRadar",
    org: "Masai Workshop",
    period: "Jun 2026",
  },
];

export const ACHIEVEMENTS = [
  {
    rank: "1st Position",
    event: "Inter-College Chess Competition",
    org: "St. Soldier Group",
  },
  {
    rank: "3rd Position",
    event: "100m Sprint",
    org: "Annual College Sports Meet",
  },
];

export const SPOKEN_LANGUAGES = [
  { name: "Punjabi", level: "Native" },
  { name: "Hindi", level: "Fluent" },
  { name: "English", level: "Intermediate" },
];
