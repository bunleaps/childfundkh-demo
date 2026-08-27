"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { brandColors, mediaPressReleaseMediaReleases } from "../../data/site";

export type MediaReleaseCard = {
  id: string;
  title: string;
  href: string;
  publishedAt?: string;
  preview:
    | {
        type: "image";
        image: {
          src: string;
          alt: string;
          width: number;
          height: number;
        };
      }
    | {
        type: "pdf";
        url: string;
        title: string;
      };
};

const visibleCount = 3;
const pdfPreviewWidth = 520;

let pdfWorkerConfigured = false;

async function loadPdfJs() {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");

  if (!pdfWorkerConfigured) {
    pdfjs.GlobalWorkerOptions.workerSrc = new URL(
      "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
      import.meta.url,
    ).toString();
    pdfWorkerConfigured = true;
  }

  return pdfjs;
}

function formatReleaseDate(date?: string) {
  if (!date) {
    return null;
  }

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

function PdfPageCanvas({
  className,
  pageNumber,
  title,
  url,
}: {
  className: string;
  pageNumber: number;
  title: string;
  url: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderTaskRef = useRef<{ cancel: () => void } | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error" | "skip">(
    "loading",
  );

  useEffect(() => {
    let isCancelled = false;

    async function renderPage() {
      setStatus("loading");

      try {
        const canvas = canvasRef.current;

        if (!canvas) {
          return;
        }

        const pdfjs = await loadPdfJs();
        const loadingTask = pdfjs.getDocument({ url });
        const pdf = await loadingTask.promise;

        if (pageNumber > pdf.numPages) {
          setStatus("skip");
          await pdf.cleanup();
          return;
        }

        const page = await pdf.getPage(pageNumber);
        const baseViewport = page.getViewport({ scale: 1 });
        const scale = pdfPreviewWidth / baseViewport.width;
        const viewport = page.getViewport({ scale });
        const previewContext = canvas.getContext("2d");
        const renderCanvas = document.createElement("canvas");
        const renderContext = renderCanvas.getContext("2d");

        if (!previewContext || !renderContext) {
          setStatus("error");
          await pdf.cleanup();
          return;
        }

        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        renderCanvas.width = Math.floor(viewport.width * pixelRatio);
        renderCanvas.height = Math.floor(viewport.height * pixelRatio);

        const renderTask = page.render({
          canvas: renderCanvas,
          canvasContext: renderContext,
          transform:
            pixelRatio === 1
              ? undefined
              : [pixelRatio, 0, 0, pixelRatio, 0, 0],
          viewport,
        });

        renderTaskRef.current = renderTask;
        await renderTask.promise;
        await pdf.cleanup();

        if (!isCancelled) {
          canvas.width = renderCanvas.width;
          canvas.height = renderCanvas.height;
          previewContext.clearRect(0, 0, canvas.width, canvas.height);
          previewContext.drawImage(renderCanvas, 0, 0);
          setStatus("ready");
        }
      } catch (error) {
        if (!isCancelled) {
          console.error("Failed to render media release PDF preview", error);
          setStatus("error");
        }
      }
    }

    renderPage();

    return () => {
      isCancelled = true;
      renderTaskRef.current?.cancel();
    };
  }, [pageNumber, url]);

  if (status === "skip") {
    return null;
  }

  return (
    <div className={`${className} bg-white`}>
      <canvas
        aria-label={title}
        className={`block h-full w-full transition-opacity duration-300 ${
          status === "ready" ? "opacity-100" : "opacity-0"
        }`}
        ref={canvasRef}
      />
      {status === "loading" ? (
        <div className="absolute inset-0 animate-pulse bg-white" />
      ) : null}
      {status === "error" ? (
        <div className="absolute inset-0 grid place-items-center bg-white px-3 text-center text-[10px] font-bold uppercase leading-tight text-[#0B3D25]">
          Preview unavailable
        </div>
      ) : null}
    </div>
  );
}

function PdfPreview({ release }: { release: MediaReleaseCard }) {
  if (release.preview.type !== "pdf") {
    return null;
  }

  const preview = release.preview;

  return (
    <div className="relative h-[78%] w-[68%]">
      {[2, 1].map((page) => (
        <PdfPageCanvas
          className={`absolute aspect-[210/297] w-[74%] overflow-hidden bg-white shadow-[0_7px_10px_rgba(0,0,0,0.2)] ${
            page === 1 ? "left-[4%] top-0 z-10" : "bottom-0 right-[4%] z-0"
          }`}
          key={page}
          pageNumber={page}
          title={`${preview.title} page ${page}`}
          url={preview.url}
        />
      ))}
    </div>
  );
}

function ImagePreview({ release }: { release: MediaReleaseCard }) {
  if (release.preview.type !== "image") {
    return null;
  }

  return (
    <Image
      alt={release.preview.image.alt}
      className="h-auto max-h-[78%] w-auto max-w-[78%] object-contain drop-shadow-[0_7px_7px_rgba(0,0,0,0.18)]"
      height={release.preview.image.height}
      src={release.preview.image.src}
      width={release.preview.image.width}
    />
  );
}

export function MediaReleasesCarousel({
  releases,
}: {
  releases: MediaReleaseCard[];
}) {
  const [startIndex, setStartIndex] = useState(0);

  const visibleReleases = useMemo(
    () =>
      Array.from(
        { length: Math.min(visibleCount, releases.length) },
        (_, index) => releases[(startIndex + index) % releases.length],
      ),
    [releases, startIndex],
  );

  function showPrevious() {
    setStartIndex((current) =>
      current === 0 ? releases.length - 1 : current - 1,
    );
  }

  function showNext() {
    setStartIndex((current) => (current + 1) % releases.length);
  }

  return (
    <section
      className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      style={{
        backgroundColor: "#FDF0E3",
        color: brandColors.darkGreen,
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-block text-4xl uppercase leading-none tracking-normal sm:text-5xl">
            {mediaPressReleaseMediaReleases.title}
          </h2>
          <p className="mt-4 text-2xl leading-tight sm:text-3xl">
            {mediaPressReleaseMediaReleases.intro}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {visibleReleases.map((release) => (
            <article className="text-center" key={release.id}>
              <a
                aria-label={`Read ${release.title}`}
                className="grid aspect-square place-items-center overflow-hidden rounded-[34px] px-8 py-9 shadow-[0_10px_22px_rgba(11,61,37,0.08)] transition hover:-translate-y-1 hover:shadow-[0_16px_28px_rgba(11,61,37,0.14)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 sm:px-10 lg:px-8 xl:px-12"
                href={release.href}
                rel="noopener noreferrer"
                target={release.href.startsWith("http") ? "_blank" : undefined}
                style={{ backgroundColor: brandColors.darkGreen }}
              >
                <PdfPreview release={release} />
                <ImagePreview release={release} />
              </a>

              {formatReleaseDate(release.publishedAt) ? (
                <p className="mt-6 text-sm font-bold uppercase tracking-normal opacity-75">
                  {formatReleaseDate(release.publishedAt)}
                </p>
              ) : null}

              <h3 className="mx-auto mt-2 min-h-[3rem] max-w-xs text-xl font-bold leading-tight">
                {release.title}
              </h3>

              <a
                className="mt-5 inline-flex min-h-10 items-center justify-center rounded-full px-8 py-2.5 text-base font-extrabold uppercase text-white transition hover:-translate-y-0.5 hover:shadow-[0_10px_18px_rgba(255,83,104,0.24)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4"
                href={release.href}
                rel="noopener noreferrer"
                target={release.href.startsWith("http") ? "_blank" : undefined}
                style={{
                  backgroundColor: brandColors.brightRed,
                  outlineColor: brandColors.darkGreen,
                }}
              >
                Read More
              </a>
            </article>
          ))}
        </div>

        {releases.length > visibleCount ? (
          <div className="mt-9 flex justify-center gap-3">
            <button
              aria-label="Show previous media releases"
              className="grid size-10 place-items-center rounded-full text-2xl text-white transition hover:scale-105"
              onClick={showPrevious}
              style={{ backgroundColor: brandColors.darkGreen }}
              type="button"
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              aria-label="Show next media releases"
              className="grid size-10 place-items-center rounded-full text-2xl transition hover:scale-105"
              onClick={showNext}
              style={{
                backgroundColor: "rgba(11,61,37,0.48)",
                color: "white",
              }}
              type="button"
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
