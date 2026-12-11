import Link from "next/link";
import { cn } from "@/lib/utils";

export const DownloadCvButton = ({ className }: { className?: string }) => (
  <Link
    href="/cv"
    data-cursor="hover"
    className={cn(
      "inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-lg bg-surface-container-highest px-6 py-3 font-body text-sm font-medium text-foreground transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current",
      className,
    )}
  >
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
    </svg>
    <span>Download CV</span>
    <span className="text-[10px] tracking-widest opacity-70">PDF</span>
  </Link>
);
