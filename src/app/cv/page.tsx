import type { Metadata } from "next";
import Link from "next/link";
import { CvPreview } from "@/components/cv/CvPreview";
import { getSiteTheme } from "@/themes";

export const metadata: Metadata = {
  title: "CV | Sansaran Phanchan",
  description:
    "Explore and download Sansaran Phanchan's frontend development CV.",
};

export default function CvPage() {
  const theme = getSiteTheme();
  return (
    <main className="min-h-screen px-5 py-8 md:px-12 md:py-12">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="CV navigation"
          className="mb-12 flex items-center justify-between gap-4 text-xs uppercase tracking-[0.2em]"
        >
          <Link
            href="/"
            className="rounded-sm py-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            ← Back to portfolio
          </Link>
          <span className="text-outline">Sansaran / CV</span>
        </nav>
        <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-outline">
          Experience on paper
        </p>
        <h1
          className={`mb-8 text-5xl leading-tight md:text-7xl ${theme.id === "gallery" ? "font-gallery-hero" : "font-display"}`}
        >
          Curriculum Vitae.
        </h1>
        <CvPreview theme={theme} />
      </div>
    </main>
  );
}
