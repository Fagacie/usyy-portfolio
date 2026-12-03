import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileText,
  X,
} from "lucide-react";
import { AWARDS, type AwardCategory, type AwardItem } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

const AWARD_TABS: Array<{ id: "all" | AwardCategory; label: string }> = [
  { id: "all", label: `All (${AWARDS.length})` },
  { id: "research", label: "Research & Conferences" },
  { id: "competition", label: "Competitions & Awards" },
  { id: "academic", label: "Academic Recognition" },
  { id: "development", label: "Professional Development" },
  { id: "leadership", label: "Leadership & Service" },
];

function CertificateDisplay({
  item,
  onInspect,
}: {
  item: AwardItem;
  onInspect: (award: AwardItem) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(item.preview) && !imgFailed;
  const isPdfOnly = !showImage && Boolean(item.file?.endsWith(".pdf"));

  return (
    <button
      type="button"
      onClick={() => item.file && onInspect(item)}
      aria-label={`Inspect ${item.title}`}
      className="group relative flex w-full cursor-pointer items-center justify-center text-left transition-transform duration-300 hover:-translate-y-1"
    >
      {showImage ? (
        <img
          src={item.preview!}
          alt={item.title}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="max-h-[380px] w-full rounded-xl object-contain shadow-2xl transition-transform duration-500 ease-out group-hover:scale-[1.015]"
        />
      ) : isPdfOnly && item.file ? (
        <div className="w-full max-w-md overflow-hidden rounded-xl border border-[#27272A] bg-[#111113] shadow-2xl transition-colors group-hover:border-zinc-500">
          <div className="hidden sm:block">
            <iframe
              src={`${item.file}#toolbar=0&navpanes=0&scrollbar=0`}
              title={item.title}
              className="pointer-events-none h-[320px] w-full bg-white"
            />
          </div>
          <div className="flex aspect-[4/3] flex-col justify-between p-6 sm:hidden">
            <div className="flex items-center justify-between">
              <FileText size={20} className="text-[#FAFAFA]" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                PDF
              </span>
            </div>
            <div>
              <p className="font-heading text-lg font-bold tracking-tight text-[#FAFAFA]">
                {item.title}
              </p>
              <p className="mt-1.5 font-mono text-xs text-zinc-500">
                {item.date}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex aspect-[4/3] w-full max-w-md flex-col justify-between rounded-xl border border-[#27272A] bg-[#111113] p-7 shadow-xl">
          <FileText size={20} className="text-[#FAFAFA]" />
          <p className="font-heading text-lg font-bold text-[#FAFAFA]">
            {item.title}
          </p>
        </div>
      )}
    </button>
  );
}

export function AwardsPage() {
  const [filter, setFilter] = useState<"all" | AwardCategory>("all");
  const [activeAward, setActiveAward] = useState<AwardItem | null>(null);

  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 75%", "end 70%"],
  });
  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const visible = useMemo(() => {
    if (filter === "all") return AWARDS;
    return AWARDS.filter((a) => a.category === filter);
  }, [filter]);

  const activeIndex = useMemo(() => {
    if (!activeAward) return -1;
    return visible.findIndex((a) => a.id === activeAward.id);
  }, [activeAward, visible]);

  const goPrev = useCallback(() => {
    if (visible.length <= 1 || activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + visible.length) % visible.length;
    setActiveAward(visible[prevIdx]);
  }, [activeIndex, visible]);

  const goNext = useCallback(() => {
    if (visible.length <= 1 || activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % visible.length;
    setActiveAward(visible[nextIdx]);
  }, [activeIndex, visible]);

  useEffect(() => {
    if (!activeAward) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveAward(null);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeAward, goPrev, goNext]);

  return (
    <div className="bg-[#09090B] text-[#FAFAFA]">
      {/* 1. CLEAN CENTERED HERO */}
      <section className="relative overflow-hidden border-b border-[#27272A]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[380px] bg-[radial-gradient(ellipse_at_top,rgba(250,250,250,0.07),transparent_70%)]"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-32 pb-16 md:pt-40 md:pb-20 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              Credentials
            </p>
            <h1 className="mt-4 font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#FAFAFA]">
              Awards &amp; certifications.
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#A1A1AA]">
              Verified academic honours, conference research certificates,
              competition awards, and leadership credentials.
            </p>
            <div className="mt-6">
              <Link
                to="/research"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#111113] px-4 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-zinc-500 hover:text-[#FAFAFA]"
              >
                <span>View IUP 2026 Research Presentation</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CATEGORY FILTER BAR + ALTERNATING SHOWCASE */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          {/* Centered Filter Pill Bar */}
          <div className="mb-16 flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-[#27272A] bg-[#111113] p-1.5 sm:rounded-full">
              {AWARD_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "text-[#09090B] font-semibold"
                        : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="awards-filter-pill"
                        transition={{ duration: 0.22, ease: EASE }}
                        className="absolute inset-0 rounded-full bg-[#FAFAFA]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Alternating 50/50 Timeline Showcase */}
          <div ref={railRef} className="relative">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-3 w-px bg-[#27272A] md:left-1/2 md:-translate-x-1/2"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: smoothScaleY }}
              className="absolute top-0 bottom-0 left-3 w-px origin-top bg-[#FAFAFA]/70 md:left-1/2 md:-translate-x-1/2"
            />

            <AnimatePresence mode="popLayout">
              <div className="space-y-16 md:space-y-24">
                {visible.map((item, idx) => {
                  const frameOnLeft = idx % 2 === 0;

                  return (
                    <motion.article
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="relative grid grid-cols-1 items-center gap-8 pl-10 md:grid-cols-2 md:gap-16 md:pl-0"
                    >
                      {/* Center Rail Dot */}
                      <span
                        aria-hidden="true"
                        className="absolute top-6 left-3 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full border-2 border-zinc-500 bg-[#09090B] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                      />

                      {/* Unboxed Certificate */}
                      <div
                        className={
                          frameOnLeft ? "md:order-1 md:pr-4" : "md:order-2 md:pl-4"
                        }
                      >
                        <CertificateDisplay
                          item={item}
                          onInspect={setActiveAward}
                        />
                      </div>

                      {/* Clean Credential Metadata + Actions */}
                      <div
                        className={
                          frameOnLeft ? "md:order-2 md:pl-4" : "md:order-1 md:pr-4"
                        }
                      >
                        <p className="font-mono text-xs text-zinc-500">
                          {item.categoryLabel} &middot; {item.date}
                        </p>

                        <h2 className="mt-2.5 font-heading text-2xl sm:text-3xl font-bold tracking-tight leading-snug text-[#FAFAFA]">
                          {item.title}
                        </h2>

                        <p className="mt-1.5 text-sm font-medium text-zinc-400">
                          {item.issuer}
                        </p>

                        {item.paperTitle && (
                          <p className="mt-3 rounded-xl border border-[#27272A] bg-[#111113] px-4 py-2.5 text-xs leading-relaxed text-[#FAFAFA]">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block mb-1">
                              Associated Research Paper
                            </span>
                            &ldquo;{item.paperTitle}&rdquo;
                          </p>
                        )}

                        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                          {item.description}
                        </p>

                        {item.file && (
                          <div className="mt-6 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setActiveAward(item)}
                              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#FAFAFA] px-5 text-xs font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
                            >
                              <Eye size={14} />
                              <span>Inspect</span>
                            </button>
                            <a
                              href={item.file}
                              download
                              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#27272A] bg-[#111113] px-5 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-zinc-500"
                            >
                              <Download size={14} />
                              <span>Download</span>
                            </a>
                            {item.category === "research" && (
                              <Link
                                to="/research"
                                className="inline-flex h-10 items-center gap-1.5 px-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
                              >
                                <span>Research Page</span>
                                <ArrowRight size={13} />
                              </Link>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. GALLERY LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeAward && activeAward.file && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveAward(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#27272A] bg-[#111113] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#27272A] px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-zinc-500">
                    {activeAward.date}
                    {visible.length > 1 && activeIndex >= 0 && (
                      <span>
                        {" "}
                        &middot; {activeIndex + 1} / {visible.length}
                      </span>
                    )}
                  </p>
                  <h3 className="mt-0.5 truncate font-heading text-base sm:text-lg font-bold text-[#FAFAFA]">
                    {activeAward.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeAward.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open in new tab"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#27272A] bg-[#09090B] text-[#A1A1AA] transition-colors hover:border-zinc-500 hover:text-[#FAFAFA]"
                  >
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href={activeAward.file}
                    download
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#FAFAFA] px-4 text-xs font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
                  >
                    <Download size={13} />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveAward(null)}
                    aria-label="Close viewer"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#27272A] bg-[#09090B] text-[#FAFAFA] transition-colors hover:border-zinc-500"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#09090B] p-4 sm:p-6">
                {visible.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous certificate"
                      className="absolute left-3 sm:left-5 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#27272A] bg-[#111113]/90 text-[#FAFAFA] backdrop-blur-md transition-colors hover:border-zinc-500"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next certificate"
                      className="absolute right-3 sm:right-5 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#27272A] bg-[#111113]/90 text-[#FAFAFA] backdrop-blur-md transition-colors hover:border-zinc-500"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAward.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="w-full"
                  >
                    {activeAward.file.endsWith(".pdf") ? (
                      <iframe
                        src={activeAward.file}
                        title={activeAward.title}
                        className="mx-auto h-[72vh] w-full max-w-4xl rounded-xl border border-[#27272A] bg-white"
                      />
                    ) : (
                      <img
                        src={activeAward.file}
                        alt={activeAward.title}
                        className="mx-auto max-h-[74vh] max-w-full rounded-xl object-contain shadow-2xl"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
