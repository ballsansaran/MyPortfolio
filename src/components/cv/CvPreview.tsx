"use client";

import dynamic from "next/dynamic";
import type { SiteTheme } from "@/themes/types";

const CvViewer = dynamic(() => import("./CvViewer"), {
  ssr: false,
  loading: () => (
    <div
      role="status"
      className="flex min-h-[60vh] items-center justify-center rounded-xl bg-surface-container-low text-sm text-outline"
    >
      Preparing your CV preview…
    </div>
  ),
});

export function CvPreview({ theme }: { theme: SiteTheme }) {
  return <CvViewer theme={theme} />;
}
