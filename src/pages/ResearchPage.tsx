import { useState } from "react";
import { BookOpen } from "lucide-react";
import { IUP_RESEARCH } from "@/data/portfolio";
import { ButtonLink } from "@/components/ui";

export function ResearchPage() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const photos = IUP_RESEARCH.photos;
  const currentPhoto = photos[activePhotoIndex] ?? photos[0];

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

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink
                  to={`/projects/${IUP_RESEARCH.relatedProjectSlug}`}
                  variant="primary"
                  size="md"
                >
                  <BookOpen size={15} aria-hidden="true" />
                  <span>Inspect PSM platform</span>
                </ButtonLink>

                <span className="text-xs text-fg-muted">
                  Conference certificates available upon request.
                </span>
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
    </div>
  );
}
