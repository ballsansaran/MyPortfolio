"use client";

import Link from "next/link";

export default function CvError({
  unstable_retry,
}: {
  unstable_retry: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 px-6">
      <h1 className="font-display text-3xl">The CV preview could not load.</h1>
      <p className="text-outline">Please try again to prepare your document.</p>
      <button
        type="button"
        onClick={unstable_retry}
        className="min-h-12 rounded-full bg-foreground px-6 py-3 text-background"
      >
        Try again
      </button>
      <Link href="/" className="text-sm underline">
        Back to portfolio
      </Link>
    </main>
  );
}
