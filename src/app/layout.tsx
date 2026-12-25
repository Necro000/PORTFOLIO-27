import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sohitkumar.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.name} — ${PROFILE.role}`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "MCA graduate (8.67 CGPA) & IIT Roorkee (iHUB Divyasampark) Agentic Systems trainee shipping full-stack web platforms and autonomous AI workflows.",
  keywords: [
    "Sohit Kumar",
    "Full-Stack Developer",
    "Agentic AI Developer",
    "Next.js",
    "TypeScript",
    "LangGraph",
    "MCP",
    "RAG",
    "IIT Roorkee",
    "Portfolio 2027",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  creator: PROFILE.name,
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: `${PROFILE.name} Portfolio`,
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description:
      "Full-stack web platforms (Next.js, TypeScript, Node.js, PostgreSQL) and agentic AI workflows (Python, LangGraph, RAG, FastAPI, MCP).",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description:
      "Full-stack web platforms & agentic AI systems built to ship.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07090F" },
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.subtitle,
  url: siteUrl,
  email: `mailto:${PROFILE.email}`,
  sameAs: [PROFILE.github, PROFILE.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kapurthala",
    addressRegion: "Punjab",
    addressCountry: "IN",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "St. Soldier Management & Technical Institute, Jalandhar",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Guru Nanak Prem Karamsar College, Nadala",
    },
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var theme = (stored === 'light' || stored === 'dark') ? stored : 'dark';
    document.documentElement.dataset.theme = theme;
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', theme);
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="dark light" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-architectural-grid antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Lightweight GPU-composited ambient depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div
            className="aurora-a absolute -left-32 -top-36 h-[28rem] w-[28rem] rounded-full blur-[110px]"
            style={{ background: "var(--aurora-a)" }}
          />
          <div
            className="aurora-b absolute -right-32 top-24 h-[30rem] w-[30rem] rounded-full blur-[120px]"
            style={{ background: "var(--aurora-b)" }}
          />
        </div>

        {children}
      </body>
    </html>
  );
}
