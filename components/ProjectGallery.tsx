"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageIcon, X, ZoomIn } from "lucide-react";

import type { ProjectScreenshot } from "@/data/projects";

interface ProjectGalleryProps {
  title: string;
  screenshots: ProjectScreenshot[];
}

export default function ProjectGallery({ title, screenshots }: ProjectGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const open = (index: number) => setActiveIndex(index);
  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setActiveIndex((current) =>
        current === null ? current : (current + delta + screenshots.length) % screenshots.length,
      ),
    [screenshots.length],
  );

  // Sync the native <dialog> with state. showModal() gives us focus trapping,
  // Escape-to-close, and focus restoration to the thumbnail that opened it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  if (screenshots.length === 0) {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-300 bg-linear-to-br from-slate-50 to-blue-50 p-8 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-white text-blue-600 shadow-sm ring-1 ring-slate-200">
          <ImageIcon size={26} aria-hidden="true" />
        </span>
        <p className="text-lg font-semibold text-slate-800">Project preview coming soon</p>
        <p className="max-w-xs text-sm text-slate-500">
          Screenshots of {title} will be added as development progresses.
        </p>
      </div>
    );
  }

  const active = activeIndex === null ? null : screenshots[activeIndex];
  const [first, ...rest] = screenshots;

  const thumbnail = (shot: ProjectScreenshot, index: number, sizes: string) => (
    <figure key={shot.caption}>
      <button
        type="button"
        onClick={() => open(index)}
        className="group relative block w-full overflow-hidden rounded-lg bg-slate-900 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        aria-label={`Enlarge screenshot: ${shot.caption}`}
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          sizes={sizes}
          placeholder="blur"
          className="h-auto w-full transition duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-slate-900/0 opacity-0 transition group-hover:bg-slate-900/35 group-hover:opacity-100 group-focus-visible:bg-slate-900/35 group-focus-visible:opacity-100">
          <span className="flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-sm font-medium text-slate-900">
            <ZoomIn size={16} aria-hidden="true" />
            View larger
          </span>
        </span>
      </button>
      <figcaption className="mt-2 text-sm text-slate-500">{shot.caption}</figcaption>
    </figure>
  );

  return (
    <>
      <div className="space-y-4">
        {thumbnail(first, 0, "(min-width: 1024px) 640px, 100vw")}
        {rest.length > 0 && (
          <div className="grid grid-cols-2 items-start gap-4">
            {rest.map((shot, i) => thumbnail(shot, i + 1, "(min-width: 1024px) 320px, 50vw"))}
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => {
          document.body.style.overflow = "";
          close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label={`${title} screenshots`}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-slate-950/90"
      >
        {active && (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-4 p-4 sm:p-10"
            onClick={(e) => {
              // Clicking the dark area around the image closes the viewer.
              if (e.target === e.currentTarget) close();
            }}
          >
            <button
              type="button"
              onClick={close}
              className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
              aria-label="Close enlarged screenshot"
            >
              <X size={24} aria-hidden="true" />
            </button>

            <Image
              src={active.src}
              alt={active.alt}
              sizes="100vw"
              quality={90}
              className="h-auto max-h-[80vh] w-auto max-w-full rounded-lg shadow-2xl"
            />

            <div className="flex items-center gap-4 text-white">
              {screenshots.length > 1 && (
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="rounded-full bg-white/10 p-2 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
              )}
              <p className="text-center text-sm sm:text-base" aria-live="polite">
                {active.caption}
                <span className="ml-2 text-slate-400">
                  {(activeIndex ?? 0) + 1} / {screenshots.length}
                </span>
              </p>
              {screenshots.length > 1 && (
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="rounded-full bg-white/10 p-2 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
