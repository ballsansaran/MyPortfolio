import { useEffect, useMemo, useRef, useState } from "react";
import { usePDF } from "@react-pdf/renderer";
import type { SiteTheme } from "@/themes/types";
import { CvDocument } from "@/components/cv/CvDocument";

export function useCvPreview(theme: SiteTheme) {
  const document = useMemo(() => <CvDocument theme={theme} />, [theme]);
  const [instance, updateDocument] = usePDF({ document });
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(595);
  const [zoom, setZoom] = useState(1);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    updateDocument(document);
  }, [document, updateDocument]);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.max(240, Math.min(850, entry.contentRect.width - 32)));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return {
    instance,
    containerRef,
    pageWidth: Math.round(width * zoom),
    zoom,
    pageCount,
    onDocumentLoad: ({ numPages }: { numPages: number }) =>
      setPageCount(numPages),
    zoomIn: () => setZoom((value) => Math.min(1.5, +(value + 0.25).toFixed(2))),
    zoomOut: () =>
      setZoom((value) => Math.max(0.75, +(value - 0.25).toFixed(2))),
    resetZoom: () => setZoom(1),
    retry: () => updateDocument(document),
  };
}
