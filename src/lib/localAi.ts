export interface LocalAiResponse {
  answer: string;
  tags: string[];
  relatedSection?: string;
}

export function answerRecruiterQuestion(rawQuestion: string): LocalAiResponse {
  const q = rawQuestion.toLowerCase().trim();

  if (!q) {
    return {
      answer:
        "Ask about Sohit's AI/agentic projects, full-stack & backend stack, UK client delivery, Innovexis internship, IIT Roorkee program, education, or availability.",
      tags: ["Overview", "Projects", "Contact"],
    };
  }

  // Recruiter Pitch Presets
  if (/why hire.*full[- ]?stack|full[- ]?stack.*pitch/.test(q)) {
    return {
      answer:
        "Sohit ships complete production systems end-to-end — not toy demos. He delivered a real UK contractor site (SS Building Services Luton Ltd), architected Orbit (Next.js 15, Express, PostgreSQL, Redis/BullMQ, AWS S3 multipart, 10-version history, Docker), and built the AI Code Review Assistant (multi-language static analyzers + Socket.io realtime rooms + OAuth 2.0 + Prisma). MCA 8.67 CGPA, immediate joiner.",
      tags: ["End-to-End", "Next.js + Node", "AWS S3 + Docker"],
      relatedSection: "#projects",
    };
  }

  if (/why hire.*(ai|agentic)|agentic.*pitch/.test(q)) {
    return {
      answer:
        "Sohit pairs solid software engineering with applied Agentic AI trained at IIT Roorkee (iHUB Divyasampark). He shipped Naukri-Support (LangGraph RAG + MCP server, calibrated 0.4296 cosine threshold, PII masking, prompt-injection defense, SQLite checkpointing) and the AI Phishing Detection Platform (91.06% accuracy, 94.81% recall, <1.5ms inference on 235k+ URLs, tiered VirusTotal caching, Supabase RLS).",
      tags: ["IIT Roorkee", "LangGraph + MCP", "91.06% Acc"],
      relatedSection: "#projects",
    };
  }

  if (/30[- ]?sec|executive summary|quick summary|tldr|pitch/.test(q)) {
    return {
      answer:
        "Sohit Kumar — MCA (8.67 CGPA) & IIT Roorkee Agentic Systems trainee with Innovexis internship experience, live UK client delivery, and 9+ deployed apps spanning Next.js/TypeScript/PostgreSQL full-stack platforms and LangGraph/RAG/MCP AI systems. Immediate joiner, open to Remote, Hybrid, or Relocation.",
      tags: ["8.67 MCA", "9+ Live Apps", "Immediate Joiner"],
      relatedSection: "#experience",
    };
  }

  // Availability / Relocation / Immediate joiner
  if (
    /relocat|remote|hybrid|notice|join|availab|hire|hiring|location|where|punjab/.test(
      q
    )
  ) {
    return {
      answer:
        "Yes! Sohit Kumar is based in Dhilwan, Kapurthala, Punjab, India and is an immediate joiner — open to Remote, Hybrid, and Relocation opportunities for Full-Stack Developer, Software Engineer, and AI/Agentic Engineering roles.",
      tags: ["Immediate Joiner", "Remote / Hybrid / Relocate"],
      relatedSection: "#contact",
    };
  }

  // AI / Agentic / RAG / MCP / ML / Phishing
  if (
    /\bai\b|agentic|rag|mcp|langgraph|langchain|ml|machine learning|phishing|naukri|llm|groq|gemini/.test(
      q
    )
  ) {
    return {
      answer:
        "Sohit builds production AI & Agentic systems: (1) Naukri-Support — LangGraph Agentic RAG + MCP server with MiniLM-L6-v2 embeddings (0.4296 cosine threshold), PII masking, prompt-injection defense, and SQLite checkpointing; (2) AI Phishing Detection Platform — multi-layer URL/email scanner with 91.06% accuracy, 94.81% recall, <1.5ms inference on 235k+ URLs, tiered VirusTotal caching & Supabase RLS; (3) AI Code Review Assistant using Gemini/Groq LLMs + 4 static analyzers; and (4) IIT Roorkee (iHUB Divyasampark) Agentic Systems trainee.",
      tags: ["LangGraph", "MCP", "RAG", "91.06% Acc"],
      relatedSection: "#projects",
    };
  }

  // UK Client / Freelance / SS Building
  if (/uk|client|freelance|ss building|luton|contractor|video/.test(q)) {
    return {
      answer:
        "Sohit delivered SS Building Services Luton Ltd (ssbuildingserviceslutonltd.co.uk) end-to-end for a real UK home extensions & refurbishment contractor — featuring responsive 1440px desktop & 390px mobile design, dark amber UI, project gallery, quote inquiry flow, and SEO metadata. He also built a ₹0-cost URL → UI Animation Video Engine (Remotion + Playwright + Python -14 LUFS DSP + FFmpeg) that generated its showcase reel.",
      tags: ["Live UK Client", "Remotion", "Playwright"],
      relatedSection: "#projects",
    };
  }

  // Orbit / Cloud Storage / Backend
  if (
    /orbit|s3|storage|bullmq|redis|backend|node|express|postgres|prisma|docker|database|api/.test(
      q
    )
  ) {
    return {
      answer:
        "Sohit's backend stack spans Node.js, Express.js, FastAPI, PostgreSQL, Prisma ORM, Redis, BullMQ, SQLite, AWS S3, Socket.io, Supabase, JWT, OAuth 2.0, Zod, and Docker. His flagship backend project is Orbit — a distributed cloud file storage monorepo supporting direct-to-S3 multipart uploads, RBAC ACL sharing, 10-version history with atomic revert, 30-day soft-delete auto-purge, and async Sharp thumbnail workers.",
      tags: ["Node.js", "PostgreSQL", "AWS S3", "BullMQ"],
      relatedSection: "#skills",
    };
  }

  // Frontend / Next.js / React / Motion
  if (/frontend|react|next|tailwind|typescript|css|ui|motion|three/.test(q)) {
    return {
      answer:
        "On the frontend, Sohit specializes in Next.js (15/16), React (18/19), TypeScript, Tailwind CSS, TanStack Query, Recharts, Vite, Remotion, and Three.js (WebGL) — focusing on snappy performance, accessible semantics, and responsive desktop/mobile craft.",
      tags: ["Next.js", "React 19", "TypeScript", "Tailwind CSS"],
      relatedSection: "#skills",
    };
  }

  // Education / IIT Roorkee / MCA / BCA / CGPA
  if (
    /education|degree|college|mca|bca|cgpa|roorkee|ihub|certif|study|graduate|marks/.test(
      q
    )
  ) {
    return {
      answer:
        "Sohit holds an MCA from St. Soldier Management & Technical Institute, Jalandhar (2024–2026) with an 8.67 / 10 CGPA, and a BCA from Guru Nanak Prem Karamsar College, Nadala (2021–2024, 70.4%). Since March 2026, he is also pursuing the Certification Program in Agentic Systems & Design at iHUB Divyasampark, IIT Roorkee.",
      tags: ["8.67 MCA CGPA", "IIT Roorkee", "BCA 70.4%"],
      relatedSection: "#experience",
    };
  }

  // Experience / Internship / Innovexis
  if (/experience|intern|innovexis|work|company|training|masai|07 services/.test(q)) {
    return {
      answer:
        "Sohit completed a Web Developer Internship at Innovexis Pvt. Ltd. (Jul 2026 – Sep 2026), building full-stack platforms and the AI Phishing Detection Platform, plus delivered freelance production work for SS Building Services Luton Ltd (UK). Additional trainings include MERN Stack at 07 Services (Jun–Dec 2025) and Masai Workshops (AI Second Brain, RupeeRadar).",
      tags: ["Innovexis", "Freelance UK", "MERN Training"],
      relatedSection: "#experience",
    };
  }

  // Achievements / Chess / Sprint / Languages
  if (/chess|sport|sprint|achiev|award|hobby|language|punjabi|hindi|english/.test(q)) {
    return {
      answer:
        "Outside shipping code, Sohit won 1st Position in the Inter-College Chess Competition (St. Soldier Group) and 3rd Position in the 100m Sprint (Annual College Sports Meet). He speaks Punjabi (Native), Hindi (Fluent), and English (Intermediate).",
      tags: ["1st Chess", "3rd 100m", "Trilingual"],
      relatedSection: "#experience",
    };
  }

  // Contact / Resume / Email / GitHub / LinkedIn
  if (/contact|email|resume|cv|pdf|github|linkedin|reach|message/.test(q)) {
    return {
      answer:
        "You can reach Sohit directly at sohit8844@gmail.com, connect on LinkedIn (linkedin.com/in/sohit-kumar-758b1b384), browse his repositories on GitHub (github.com/Necro000), or download his ATS resume right from this portfolio.",
      tags: ["sohit8844@gmail.com", "Resume PDF", "GitHub"],
      relatedSection: "#contact",
    };
  }

  // Projects / General
  if (/project|built|shipped|portfolio|app|demo|code review|rupee|insurance|quiz|trading/.test(q)) {
    return {
      answer:
        "Sohit has 9+ live shipped apps across Full-Stack, AI & Security, Web, and Automation — headlined by SS Building Services Luton Ltd (UK client), Orbit (Cloud S3 storage), AI Phishing Detection Platform (91.06% acc), Naukri-Support (LangGraph RAG + MCP), AI Code Review Assistant, and a ₹0-cost URL → UI Animation Video Engine, plus RupeeRadar, AI Trading Research Assistant, Insurance Management Platform, and Online Quiz Assessment Platform.",
      tags: ["6 Flagship", "4 More Live", "Open Source"],
      relatedSection: "#projects",
    };
  }

  return {
    answer:
      "Sohit Kumar is a Full-Stack Developer & Agentic AI Engineer (MCA 8.67 CGPA, IIT Roorkee iHUB Divyasampark trainee) with 9+ live deployed apps, Innovexis internship experience, and real UK client delivery. Try asking: 'What AI projects has he built?', 'What is his backend stack?', or 'Is he open to relocate?'",
    tags: ["Full-Stack", "Agentic AI", "Immediate Joiner"],
    relatedSection: "#projects",
  };
}
