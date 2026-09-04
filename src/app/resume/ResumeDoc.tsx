"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, PageViewport, RenderTask } from "pdfjs-dist";
import { ActionLink } from "@/components/primitives/ActionLink";

const LETTER_RATIO = 612 / 792;
/** Breathing room kept under the sheet when sizing it to the viewport. */
const BOTTOM_GUTTER = 40;

type LinkAnnotation = {
  subtype?: string;
  url?: string;
  rect: [number, number, number, number];
};

/**
 * Renders page one of the PDF the way a PDF viewer does, minus the viewer.
 *
 * Three stacked layers: the canvas for exact visual fidelity, pdf.js's own text
 * layer over it so the words stay selectable, copyable and reachable with
 * Cmd+F, and the PDF's link annotations as real anchors. Handing the file to an
 * <embed> instead would drag in whatever viewer the visitor has installed,
 * along with its toolbar and thumbnail tray.
 */
export function ResumeDoc({ file, label }: { file: string; label: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState(LETTER_RATIO);
  const [width, setWidth] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let doc: PDFDocumentProxy | null = null;
    let task: RenderTask | null = null;
    let textLayer: { cancel: () => void } | null = null;
    let observer: ResizeObserver | null = null;
    let dprQuery: MediaQueryList | null = null;
    let cleanup: (() => void) | null = null;
    let raf = 0;

    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url,
        ).toString();

        doc = await pdfjs.getDocument(file).promise;
        if (cancelled) return;
        const page = await doc.getPage(1);
        if (cancelled) return;

        const base = page.getViewport({ scale: 1 });
        const pageRatio = base.width / base.height;
        setRatio(pageRatio);

        const annotations = ((await page.getAnnotations({ intent: "display" })) as LinkAnnotation[]).filter(
          (a) => a.subtype === "Link" && a.url,
        );
        if (cancelled) return;

        const draw = async () => {
          const frame = frameRef.current;
          const canvas = canvasRef.current;
          if (!frame || !canvas || !frame.clientWidth) return;

          // Lay everything out in CSS pixels and let the canvas alone carry the
          // device pixel ratio, so the type is sharp while the text and link
          // layers stay aligned to what is on screen.
          const scale = frame.clientWidth / base.width;
          const dpr = Math.min(window.devicePixelRatio || 1, 3);
          const viewport = page.getViewport({ scale });
          const ctx = canvas.getContext("2d");
          if (!ctx) return;

          task?.cancel();
          canvas.width = Math.round(viewport.width * dpr);
          canvas.height = Math.round(viewport.height * dpr);
          task = page.render({
            canvas,
            canvasContext: ctx,
            viewport,
            transform: dpr === 1 ? undefined : [dpr, 0, 0, dpr, 0, 0],
          });

          textLayer?.cancel();
          const textDiv = textRef.current;
          if (textDiv) {
            textDiv.replaceChildren();
            textDiv.style.setProperty("--total-scale-factor", String(scale));
            const layer = new pdfjs.TextLayer({
              textContentSource: page.streamTextContent(),
              container: textDiv,
              viewport,
            });
            textLayer = layer;
            layer.render().catch(() => {});
          }

          placeLinks(linkRef.current, annotations, viewport);

          await task.promise.catch(() => {}); // a superseded render rejects, which is fine
          if (!cancelled) setReady(true);
        };

        // The sheet is sized in pixels rather than viewport units on purpose. A
        // height in svh cancels page zoom out exactly: zooming in shrinks the
        // viewport in CSS pixels by the same factor it magnifies them, so the
        // document would never grow and the page would never scroll. A fixed
        // pixel size zooms and scrolls like any other content.
        const fit = () => {
          const frame = frameRef.current;
          const parent = frame?.parentElement;
          if (!frame || !parent) return;
          const top = frame.getBoundingClientRect().top + window.scrollY;
          const available = window.innerHeight - top - BOTTOM_GUTTER;
          setWidth(Math.round(Math.max(260, Math.min(parent.clientWidth, available * pageRatio))));
        };

        // Zoom changes the CSS viewport but not the physical window, so re-fit
        // only when the window itself actually changed size.
        const physical = (): [number, number] => {
          const dpr = window.devicePixelRatio || 1;
          return [window.innerWidth * dpr, window.innerHeight * dpr];
        };
        let [lastW, lastH] = physical();
        const onResize = () => {
          const [w, h] = physical();
          if (Math.abs(w - lastW) < 3 && Math.abs(h - lastH) < 3) return;
          [lastW, lastH] = [w, h];
          fit();
        };

        // Zoom leaves the layout size alone, so nothing above fires. Watch the
        // pixel ratio itself and redraw, or the canvas stays at the old
        // resolution and the type goes soft as you zoom in.
        const onDpr = () => {
          watchDpr();
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(draw);
        };
        const watchDpr = () => {
          dprQuery?.removeEventListener("change", onDpr);
          dprQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
          dprQuery.addEventListener("change", onDpr);
        };

        fit();
        watchDpr();
        window.addEventListener("resize", onResize);
        observer = new ResizeObserver(() => {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(draw);
        });
        if (frameRef.current) observer.observe(frameRef.current);

        cleanup = () => window.removeEventListener("resize", onResize);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      cleanup?.();
      observer?.disconnect();
      dprQuery = null;
      task?.cancel();
      textLayer?.cancel();
      doc?.destroy();
    };
  }, [file]);

  if (failed) {
    return (
      <div className="mt-6 flex flex-col items-start gap-5 rounded-2xl border border-edge bg-slab px-4 py-10 sm:px-6">
        <p className="u-pretty max-w-sm text-[15px] leading-relaxed text-ash">
          The résumé could not be drawn in the browser. Open it in a tab or download the file instead.
        </p>
        <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:items-center sm:gap-3">
          <ActionLink href={file} variant="solid" external>
            Open PDF
          </ActionLink>
          <ActionLink href={file} variant="outline" download>
            Download
          </ActionLink>
        </div>
      </div>
    );
  }

  return (
    // The sheet keeps its pixel width when the page is zoomed, so it has to be
    // able to overflow. Its own scroller carries that, since the site hides
    // horizontal overflow on the body.
    <div className="mt-5 flex overflow-x-auto">
      <div
        ref={frameRef}
        data-cursor="native"
        style={{ aspectRatio: ratio, width: width ?? undefined }}
        className={`relative mx-auto shrink-0 overflow-hidden rounded-lg bg-bone shadow-[0_24px_60px_-30px_rgba(0,0,0,0.85)] ring-1 ring-edge${width === null ? " w-full" : ""}`}
      >
        <canvas
          ref={canvasRef}
          aria-hidden
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
        />
        <div ref={textRef} className="pdf-text-layer" aria-label={label} role="document" />
        <div ref={linkRef} className="pdf-link-layer absolute inset-0" />
      </div>
    </div>
  );
}

/** Rebuilds the clickable overlay from the PDF's own link annotations. */
function placeLinks(host: HTMLDivElement | null, annotations: LinkAnnotation[], viewport: PageViewport) {
  if (!host) return;
  host.replaceChildren();
  for (const annotation of annotations) {
    const [x1, y1, x2, y2] = viewport.convertToViewportRectangle(annotation.rect);
    const a = document.createElement("a");
    a.href = annotation.url as string;
    a.target = "_blank";
    a.rel = "noreferrer noopener";
    a.className = "absolute rounded-[3px] transition-colors duration-200 hover:bg-signal/15";
    a.style.left = `${Math.min(x1, x2)}px`;
    a.style.top = `${Math.min(y1, y2)}px`;
    a.style.width = `${Math.abs(x2 - x1)}px`;
    a.style.height = `${Math.abs(y2 - y1)}px`;
    host.append(a);
  }
}
