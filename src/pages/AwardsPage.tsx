import { useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { AWARDS, type AwardCategory } from "@/data/portfolio";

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

export function AwardsPage() {
  const [filter, setFilter] = useState<FilterValue>("all");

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

  return (
    <div className="text-fg">
      {/* Header */}
      <section className="pt-28 pb-10 md:pt-36 md:pb-12">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-fg sm:text-5xl">
            Awards &amp; recognition
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-secondary sm:text-lg">
            {AWARDS.length} selected records spanning competition prizes,
            conference presentations, academic honours, leadership appointments,
            and international training. Supporting certificates are available
            upon request.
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
                  onClick={() => setFilter(cat.id)}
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
            {visible.map((award) => {
              const Icon = CATEGORY_ICON[award.category];
              return (
                <li
                  key={award.id}
                  className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-start md:gap-8"
                >
                  <div className="flex items-center gap-2.5 md:col-span-3 md:flex-col md:items-start md:gap-1.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                      <Icon size={14} aria-hidden="true" />
                      {award.categoryLabel}
                    </span>
                    <span className="text-xs text-fg-muted">{award.date}</span>
                  </div>

                  <div className="min-w-0 md:col-span-9">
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
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
