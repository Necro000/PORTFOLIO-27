# Sohit Kumar — 2027 Flagship Portfolio (`PORTFOLIO-27`)

A fast, editorial, full-stack & agentic AI engineering portfolio built with **Next.js App Router**, **TypeScript**, **Tailwind CSS v4**, and **Motion**.

> Legacy portfolio (`Necro000/Portfolio`) remains completely untouched. This folder is pushed to the new `PORTFOLIO-27` GitHub repo.

## Features

- **Dark & Light Architectural Themes** with native View Transitions API smooth cross-fade and FOUC prevention.
- **Bento Hero Stage** with live availability badge, verified engineering metrics, portrait photo, resume download, and 1-click email copy.
- **Filterable Flagship Projects** (`All`, `Full-Stack`, `AI & Security`, `Web`, `Automation`) with **System Architecture Modals** (node-flow diagrams, verified metrics, and lazy-loaded showcase video for SS Building Services Luton Ltd).
- **Compact "More Shipped Projects" Strip** linking 4 additional live apps.
- **`⌘K` / `Ctrl+K` Command Palette & Recruiter AI Assistant** with keyboard navigation and grounded Q&A (optional Groq LLM endpoint via `GROQ_API_KEY`, automatic offline fallback included).
- **Live GitHub Pulse (`Necro000`)** cached server-side (`revalidate: 3600`) with a verified snapshot fallback.
- **SEO & Social Sharing**: dynamic `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, and `Person` JSON-LD schema.

## Local Development

```powershell
$env:NPM_CONFIG_CACHE='D:\Portfolio\.npm-cache'
npm install
npm run dev
```

Open `http://localhost:3000`.

### Quality Checks

```powershell
npm run typecheck
npm run build
```

## Optional Environment Variables

Create `.env.local` (never commit it) or configure on Vercel:

- `GROQ_API_KEY` — Enables live Groq (`llama-3.1-8b-instant`) responses in `POST /api/ask` for the `⌘K` Recruiter Assistant. Without it, the grounded deterministic matcher handles all questions offline at ₹0 cost.
- `NEXT_PUBLIC_FORMSPREE_ID` — Enables silent contact form submission via Formspree. Without it, the form opens a formatted `mailto:sohit8844@gmail.com` draft.
- `NEXT_PUBLIC_SITE_URL` — Canonical URL used in `metadataBase`, `sitemap.ts`, and `robots.ts` (optional).

## Pushing to a New GitHub Repo & Deploying to Vercel

```powershell
git add .
git commit -m "feat: 2027 flagship full-stack & agentic AI portfolio"
git remote add origin https://github.com/Necro000/PORTFOLIO-27.git
git push -u origin main
```

Then import `Necro000/PORTFOLIO-27` in Vercel as a brand-new Next.js project.
