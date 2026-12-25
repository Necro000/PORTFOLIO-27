export interface GitHubRepoItem {
  name: string;
  description: string;
  htmlUrl: string;
  language: string;
  stars: number;
  updatedAt: string;
}

export interface LanguageStat {
  name: string;
  count: number;
  percent: number;
  color: string;
}

export interface GitHubPulseData {
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  source: "live" | "fallback";
  topLanguages: LanguageStat[];
  recentRepos: GitHubRepoItem[];
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#38BDF8",
  Python: "#F59E0B",
  JavaScript: "#FACC15",
  HTML: "#F97316",
  CSS: "#A78BFA",
  PHP: "#818CF8",
  SQL: "#10B981",
  Other: "#64748B",
};

const FALLBACK_DATA: GitHubPulseData = {
  username: "Necro000",
  profileUrl: "https://github.com/Necro000",
  publicRepos: 12,
  followers: 0,
  source: "fallback",
  topLanguages: [
    { name: "TypeScript", count: 5, percent: 42, color: LANGUAGE_COLORS.TypeScript },
    { name: "Python", count: 3, percent: 25, color: LANGUAGE_COLORS.Python },
    { name: "JavaScript", count: 3, percent: 25, color: LANGUAGE_COLORS.JavaScript },
    { name: "CSS", count: 1, percent: 8, color: LANGUAGE_COLORS.CSS },
  ],
  recentRepos: [
    {
      name: "Orbit",
      description:
        "Cloud storage platform with direct S3 multipart uploads, RBAC sharing, 10-version history & BullMQ workers.",
      htmlUrl: "https://github.com/Necro000/Orbit",
      language: "TypeScript",
      stars: 0,
      updatedAt: "2026-09-01T00:00:00Z",
    },
    {
      name: "AI-Phishing-Detection-Platform",
      description:
        "Multi-layer URL & email threat scanner with 91.06% accuracy, <1.5ms ML latency, VirusTotal caching & Supabase RLS.",
      htmlUrl: "https://github.com/Necro000/AI-Phishing-Detection-Platform",
      language: "TypeScript",
      stars: 0,
      updatedAt: "2026-08-25T00:00:00Z",
    },
    {
      name: "Naukri-Support",
      description:
        "Agentic RAG + MCP server powered by LangGraph, MiniLM embeddings (0.4296 cutoff), PII masking & SQLite.",
      htmlUrl: "https://github.com/Necro000/Naukri-Support",
      language: "Python",
      stars: 0,
      updatedAt: "2026-08-18T00:00:00Z",
    },
    {
      name: "Ai-Code-Review-Assistant",
      description:
        "PR review & static analysis platform combining 4 linters with Gemini/Groq LLM refactoring & Socket.io rooms.",
      htmlUrl: "https://github.com/Necro000/Ai-Code-Review-Assistant",
      language: "JavaScript",
      stars: 0,
      updatedAt: "2026-08-10T00:00:00Z",
    },
    {
      name: "rupee-radar",
      description:
        "UPI spend tracker built with FastAPI, Next.js and Groq LLM categorization.",
      htmlUrl: "https://github.com/Necro000/rupee-radar",
      language: "Python",
      stars: 0,
      updatedAt: "2026-06-20T00:00:00Z",
    },
    {
      name: "Insurance-Management-Platform",
      description:
        "Multi-role RBAC insurance platform with claims workflows and Tesseract.js OCR document parsing.",
      htmlUrl: "https://github.com/Necro000/Insurance-Management-Platform",
      language: "TypeScript",
      stars: 0,
      updatedAt: "2026-05-15T00:00:00Z",
    },
  ],
};

const KNOWN_REPO_DESCRIPTIONS: Record<string, string> = {
  Orbit:
    "Cloud storage platform with direct S3 multipart uploads, RBAC sharing, 10-version history & BullMQ workers.",
  "AI-Phishing-Detection-Platform":
    "Multi-layer URL & email threat scanner with 91.06% accuracy, <1.5ms ML latency, VirusTotal caching & Supabase RLS.",
  "Naukri-Support":
    "Agentic RAG + MCP server powered by LangGraph, MiniLM embeddings (0.4296 cutoff), PII masking & SQLite.",
  "Ai-Code-Review-Assistant":
    "PR review & static analysis platform combining 4 linters with Gemini/Groq LLM refactoring & Socket.io rooms.",
  "rupee-radar":
    "UPI spend tracker built with FastAPI, Next.js and Groq LLM categorization.",
  "Insurance-Management-Platform":
    "Multi-role RBAC insurance platform with claims workflows and Tesseract.js OCR document parsing.",
  "Quiz-Management-Online-Assessment-Platform":
    "Online assessment platform with anti-cheat checks and server-authoritative grading.",
  "ai-trading-research-assistant":
    "AI-powered market research synthesis and analysis assistant.",
  "portfolio-27":
    "2027 flagship portfolio repository built with Next.js, TypeScript, Tailwind CSS v4 & Agentic AI Q&A.",
  Portfolio:
    "Previous interactive 3D web portfolio repository (preserved separately).",
  Necro000:
    "GitHub profile README highlighting full-stack engineering and agentic AI systems.",
};

interface RawGitHubUser {
  public_repos?: number;
  followers?: number;
}

interface RawGitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
}

export async function getGitHubPulse(): Promise<GitHubPulseData> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);

  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "sohit-portfolio-2027",
      ...(process.env.GITHUB_TOKEN
        ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
        : {}),
    };

    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/Necro000", {
        headers,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }),
      fetch(
        "https://api.github.com/users/Necro000/repos?sort=updated&per_page=30",
        {
          headers,
          signal: controller.signal,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return FALLBACK_DATA;
    }

    const user = (await userRes.json()) as RawGitHubUser;
    const repos = (await reposRes.json()) as RawGitHubRepo[];

    if (!Array.isArray(repos) || repos.length === 0) {
      return FALLBACK_DATA;
    }

    const ownRepos = repos.filter((r) => !r.fork);
    const sourceRepos = ownRepos.length > 0 ? ownRepos : repos;

    const langCounts = new Map<string, number>();
    for (const repo of sourceRepos) {
      const lang = repo.language || "Other";
      langCounts.set(lang, (langCounts.get(lang) || 0) + 1);
    }

    const total = Array.from(langCounts.values()).reduce((a, b) => a + b, 0) || 1;
    const topLanguages: LanguageStat[] = Array.from(langCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        count,
        percent: Math.max(4, Math.round((count / total) * 100)),
        color: LANGUAGE_COLORS[name] || LANGUAGE_COLORS.Other,
      }));

    const recentRepos: GitHubRepoItem[] = sourceRepos.slice(0, 6).map((repo) => ({
      name: repo.name,
      description:
        repo.description?.trim() ||
        KNOWN_REPO_DESCRIPTIONS[repo.name] ||
        "Open-source engineering project by Sohit Kumar.",
      htmlUrl: repo.html_url,
      language: repo.language || "Other",
      stars: repo.stargazers_count || 0,
      updatedAt: repo.updated_at,
    }));

    return {
      username: "Necro000",
      profileUrl: "https://github.com/Necro000",
      publicRepos: typeof user.public_repos === "number" ? user.public_repos : sourceRepos.length,
      followers: typeof user.followers === "number" ? user.followers : 0,
      source: "live",
      topLanguages,
      recentRepos,
    };
  } catch {
    return FALLBACK_DATA;
  } finally {
    clearTimeout(timeout);
  }
}

export function getLanguageColor(language: string): string {
  return LANGUAGE_COLORS[language] || LANGUAGE_COLORS.Other;
}
