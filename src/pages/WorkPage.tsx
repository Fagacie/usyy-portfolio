import { useMemo, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  LayoutGrid,
  List,
  Search,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { BorderlessProjectCard } from "@/components/BorderlessProjectCard";

const EASE = [0.22, 1, 0.36, 1] as const;

const FILTER_TABS = [
  { id: "All", label: "All Builds" },
  { id: "Web & Software", label: "Web & Software" },
  { id: "GIS & IoT", label: "GIS & IoT" },
  { id: "Live", label: "Live Sites" },
] as const;

const PRIORITY_ORDER = [
  "etms-training-management",
  "survey-estimation-system",
  "psm-e-learning",
  "smart-campus-iot",
] as const;

const ORDERED_PROJECTS = [
  ...PRIORITY_ORDER.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(
    (p): p is (typeof PROJECTS)[number] => Boolean(p)
  ),
  ...PROJECTS.filter(
    (p) => !(PRIORITY_ORDER as readonly string[]).includes(p.slug)
  ),
];

const SPOTLIGHT_SLUGS = [
  "etms-training-management",
  "survey-estimation-system",
  "psm-e-learning",
] as const;

export function WorkPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [spotlightIdx, setSpotlightIdx] = useState(0);

  const spotlightList = useMemo(
    () =>
      SPOTLIGHT_SLUGS.map((slug) =>
        PROJECTS.find((p) => p.slug === slug)
      ).filter((p): p is (typeof PROJECTS)[number] => Boolean(p)),
    []
  );
  const activeSpotlight = spotlightList[spotlightIdx] ?? PROJECTS[0];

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
    <div className="bg-[#09090B] text-[#FAFAFA]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#27272A]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[340px] bg-[radial-gradient(ellipse_at_top,rgba(250,250,250,0.07),transparent_70%)]"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 pb-16 md:pt-36 md:pb-20 lg:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            Work
          </p>
          <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-[#FAFAFA]">
            Shipped platforms &amp; systems.
          </h1>
          <p className="mt-4 max-w-xl text-base text-[#A1A1AA]">
            {PROJECTS.length} documented builds ordered from largest enterprise
            platforms to focused web apps.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-16">
          {/* Interactive Flagship Spotlight */}
          {activeSpotlight && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Spotlight
                </p>
                <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#27272A] bg-[#111113] p-1">
                  {spotlightList.map((proj, idx) => {
                    const active = idx === spotlightIdx;
                    return (
                      <button
                        key={proj.slug}
                        type="button"
                        onClick={() => setSpotlightIdx(idx)}
                        className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "text-[#09090B] font-semibold"
                            : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="work-spotlight-pill"
                            transition={{ duration: 0.24, ease: EASE }}
                            className="absolute inset-0 rounded-full bg-[#FAFAFA]"
                          />
                        )}
                        <span className="relative z-10">{proj.shortTitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSpotlight.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#27272A] bg-[#111113] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] lg:grid-cols-12"
                >
                  <div className="photo-card relative aspect-[16/10] lg:aspect-auto lg:col-span-7 overflow-hidden bg-[#09090B]">
                    <img
                      src={activeSpotlight.image}
                      alt={activeSpotlight.shortTitle}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#111113]"
                    />
                  </div>

                  <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#09090B] px-3 py-1 font-mono text-[10px] text-[#FAFAFA]">
                        <span>{activeSpotlight.statusLabel}</span>
                      </span>
                      <h2 className="mt-4 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA]">
                        {activeSpotlight.shortTitle}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                        {activeSpotlight.shortOutcome}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {activeSpotlight.pills.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-[#27272A] bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <Link
                        to={`/projects/${activeSpotlight.slug}`}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#FAFAFA] px-5 text-xs font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
                      >
                        <span>View Case Study</span>
                        <ArrowRight size={14} />
                      </Link>
                      {activeSpotlight.liveUrl && (
                        <a
                          href={activeSpotlight.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#27272A] bg-[#09090B] px-4 text-xs font-medium text-[#FAFAFA] hover:border-zinc-500"
                        >
                          <span>Live Site</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* Filter Bar */}
          <div className="space-y-8">
            <div className="flex flex-col gap-4 rounded-2xl border border-[#27272A] bg-[#111113] p-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-1">
                {FILTER_TABS.map((tab) => {
                  const active = category === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCategory(tab.id)}
                      className={`relative cursor-pointer rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                        active
                          ? "text-[#09090B] font-semibold"
                          : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="work-cat-pill"
                          transition={{ duration: 0.22, ease: EASE }}
                          className="absolute inset-0 rounded-xl bg-[#FAFAFA]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 sm:w-52 sm:flex-initial">
                  <Search
                    size={14}
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-zinc-500"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter by stack..."
                    aria-label="Filter projects"
                    className="h-9 w-full rounded-xl border border-[#27272A] bg-[#09090B] pr-8 pl-8 text-xs text-[#FAFAFA] placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-zinc-500 hover:text-[#FAFAFA]"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>

                <div className="inline-flex items-center rounded-xl border border-[#27272A] bg-[#09090B] p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
                      viewMode === "grid"
                        ? "text-[#09090B] font-semibold"
                        : "text-[#A1A1AA]"
                    }`}
                  >
                    {viewMode === "grid" && (
                      <motion.span
                        layoutId="work-mode-pill"
                        transition={{ duration: 0.2, ease: EASE }}
                        className="absolute inset-0 rounded-lg bg-[#FAFAFA]"
                      />
                    )}
                    <LayoutGrid size={13} className="relative z-10" />
                    <span className="relative z-10">Visual</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
                      viewMode === "list"
                        ? "text-[#09090B] font-semibold"
                        : "text-[#A1A1AA]"
                    }`}
                  >
                    {viewMode === "list" && (
                      <motion.span
                        layoutId="work-mode-pill"
                        transition={{ duration: 0.2, ease: EASE }}
                        className="absolute inset-0 rounded-lg bg-[#FAFAFA]"
                      />
                    )}
                    <List size={13} className="relative z-10" />
                    <span className="relative z-10">Index</span>
                  </button>
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-[#27272A] bg-[#111113] p-12 text-center">
                <p className="text-sm text-[#A1A1AA]">
                  No matching projects found.
                </p>
              </div>
            ) : viewMode === "grid" ? (
              <motion.div
                layout
                className="grid grid-cols-1 gap-6 md:grid-cols-2"
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map((project, idx) => (
                    <BorderlessProjectCard
                      key={project.slug}
                      project={project}
                      index={idx}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="divide-y divide-[#27272A] overflow-hidden rounded-2xl border border-[#27272A] bg-[#111113]">
                {filtered.map((project) => (
                  <Link
                    key={project.slug}
                    to={`/projects/${project.slug}`}
                    className="group flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-zinc-900/70 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[11px] text-zinc-500">
                          {project.code}
                        </span>
                        <h3 className="font-heading text-base font-semibold text-[#FAFAFA] truncate">
                          {project.shortTitle}
                        </h3>
                      </div>
                      <p className="mt-0.5 text-xs text-[#A1A1AA] truncate">
                        {project.shortOutcome}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                      {project.pills.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-[#27272A] bg-[#09090B] px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]"
                        >
                          {t}
                        </span>
                      ))}
                      <ArrowUpRight
                        size={15}
                        className="ml-1 text-zinc-500 group-hover:text-[#FAFAFA]"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
