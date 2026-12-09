import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  ShieldCheck,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  AWARDS,
  type AwardCategory,
  type AwardItem,
} from "@/data/portfolio";

type FilterValue = "all" | AwardCategory;

const CATEGORIES: Array<{ id: FilterValue; label: string }> = [
  { id: "all", label: "All" },
  { id: "competition", label: "Competitions" },
  { id: "research", label: "Research" },
  { id: "academic", label: "Academic" },
  { id: "leadership", label: "Leadership" },
  { id: "development", label: "Development" },
];

const CATEGORY_ICON: Record<AwardCategory, LucideIcon> = {
  competition: Award,
  research: BookOpen,
  academic: GraduationCap,
  leadership: Users,
  development: ShieldCheck,
};

function isPdf(file: string | null) {
  return Boolean(file && file.toLowerCase().endsWith(".pdf"));
}

export function AwardsPage() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = useMemo(
    () =>
      filter === "all"
        ? AWARDS
        : AWARDS.filter((item) => item.category === filter),
    [filter],
  );

  const counts = useMemo(() => {
    const map: Record<FilterValue, number> = {
      all: AWARDS.length,
      competition: 0,
      research: 0,
      academic: 0,
      leadership: 0,
      development: 0,
    };
    for (const item of AWARDS) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const activeAward: AwardItem | null =
    activeIndex === null ? null : (visible[activeIndex] ?? null);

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
      if (current === null || visible.length < 2) return current;
      return (current + direction + visible.length) % visible.length;
    });
  }

  return (
    <div className="text-fg">
      {/* Header */}
      <section className="pt-28 pb-10 md:pt-36 md:pb-12">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <p className="text-sm font-semibold text-accent">
            Verified credentials
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-fg sm:text-5xl">
            Awards &amp; recognition
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-secondary sm:text-lg">
            {AWARDS.length} documented records spanning competition prizes,
            conference presentations, academic honours, leadership appointments,
            and international training. Certificates remain private until
            opened for verification.
          </p>

          {/* Category filter bar */}
          <div
            role="tablist"
            aria-label="Filter credentials by category"
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(cat.id);
                    setActiveIndex(null);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-sm transition-colors ${
                    active
                      ? "bg-accent font-medium text-accent-fg"
                      : "bg-surface text-fg-secondary hover:bg-surface-hover hover:text-fg"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-xs ${
                      active ? "text-accent-fg/80" : "text-fg-muted"
                    }`}
                  >
                    {counts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Credentials Register */}
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <ul className="divide-y divide-line border-t border-b border-line">
            {visible.map((award, index) => {
              const Icon = CATEGORY_ICON[award.category];
              return (
                <li
                  key={award.id}
                  className="grid grid-cols-1 gap-4 py-7 transition-colors md:grid-cols-12 md:items-start md:gap-8"
                >
                  {/* Left: Category & date */}
                  <div className="flex items-center gap-2.5 md:col-span-3 md:flex-col md:items-start md:gap-1.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                      <Icon size={14} aria-hidden="true" />
                      {award.categoryLabel}
                    </span>
                    <span className="text-xs text-fg-muted">{award.date}</span>
                  </div>

                  {/* Center: Title, issuer, description */}
                  <div className="min-w-0 md:col-span-6">
                    <h2 className="font-heading text-lg font-semibold tracking-tight text-fg">
                      {award.title}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-fg-secondary">
                      {award.issuer}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                      {award.description}
                    </p>
                    {award.paperTitle && (
                      <p className="mt-2 text-xs text-fg-muted">
                        Paper: &ldquo;{award.paperTitle}&rdquo;
                      </p>
                    )}
                  </div>

                  {/* Right: On-demand verification trigger */}
                  <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:justify-end">
                    {award.file && (
                      <button
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full bg-surface px-4 text-xs font-medium text-fg transition-colors hover:bg-accent hover:text-accent-fg"
                      >
                        <FileCheck2 size={14} aria-hidden="true" />
                        <span>Verify document</span>
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* On-Demand Certificate Verification Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="award-dialog-title"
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
        className="m-auto max-h-[94dvh] w-[min(96vw,1080px)] max-w-none overflow-hidden rounded-2xl border border-line bg-canvas p-0 text-fg shadow-2xl backdrop:bg-black/80"
      >
        {activeAward && activeIndex !== null && (
          <div className="flex max-h-[94dvh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-accent">
                  {activeAward.categoryLabel} &middot; {activeAward.date}
                </p>
                <h2
                  id="award-dialog-title"
                  className="mt-0.5 truncate font-heading text-base font-semibold text-fg"
                >
                  {activeAward.title}
                </h2>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {activeAward.file && (
                  <a
                    href={activeAward.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-surface px-3.5 text-xs font-medium text-fg transition-colors hover:bg-surface-hover"
                  >
                    <span>Open file</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
                {visible.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous credential"
                      onClick={() => move(-1)}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-fg-secondary transition-colors hover:bg-surface hover:text-fg"
                    >
                      <ArrowLeft size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next credential"
                      onClick={() => move(1)}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-fg-secondary transition-colors hover:bg-surface hover:text-fg"
                    >
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  aria-label="Close document viewer"
                  onClick={() => setActiveIndex(null)}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-fg-secondary transition-colors hover:bg-surface hover:text-fg"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center bg-canvas-alt p-4">
              {activeAward.file && isPdf(activeAward.file) ? (
                <iframe
                  src={`${activeAward.file}#view=FitH`}
                  title={activeAward.title}
                  className="h-[72dvh] w-full rounded-xl border border-line bg-white"
                />
              ) : activeAward.file ? (
                <img
                  src={activeAward.file}
                  alt={activeAward.title}
                  className="block max-h-[72dvh] w-auto max-w-full rounded-xl object-contain"
                />
              ) : (
                <p className="py-12 text-sm text-fg-secondary">
                  Document unavailable for inline preview.
                </p>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
