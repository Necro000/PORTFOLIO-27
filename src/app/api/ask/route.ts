import { NextRequest, NextResponse } from "next/server";
import {
  FLAGSHIP_PROJECTS,
  MORE_PROJECTS,
  PROFILE,
  SKILL_GROUPS,
  TIMELINE_ITEMS,
} from "@/data/portfolio";
import { answerRecruiterQuestion } from "@/lib/localAi";

const VERIFIED_CONTEXT = JSON.stringify({
  name: PROFILE.name,
  role: PROFILE.role,
  location: PROFILE.location,
  availability: `${PROFILE.availability} — ${PROFILE.relocation}`,
  email: PROFILE.email,
  github: PROFILE.github,
  linkedin: PROFILE.linkedin,
  bio: PROFILE.bio,
  flagshipProjects: FLAGSHIP_PROJECTS.map((p) => ({
    title: p.title,
    category: p.category,
    badge: p.badge,
    summary: p.summary,
    stack: p.stack,
    liveUrl: p.liveUrl,
    githubUrl: p.githubUrl,
  })),
  moreProjects: MORE_PROJECTS.map((p) => ({
    title: p.title,
    subtitle: p.subtitle,
    liveUrl: p.liveUrl,
  })),
  skills: SKILL_GROUPS.map((g) => ({ title: g.title, skills: g.skills })),
  timeline: TIMELINE_ITEMS.map((t) => ({
    title: t.title,
    organization: t.organization,
    period: t.period,
    badge: t.badge,
  })),
});

export async function POST(req: NextRequest) {
  let question = "";
  try {
    const body = (await req.json()) as { question?: unknown };
    question = typeof body.question === "string" ? body.question.trim().slice(0, 400) : "";
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!question) {
    return NextResponse.json(
      { error: "Question is required." },
      { status: 400 }
    );
  }

  const groqKey = process.env.GROQ_API_KEY;
  if (groqKey) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${groqKey}`,
          },
          signal: controller.signal,
          body: JSON.stringify({
            model: "llama-3.1-8b-instant",
            temperature: 0.2,
            max_tokens: 240,
            messages: [
              {
                role: "system",
                content:
                  "You are a concise recruiter assistant for Sohit Kumar's 2027 portfolio. Answer strictly using the verified JSON facts below. Never invent companies, salaries, phone numbers, home addresses, or metrics. Keep answers to 2–4 crisp sentences.\n\n" +
                  VERIFIED_CONTEXT,
              },
              { role: "user", content: question },
            ],
          }),
        }
      );

      if (response.ok) {
        const data = (await response.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const content = data.choices?.[0]?.message?.content?.trim();
        if (content) {
          return NextResponse.json({
            answer: content,
            source: "groq",
            tags: ["Live AI", "Verified Facts"],
          });
        }
      }
    } catch {
      // Automatically fall back to grounded local matcher below
    } finally {
      clearTimeout(timer);
    }
  }

  const local = answerRecruiterQuestion(question);
  return NextResponse.json({
    answer: local.answer,
    source: "grounded-local",
    tags: local.tags,
    relatedSection: local.relatedSection,
  });
}
