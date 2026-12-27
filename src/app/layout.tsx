import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://github.com/ShadowLee11";
const TITLE = "ShadowLee11 — Full-Stack & AI Engineering Portfolio";
const DESCRIPTION =
  "Portfolio of 13+ local-first full-stack, AI, realtime, and systems projects built with Next.js and TypeScript — including a RAG document chatbot, SaaS ops dashboard, LLM eval platform, distributed task queue, and realtime analytics pipeline.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · ShadowLee11 Portfolio",
  },
  description: DESCRIPTION,
  keywords: [
    "portfolio",
    "full-stack engineer",
    "Next.js",
    "TypeScript",
    "React",
    "AI engineering",
    "RAG",
    "LLM evaluation",
    "distributed systems",
    "realtime analytics",
    "ShadowLee11",
  ],
  authors: [{ name: "ShadowLee11", url: SITE_URL }],
  creator: "ShadowLee11",
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "ShadowLee11 Portfolio",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased transition-colors dark:bg-slate-950 dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
