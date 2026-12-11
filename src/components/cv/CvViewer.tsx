"use client";

import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import type { SiteTheme } from "@/themes/types";
import { useCvPreview } from "@/hooks/cv/use-cv-preview";
import { CV_FILENAME } from "./content";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

const controlClass =
  "min-h-10 min-w-10 rounded-full px-3 text-sm transition-colors hover:bg-background disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2";

export default function CvViewer({ theme }: { theme: SiteTheme }) {
  const {
    instance,
    containerRef,
    pageWidth,
    zoom,
    pageCount,
    onDocumentLoad,
    zoomIn,
    zoomOut,
    resetZoom,
    retry,
  } = useCvPreview(theme);
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-md text-sm leading-relaxed text-outline">
          A closer look at my experience, craft and technical foundations.
          Preview the document below or save a copy.
        </p>
        {instance.error ? (
          <div role="alert" className="text-sm">
            <p>Could not create the PDF.</p>
            <button type="button" onClick={retry} className={controlClass}>
              Try again
            </button>
          </div>
        ) : instance.loading || !instance.url ? (
          <span role="status" className="px-7 py-3 text-sm text-outline">
            Preparing your PDF…
          </span>
        ) : (
          <a
            href="/api/cv"
            download={CV_FILENAME}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-foreground px-7 py-3 text-sm text-background transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
          >
            Download CV ↓
          </a>
        )}
      </div>
      <section
        aria-label="CV PDF preview"
        className="overflow-hidden rounded-xl border border-outline-variant/15 bg-surface-container-low"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
          <span className="text-[10px] uppercase tracking-[0.2em] text-outline">
            A4 / {pageCount || "—"} page
            {pageCount > 1 ? "s" : ""}
          </span>
          <div
            role="group"
            aria-label="PDF zoom"
            className="flex items-center gap-1"
          >
            <button
              type="button"
              onClick={zoomOut}
              disabled={zoom <= 0.75}
              aria-label="Zoom out"
              className={controlClass}
            >
              −
            </button>
            <button
              type="button"
              onClick={resetZoom}
              aria-label="Fit PDF to width"
              className={controlClass}
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={zoomIn}
              disabled={zoom >= 1.5}
              aria-label="Zoom in"
              className={controlClass}
            >
              +
            </button>
          </div>
        </div>
        <div
          ref={containerRef}
          className="max-h-[80svh] min-h-80 overflow-auto px-4 pb-6"
          tabIndex={0}
          aria-label="Scrollable PDF document"
        >
          {instance.url && !instance.loading ? (
            <Document
              file={instance.url}
              onLoadSuccess={onDocumentLoad}
              loading={
                <p
                  role="status"
                  className="py-12 text-center text-sm text-outline"
                >
                  Loading PDF preview…
                </p>
              }
              error={
                <p role="alert" className="py-12 text-center text-sm">
                  Preview unavailable. You can still download the PDF above.
                </p>
              }
              className="mx-auto w-fit space-y-4"
            >
              {Array.from({ length: pageCount }, (_, index) => (
                <Page
                  key={index + 1}
                  pageNumber={index + 1}
                  width={pageWidth}
                  renderTextLayer
                  renderAnnotationLayer
                  loading="Rendering page…"
                />
              ))}
            </Document>
          ) : (
            <p role="status" className="py-12 text-center text-sm text-outline">
              {instance.error
                ? "PDF unavailable. Please try again above."
                : "Preparing your CV…"}
            </p>
          )}
        </div>
      </section>
      <p className="mt-4 text-xs leading-relaxed text-outline">
        Select text, follow contact links, or download a copy to keep.
      </p>
    </>
  );
}
