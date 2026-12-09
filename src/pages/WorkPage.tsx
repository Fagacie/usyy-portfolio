import { useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, LayoutGrid, List, Search, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { BorderlessProjectCard } from "@/components/BorderlessProjectCard";

const FILTER_TABS = [
  { id: "All", label: "All" },
  { id: "Web & Software", label: "Web & Software" },
  { id: "GIS & IoT", label: "GIS & IoT" },
  { id: "Live", label: "Live" },
] as const;

type FilterId = (typeof FILTER_TABS)[number]["id"];

const PRIORITY_ORDER = [
  "etms-training-management",
  "psm-e-learning",
  "survey-estimation-system",
  "smart-campus-iot",
  "travel-visa-platform",
  "nmcim-community-website",
  "weatherhub",
] as const;

const ORDERED_PROJECTS: ProjectItem[] = [
  ...PRIORITY_ORDER.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(
    (p): p is ProjectItem => Boolean(p),
  ),
  ...PROJECTS.filter(
    (p) => !(PRIORITY_ORDER as readonly string[]).includes(p.slug),
  ),
];

export function WorkPage() {
  const [category, setCategory] = useState<FilterId>("All");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ORDERED_PROJECTS.filter((p) => {
      const catOk =
        category === "All"
          ? true
          : category === "Live"
            ? Boolean(p.liveUrl)
            : p.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.shortTitle.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  return (
    <div className="text-fg">
      <section className="pt-28 pb-10 md:pt-36 md:pb-12">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-fg sm:text-5xl">
            Work
          </h1>
          <p className="mt-3 max-w-xl text-base text-fg-secondary sm:text-lg">
            {PROJECTS.length} software systems, geospatial tools, and connected
            hardware builds.
          </p>

          {/* Clean filter toolbar */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {FILTER_TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(tab.id)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-sm transition-colors ${
                      active
                        ? "bg-accent font-medium text-accent-fg"
                        : "text-fg-secondary hover:bg-surface hover:text-fg"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-56 sm:flex-initial">
                <Search
                  size={14}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-fg-muted"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search stack..."
                  aria-label="Search projects"
                  className="h-9 w-full rounded-full bg-surface pr-8 pl-9 text-sm text-fg placeholder:text-fg-muted focus:ring-2 focus:ring-accent focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-fg-muted hover:text-fg"
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="inline-flex items-center rounded-full bg-surface p-0.5">
                <button
                  type="button"
                  aria-pressed={viewMode === "grid"}
                  aria-label="Grid view"
                  onClick={() => setViewMode("grid")}
                  className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors ${
                    viewMode === "grid"
                      ? "bg-canvas text-fg shadow-xs"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  <LayoutGrid size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === "list"}
                  aria-label="List view"
                  onClick={() => setViewMode("list")}
                  className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors ${
                    viewMode === "list"
                      ? "bg-canvas text-fg shadow-xs"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  <List size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          {filtered.length === 0 ? (
            <p className="py-16 text-center text-sm text-fg-secondary">
              No projects match &ldquo;{query}&rdquo;.
            </p>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
              {filtered.map((project, index) => (
                <BorderlessProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {filtered.map((project) => (
                <li key={project.slug}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <h2 className="font-heading text-base font-semibold text-fg transition-colors group-hover:text-accent">
                        {project.shortTitle}
                      </h2>
                      <p className="mt-0.5 truncate text-sm text-fg-secondary">
                        {project.shortOutcome}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 text-xs text-fg-muted">
                      <span>{project.pills.join(" · ")}</span>
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
