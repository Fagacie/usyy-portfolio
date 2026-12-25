import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Download, ExternalLink, FileCheck2, X } from "lucide-react";
import { IUP_RESEARCH } from "@/data/portfolio";
import { Button, ButtonLink } from "@/components/ui";

export function ResearchPage() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [activeCertIndex, setActiveCertIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const photos = IUP_RESEARCH.photos;
  const certs = IUP_RESEARCH.certificates;
  const currentPhoto = photos[activePhotoIndex] ?? photos[0];
  const activeCert = activeCertIndex === null ? null : (certs[activeCertIndex] ?? null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeCertIndex !== null && !dialog.open) dialog.showModal();
    else if (activeCertIndex === null && dialog.open) dialog.close();
  }, [activeCertIndex]);

  function moveCert(dir: -1 | 1) {
    setActiveCertIndex((cur) => {
      if (cur === null || certs.length < 2) return cur;
      return (cur + dir + certs.length) % certs.length;
    });
  }

  return (
    <div className="text-fg">
      {/* 1. Paper & Interactive 3-Photo Switcher (Zero Cards) */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-7">
              <p className="text-sm font-medium text-sage">
                {IUP_RESEARCH.shortConference}, {IUP_RESEARCH.date}
              </p>

              <h1 className="mt-3 min-w-0 break-words font-heading text-3xl leading-[1.1] font-bold tracking-tight text-fg sm:text-4xl lg:text-[2.75rem]">
                {IUP_RESEARCH.paperTitle}
              </h1>

              <p className="mt-4 text-sm text-fg-secondary">
                Oral presentation at {IUP_RESEARCH.institution} with co-author{" "}
                <span className="font-medium text-fg">
                  {IUP_RESEARCH.coAuthor}
                </span>
                .
              </p>

              <p className="mt-8 max-w-[65ch] text-base leading-[1.8] text-fg-secondary">
                {IUP_RESEARCH.abstract}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink
                  to={`/projects/${IUP_RESEARCH.relatedProjectSlug}`}
                  variant="primary"
                  size="md"
                >
                  <BookOpen size={15} aria-hidden="true" />
                  <span>Inspect PSM platform</span>
                </ButtonLink>

                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => setActiveCertIndex(0)}
                >
                  <FileCheck2 size={15} aria-hidden="true" />
                  <span>Verify certificates ({certs.length})</span>
                </Button>
              </div>
            </div>

            {/* Interactive Conference Photo Gallery */}
            <div className="min-w-0 lg:col-span-5">
              {currentPhoto && (
                <figure>
                  <div className="photo-card aspect-[4/4.4] w-full overflow-hidden rounded-2xl border border-line bg-canvas-alt">
                    <img
                      src={currentPhoto.src}
                      alt={currentPhoto.caption}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-3 text-sm leading-relaxed text-fg-secondary">
                    {currentPhoto.caption}
                  </figcaption>
                </figure>
              )}

              {photos.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Conference photographs"
                  className="mt-4 grid grid-cols-3 gap-2.5"
                >
                  {photos.map((photo, idx) => {
                    const selected = idx === activePhotoIndex;
                    return (
                      <button
                        key={photo.src}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-label={`Show photograph ${idx + 1}`}
                        onClick={() => setActivePhotoIndex(idx)}
                        className={`photo-card aspect-[16/10] cursor-pointer overflow-hidden rounded-lg border-2 transition-opacity duration-200 ${
                          selected
                            ? "border-sage opacity-100"
                            : "border-transparent opacity-60 hover:opacity-90"
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. User Evaluation (Card-Free Horizontal Score Bars) */}
      <section className="border-t border-line py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-fg">
                User evaluation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                {IUP_RESEARCH.evaluation.totalRespondents} respondents on a{" "}
                {IUP_RESEARCH.evaluation.scale}.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="divide-y divide-line">
                {IUP_RESEARCH.evaluation.roles.map((entry) => {
                  const pct = Math.min(
                    100,
                    Math.round((Number(entry.mean) / 5) * 100),
                  );
                  return (
                    <li key={entry.role} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                          <h3 className="font-heading text-base font-semibold text-fg">
                            {entry.role}
                          </h3>
                          <span className="text-xs tabular-nums text-fg-muted">
                            n = {entry.count}
                          </span>
                        </div>
                        <p className="font-heading text-xl font-semibold tabular-nums text-sage">
                          {entry.mean}
                          <span className="ml-1 text-sm font-normal text-fg-muted">
                            / 5
                          </span>
                        </p>
                      </div>

                      <div
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-hover"
                      >
                        <div
                          className="h-full rounded-full bg-sage"
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <p className="mt-2 text-sm text-fg-secondary">
                        {entry.highlight}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* On-Demand Certificate Verification Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="research-cert-title"
        onCancel={(e) => {
          e.preventDefault();
          setActiveCertIndex(null);
        }}
        onClose={() => setActiveCertIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setActiveCertIndex(null);
        }}
        className="m-auto max-h-[94dvh] w-[min(96vw,1080px)] max-w-none overflow-hidden rounded-2xl border border-line bg-canvas p-0 text-fg shadow-2xl backdrop:bg-black/80"
      >
        {activeCert && (
          <div className="flex max-h-[94dvh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
              <div className="min-w-0">
                <p className="text-xs text-fg-muted">{activeCert.date}</p>
                <h2
                  id="research-cert-title"
                  className="mt-0.5 truncate font-heading text-base font-semibold text-fg"
                >
                  {activeCert.title}
                </h2>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <a
                  href={activeCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-surface px-3.5 text-xs font-medium text-fg transition-colors hover:bg-surface-hover"
                >
                  <span>Open</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
                <a
                  href={activeCert.file}
                  download
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-accent px-3.5 text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-strong"
                >
                  <Download size={13} aria-hidden="true" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                {certs.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous certificate"
                      onClick={() => moveCert(-1)}
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-fg-secondary hover:bg-surface hover:text-fg"
                    >
                      <ArrowLeft size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next certificate"
                      onClick={() => moveCert(1)}
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-fg-secondary hover:bg-surface hover:text-fg"
                    >
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  aria-label="Close certificate viewer"
                  onClick={() => setActiveCertIndex(null)}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-fg-secondary hover:bg-surface hover:text-fg"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-canvas-alt p-4">
              <iframe
                src={`${activeCert.file}#view=FitH`}
                title={activeCert.title}
                className="h-[72dvh] w-full rounded-xl border border-line bg-white"
              />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
