import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://github.com/ShadowLee11";
const TITLE = "A D M Tanim Tasnam — Full-Stack & AI Engineering Portfolio";
const DESCRIPTION =
  "Portfolio of A D M Tanim Tasnam (ShadowLee11): 15 local-first full-stack, AI, realtime, and systems projects built with Next.js and TypeScript — including a RAG document chatbot, SaaS ops dashboard, LLM eval platform, distributed task queue, and realtime analytics pipeline.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · A D M Tanim Tasnam Portfolio",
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
    "A D M Tanim Tasnam",
  ],
  authors: [{ name: "A D M Tanim Tasnam", url: SITE_URL }],
  creator: "A D M Tanim Tasnam",
  publisher: "A D M Tanim Tasnam",
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "A D M Tanim Tasnam Portfolio",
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
