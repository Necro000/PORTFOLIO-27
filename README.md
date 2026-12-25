# Sohit Kumar — 2027 Flagship Portfolio (`Portfolio-27`)

A modern, high-craft engineering portfolio showcasing full-stack web platforms and agentic AI systems. Built with **Next.js App Router**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion**.

---

## Design Direction & Dual Themes

- **Ivory Editorial Serif × Warm Neo-Brutalist (Light Default):** Warm archival ivory (`#F6F2E9`), deep espresso ink (`#141210`), `Instrument Serif` display typography, tactile `2px` ink borders, hard offset shadows, pastel color-blocked project frames, and a scrolling marquee ticker.
- **Luxury Noir Editorial (Dark Toggle):** Matte obsidian (`#09090B`), sleek `1px` architectural borders, gallery warm ivory text (`#F4F2ED`), champagne gold (`#E8C589`), and ice-cobalt (`#93C5FD`) accents.
- **Smooth Transitions:** Theme switching uses the native **View Transitions API** with FOUC prevention and full `prefers-reduced-motion` support.

---

## Core Features

- **Editorial Masthead & Dossier Hero:** Live IST clock, availability badge, framed portrait, verified engineering metrics, and a scrolling marquee ribbon.
- **Filterable Shipped Archive (`#projects`):** Category filters (`All`, `Full-Stack`, `AI & Security`, `Web`, `Automation`), hairline editorial hover index, color-blocked flagship showcase cards with real live screenshots, and a compact strip of additional live deployments.
- **Interactive System Architecture Modals:** Native `<dialog>` overlays featuring animated SVG data-flow connectors, clickable pipeline stage inspection, lazy-loaded showcase video (`preload="metadata"`), and interactive client-side demos:
  - *AI Phishing Detection Pipeline Demo* (`Safe URL`, `Phishing URL`, `SSRF Attempt`)
  - *Agentic RAG Guardrail Demo* (`Grounded Query`, `PII Masking`, `Injection Guard`)
- **Inline Resume Preview Modal:** Preview the ATS PDF directly inside a responsive modal without forcing a download.
- **`⌘K` / `Ctrl+K` Command Palette & Recruiter AI Assistant:** Keyboard navigation for quick jumps, actions, and grounded Q&A presets (with automatic offline fallback).
- **Live GitHub Pulse:** Server-cached repository stats and language distribution (`revalidate: 3600`) with a graceful static fallback.
- **Contact Form:** Client-side validation, honeypot spam guard, and flexible delivery handling with `mailto:` fallback.
- **SEO & Web Standards:** Dynamic `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts`, custom branded `not-found.tsx`, `Person` JSON-LD schema, and native scroll-driven CSS animations.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 15 (App Router), React 19 |
| **Language** | TypeScript (`strict: true`) |
| **Styling** | Tailwind CSS v4, CSS Custom Properties |
| **Typography** | `Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono` (`next/font/google`) |
| **Animation & Icons** | Motion (`motion/react`), Lucide React |
| **Deployment** | Vercel (Hobby Tier Compatible) |

---

## Project Structure

```text
├── public/
│   ├── images/projects/        # Real dashboard & live site screenshots
│   ├── videos/                 # Lazy-loaded showcase video reel
│   ├── favicon.svg             # Brand monogram favicon
│   └── Sohit_Kumar_Resume_ATS.pdf
├── src/
│   ├── app/
│   │   ├── api/ask/            # Grounded recruiter Q&A route
│   │   ├── api/contact/        # Multi-channel contact route
│   │   ├── globals.css         # Dual-theme design tokens & motion rules
│   │   ├── icon.svg            # App Router favicon
│   │   ├── layout.tsx          # Fonts, SEO metadata, JSON-LD, theme init
│   │   ├── manifest.ts         # Web App Manifest
│   │   ├── not-found.tsx       # Branded 404 page
│   │   ├── opengraph-image.tsx # Dynamic 1200×630 social preview card
│   │   ├── page.tsx            # Main portfolio entry page
│   │   ├── robots.ts           # Robots directives
│   │   └── sitemap.ts          # Dynamic XML sitemap
│   ├── components/             # Modular UI sections & native <dialog> modals
│   ├── data/portfolio.ts       # Single source of truth for portfolio content
│   └── lib/                    # GitHub data loader & local Q&A matcher
├── .env.example                # Variable names template (values omitted)
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Local Development

```bash
git clone https://github.com/Necro000/Portfolio-27.git
cd Portfolio-27
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Verification Commands

```bash
npm run typecheck
npm run build
```

---

## Deployment

Import this repository directly into **Vercel** — Next.js is detected automatically and builds out of the box with zero required secrets.

If you want to enable optional server integrations, define your own values in your hosting environment using the variable names listed in `.env.example`. **Never commit `.env` or `.env.local` files to version control.**

---

## License

Built and maintained by **Sohit Kumar** (`@Necro000`).
