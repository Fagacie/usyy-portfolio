import { useState } from "react";
import { Link, useParams } from "react-router";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  Github,
  Link2,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import { PROJECTS } from "@/data/portfolio";
import { BorderlessProjectCard } from "@/components/BorderlessProjectCard";

const EASE = [0.22, 1, 0.36, 1] as const;

const DECK_TABS = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "deliverables", label: "Deliverables" },
] as const;

type DeckTab = (typeof DECK_TABS)[number]["id"];

export function CaseStudyPage() {
  const { slug } = useParams();
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? PROJECTS[idx] : null;

  const [activeTab, setActiveTab] = useState<DeckTab>("overview");
  const [openDecision, setOpenDecision] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (!project) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#09090B] px-6 text-center">
        <h1 className="font-heading text-4xl font-bold text-[#FAFAFA]">
          Project not found
        </h1>
        <Link
          to="/work"
          className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-[#FAFAFA] px-5 text-xs font-semibold text-[#09090B]"
        >
          <ArrowLeft size={14} />
          <span>Back to Work</span>
        </Link>
      </div>
    );
  }

  const prevProject = idx > 0 ? PROJECTS[idx - 1] : null;
  const nextProject = idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : null;
  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  const stageCols =
    project.stages.length <= 2
      ? "md:grid-cols-2"
      : project.stages.length === 3
        ? "md:grid-cols-3"
        : "md:grid-cols-2 lg:grid-cols-4";

  const deliverableCols =
    project.deliverables.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Case study link copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy link.");
    }
  }

  return (
    <div className="bg-[#09090B] text-[#FAFAFA]">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[#FAFAFA]"
      />

      {/* Hero Banner */}
      <section className="border-b border-[#27272A] pt-28 pb-14 md:pt-32 md:pb-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#111113] px-3.5 py-1.5 text-xs font-medium text-[#A1A1AA] hover:border-zinc-500 hover:text-[#FAFAFA]"
            >
              <ArrowLeft size={13} />
              <span>All Work</span>
            </Link>

            <button
              type="button"
              onClick={copyLink}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#27272A] bg-[#111113] px-3.5 py-1.5 text-xs font-medium text-[#A1A1AA] hover:border-zinc-500 hover:text-[#FAFAFA]"
            >
              {copied ? <Check size={12} /> : <Link2 size={12} />}
              <span>{copied ? "Copied" : "Copy Link"}</span>
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="photo-card relative flex min-h-[340px] sm:min-h-[400px] w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#111113] p-6 sm:p-10"
          >
            <img
              src={project.image}
              alt={project.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20"
            />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 font-mono text-[11px] text-[#FAFAFA] backdrop-blur-md">
                <span>{project.statusLabel}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 font-mono text-[11px] text-zinc-300 backdrop-blur-md">
                <Clock size={12} />
                <span>{project.timeline}</span>
              </span>
            </div>

            <div className="relative z-10 mt-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-[#FAFAFA]">
                  {project.shortTitle}
                </h1>
                <p className="mt-3 text-sm sm:text-base text-zinc-300">
                  {project.shortOutcome}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#FAFAFA] px-5 text-xs font-semibold text-[#09090B] hover:bg-zinc-200"
                  >
                    <span>{project.liveLabel || "Live Site"}</span>
                    <ExternalLink size={13} />
                  </a>
                )}
                {project.researchUrl && (
                  <Link
                    to={project.researchUrl}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/20 bg-black/60 px-5 text-xs font-medium text-[#FAFAFA] backdrop-blur-md hover:bg-black/80"
                  >
                    <span>IUP 2026 Research</span>
                    <ArrowRight size={13} />
                  </Link>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-black/60 px-5 text-xs font-medium text-[#FAFAFA] backdrop-blur-md hover:bg-black/80"
                  >
                    <Github size={14} />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Unified Tabbed Case Study Deck */}
      <section className="border-b border-[#27272A] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex w-fit items-center gap-1 rounded-full border border-[#27272A] bg-[#111113] p-1">
              {DECK_TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "text-[#09090B] font-semibold"
                        : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="portfolio-case-tab"
                        transition={{ duration: 0.24, ease: EASE }}
                        className="absolute inset-0 rounded-full bg-[#FAFAFA]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] text-zinc-500">
              {project.subcategory}
            </span>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 divide-y divide-[#27272A] overflow-hidden rounded-2xl border border-[#27272A] bg-[#111113] md:grid-cols-3 md:divide-x md:divide-y-0">
                  {[
                    { label: "Challenge", value: project.challenge },
                    { label: "Solution", value: project.solution },
                    { label: "Outcome", value: project.outcome },
                  ].map((item) => (
                    <div key={item.label} className="p-6 sm:p-7">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        {item.label}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#27272A] bg-[#111113] px-3.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "architecture" && (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: EASE }}
                className={`grid grid-cols-1 divide-y divide-[#27272A] overflow-hidden rounded-2xl border border-[#27272A] bg-[#111113] ${stageCols} md:divide-x md:divide-y-0`}
              >
                {project.stages.map((stage) => (
                  <div key={stage.stageNumber} className="p-6">
                    <div className="flex items-baseline justify-between border-b border-[#27272A] pb-4">
                      <h2 className="font-heading text-sm font-semibold text-[#FAFAFA]">
                        {stage.stageLabel}
                      </h2>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {stage.stageNumber}
                      </span>
                    </div>
                    <ul className="mt-5 space-y-4">
                      {stage.nodes.map((node) => (
                        <li key={node.title}>
                          <p className="text-sm font-medium text-[#FAFAFA]">
                            {node.title}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-zinc-500">
                            {node.tag}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "deliverables" && (
              <motion.div
                key="deliverables"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: EASE }}
                className={`grid grid-cols-1 gap-5 ${deliverableCols}`}
              >
                {project.deliverables.map((feat, i) => (
                  <div
                    key={feat.title}
                    className="rounded-2xl border border-[#27272A] bg-[#111113] p-6 sm:p-7"
                  >
                    <span className="font-mono text-xs text-zinc-500">
                      0{i + 1}
                    </span>
                    <h2 className="mt-3 font-heading text-lg font-semibold text-[#FAFAFA]">
                      {feat.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {feat.description}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Collapsible Decisions */}
      {project.decisions.length > 0 && (
        <section className="border-b border-[#27272A] py-16">
          <div className="mx-auto max-w-6xl px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                Engineering Notes
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#FAFAFA]">
                Key trade-offs.
              </h2>
            </div>
            <div className="lg:col-span-8 divide-y divide-[#27272A] rounded-2xl border border-[#27272A] bg-[#111113] px-6">
              {project.decisions.map((item, i) => {
                const open = openDecision === i;
                return (
                  <div key={item.challenge} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenDecision(open ? null : i)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <span className="text-sm sm:text-base font-medium text-[#FAFAFA]">
                        {item.challenge}
                      </span>
                      <motion.span
                        animate={{ rotate: open ? 45 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#27272A] bg-[#09090B] text-[#A1A1AA]"
                      >
                        <Plus size={13} />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 pr-8 text-sm leading-relaxed text-[#A1A1AA]">
                            {item.decision}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Prev/Next + Related */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-[#27272A] bg-[#111113] p-5 hover:border-zinc-600"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Previous Build
                  </p>
                  <p className="mt-1 font-heading text-sm font-semibold text-[#FAFAFA]">
                    {prevProject.shortTitle}
                  </p>
                </div>
                <ArrowLeft
                  size={16}
                  className="text-zinc-500 group-hover:text-[#FAFAFA]"
                />
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-[#27272A] bg-[#111113] p-5 hover:border-zinc-600"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Next Build
                  </p>
                  <p className="mt-1 font-heading text-sm font-semibold text-[#FAFAFA]">
                    {nextProject.shortTitle}
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="text-zinc-500 group-hover:text-[#FAFAFA]"
                />
              </Link>
            )}
          </div>

          <div>
            <h2 className="mb-8 font-heading text-2xl font-bold tracking-tight text-[#FAFAFA]">
              More builds.
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {related.map((rel, i) => (
                <BorderlessProjectCard key={rel.slug} project={rel} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
