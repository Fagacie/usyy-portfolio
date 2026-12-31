import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

type Props = {
  screenshots: NonNullable<ProjectItem["screenshots"]>;
  note?: string;
};

export function ProjectScreenshotGallery({ screenshots, note }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeScreenshot =
    activeIndex === null ? null : (screenshots[activeIndex] ?? null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  function move(direction: -1 | 1) {
    setActiveIndex((current) => {
      if (current === null || screenshots.length < 2) return current;
      return (current + direction + screenshots.length) % screenshots.length;
    });
  }

  if (screenshots.length === 0) return null;

  const total = screenshots.length;
  const gridColumns =
    total === 1
      ? "grid-cols-1 max-w-4xl"
      : total >= 5
        ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        : "grid-cols-1 md:grid-cols-2";

  return (
    <section
      id="screens"
      aria-labelledby="project-screenshots-heading"
      className="py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-8 flex items-baseline justify-between gap-4">
          <h2
            id="project-screenshots-heading"
            className="font-heading text-2xl font-semibold tracking-tight text-fg sm:text-3xl"
          >
            Product screens
          </h2>
          <span className="text-xs text-fg-muted">
            {total} {total === 1 ? "screen" : "screens"}
          </span>
        </div>

        <ul className={`grid gap-7 ${gridColumns}`}>
          {screenshots.map((screenshot, index) => {
            const isContain = screenshot.fit === "contain";
            return (
              <li key={screenshot.src} className="min-w-0">
                <figure className="flex h-full flex-col">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`View ${screenshot.title} full size`}
                    onClick={() => setActiveIndex(index)}
                    className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-surface text-left ring-1 ring-line transition-colors duration-200 hover:ring-line-strong"
                  >
                    <span className="relative block aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={screenshot.src}
                        alt={screenshot.alt}
                        loading="lazy"
                        decoding="async"
                        className={`block h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none ${
                          isContain
                            ? "object-contain p-3"
                            : "object-cover object-top"
                        }`}
                      />
                    </span>
                  </button>

                  <figcaption className="mt-3.5">
                    <h3 className="text-sm font-semibold text-fg">
                      {screenshot.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-fg-secondary">
                      {screenshot.caption}
                    </p>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>

        {note && (
          <p className="mt-6 max-w-[65ch] text-xs leading-relaxed text-fg-muted">
            Note: {note}
          </p>
        )}

        <dialog
          ref={dialogRef}
          aria-labelledby="project-screenshot-dialog-title"
          aria-describedby="project-screenshot-dialog-caption"
          onCancel={(event) => {
            event.preventDefault();
            setActiveIndex(null);
          }}
          onClose={() => setActiveIndex(null)}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              move(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              move(1);
            } else if (event.key === "Escape") {
              event.preventDefault();
              setActiveIndex(null);
            }
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveIndex(null);
            }
          }}
          className="m-auto max-h-[94dvh] w-[min(96vw,1280px)] max-w-none overflow-hidden rounded-2xl border border-line bg-canvas p-0 text-fg shadow-2xl backdrop:bg-black/80"
        >
          {activeScreenshot && activeIndex !== null && (
            <div className="flex max-h-[94dvh] flex-col">
              <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
                <div className="flex min-w-0 items-baseline gap-3">
                  <span className="shrink-0 text-xs tabular-nums text-fg-muted">
                    {activeIndex + 1} / {total}
                  </span>
                  <h2
                    id="project-screenshot-dialog-title"
                    className="truncate text-sm font-semibold text-fg"
                  >
                    {activeScreenshot.title}
                  </h2>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  {total > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous screenshot"
                        onClick={() => move(-1)}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-fg-secondary transition-colors hover:bg-surface hover:text-fg"
                      >
                        <ArrowLeft size={16} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next screenshot"
                        onClick={() => move(1)}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-fg-secondary transition-colors hover:bg-surface hover:text-fg"
                      >
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    aria-label="Close viewer"
                    onClick={() => setActiveIndex(null)}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-fg-secondary transition-colors hover:bg-surface hover:text-fg"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex min-h-0 flex-1 items-center justify-center bg-canvas-alt p-4">
                <img
                  src={activeScreenshot.src}
                  alt={activeScreenshot.alt}
                  className="block max-h-[72dvh] w-auto max-w-full rounded-lg object-contain"
                />
              </div>

              <p
                id="project-screenshot-dialog-caption"
                className="border-t border-line px-5 py-3.5 text-sm leading-relaxed text-fg-secondary"
              >
                {activeScreenshot.caption}
              </p>
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}
