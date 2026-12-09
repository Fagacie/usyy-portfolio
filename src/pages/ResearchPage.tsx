import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  FileText,
  MapPin,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { IUP_RESEARCH } from "@/data/portfolio";
import {
  Badge,
  Button,
  ButtonAnchor,
  ButtonLink,
  SectionHeader,
  SpotlightCard,
} from "@/components/ui";

const EASE = [0.22, 1, 0.36, 1] as const;

type IupCert = (typeof IUP_RESEARCH.certificates)[number];
type IupPhoto = (typeof IUP_RESEARCH.photos)[number];

export function ResearchPage() {
  const [activeCert, setActiveCert] = useState<IupCert | null>(null);
  const [activePhoto, setActivePhoto] = useState<IupPhoto | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!activeCert && !activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCert(null);
        setActivePhoto(null);
      }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeCert, activePhoto]);

  const modalTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 0.24, ease: EASE };

  return (
    <div className="text-fg">
      {/* 1. HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[360px]"
          style={{
            background:
              "radial-gradient(ellipse at top, var(--accent-warm-soft), transparent 68%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-5xl px-5 pt-28 pb-16 sm:px-6 md:pt-36 md:pb-20 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : { duration: 0.5, ease: EASE }
            }
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone="warm" dot>
                {IUP_RESEARCH.shortConference}
              </Badge>
              <Badge tone="accent">Research &amp; Conference Presentation</Badge>
            </div>

            <h1 className="mt-5 font-heading text-3xl font-bold tracking-tight leading-[1.12] text-fg sm:text-4xl lg:text-5xl">
              {IUP_RESEARCH.paperTitle}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-fg-secondary sm:text-lg">
              {IUP_RESEARCH.conference}
            </p>

            {/* Key Conference Metadata */}
            <SpotlightCard interactive={false} className="mt-8">
              <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4">
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                    <Calendar size={12} className="shrink-0 text-warm" />
                    <span>Conference Date</span>
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-fg">
                    {IUP_RESEARCH.date}
                  </p>
                </div>
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                    <MapPin size={12} className="shrink-0 text-warm" />
                    <span>Institution</span>
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-fg">
                    {IUP_RESEARCH.institution}
                  </p>
                </div>
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                    <UserCheck size={12} className="shrink-0 text-accent" />
                    <span>Role</span>
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-fg">
                    {IUP_RESEARCH.role}
                  </p>
                </div>
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                    <Users size={12} className="shrink-0 text-accent" />
                    <span>Co-Author &amp; Supervisor</span>
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-fg">
                    {IUP_RESEARCH.coAuthor}
                  </p>
                  <p className="mt-0.5 text-xs text-fg-muted">
                    {IUP_RESEARCH.coAuthorRole}
                  </p>
                </div>
              </div>
            </SpotlightCard>

            <p className="mt-4 text-sm text-fg-secondary">
              {IUP_RESEARCH.statusNote}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. ABSTRACT & PROJECT-TO-RESEARCH EVOLUTION */}
      <section className="border-b border-line py-16 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-16 px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeader eyebrow="Overview" title="Research abstract." />
            </div>
            <div className="space-y-6 lg:col-span-8">
              <p className="text-base leading-relaxed text-fg-secondary">
                {IUP_RESEARCH.abstract}
              </p>
              <div className="flex flex-wrap gap-2">
                {IUP_RESEARCH.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-full bg-surface px-3 py-1 text-xs text-fg-secondary"
                  >
                    {kw}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <ButtonLink
                  to={`/projects/${IUP_RESEARCH.relatedProjectSlug}`}
                  variant="primary"
                  size="md"
                  className="h-auto min-h-11 max-w-full whitespace-normal py-2.5 text-center"
                >
                  <BookOpen size={15} className="shrink-0" />
                  <span>Inspect {IUP_RESEARCH.relatedProjectTitle}</span>
                  <ArrowRight size={14} className="shrink-0" />
                </ButtonLink>
                <ButtonLink to="/awards" variant="secondary" size="md">
                  <span>All Verified Credentials</span>
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* Methodology & Supplementary User Evaluation */}
          <div>
            <SectionHeader
              title="Methodology & user evaluation"
              description={IUP_RESEARCH.methodologySummary}
              className="mb-8"
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {IUP_RESEARCH.evaluation.roles.map((entry) => (
                <div
                  key={entry.role}
                  className="rounded-2xl bg-surface p-6"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-heading text-base font-semibold text-fg">
                      {entry.role}
                    </h3>
                    <span className="text-xs text-fg-muted">
                      n = {entry.count}
                    </span>
                  </div>
                  <p className="mt-3 font-heading text-3xl font-bold text-accent">
                    {entry.mean}
                    <span className="ml-1 text-sm font-normal text-fg-muted">
                      / 5.00
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-fg-muted">
                    Dimension means: {entry.range}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                    {entry.highlight}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-fg-muted">
              {IUP_RESEARCH.evaluation.totalRespondents} respondents (
              {IUP_RESEARCH.evaluation.scale}). {IUP_RESEARCH.evaluation.note}
            </p>
          </div>

          {/* How the software project evolved into a research contribution */}
          <div>
            <SectionHeader
              eyebrow="From Engineering to Research"
              title="How the PSM system became a conference paper."
              className="mb-8"
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {IUP_RESEARCH.evolutionSteps.map((item, idx) => (
                <SpotlightCard key={item.step}>
                  <div className="flex h-full flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <Badge tone={idx === 3 ? "warm" : "neutral"}>
                        Step {item.step}
                      </Badge>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-semibold tracking-tight text-fg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                      {item.detail}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONFERENCE PRESENTATION PHOTOGRAPHS */}
      <section className="border-b border-line bg-canvas-alt/40 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Presentation Gallery"
            title="Selected IUP 2026 photographs."
            description="Select any conference photograph to inspect it in full resolution."
            className="mb-10"
          />

          <div className="space-y-6">
            {/* Two portrait presentation photos side-by-side */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {IUP_RESEARCH.photos
                .filter((p) => p.orientation === "portrait")
                .map((photo) => (
                  <SpotlightCard key={photo.src} className="group">
                    <figure className="flex h-full flex-col">
                      <button
                        type="button"
                        onClick={() => setActivePhoto(photo)}
                        aria-label={`Enlarge photograph: ${photo.caption}`}
                        className="photo-card block aspect-[4/5] w-full cursor-pointer overflow-hidden bg-canvas-alt text-left"
                      >
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </button>
                      <figcaption className="border-t border-line bg-surface px-5 py-3.5 text-xs leading-relaxed text-fg-secondary">
                        {photo.caption}
                      </figcaption>
                    </figure>
                  </SpotlightCard>
                ))}
            </div>

            {/* Wide conference group photograph */}
            {IUP_RESEARCH.photos
              .filter((p) => p.orientation === "landscape")
              .map((photo) => (
                <SpotlightCard key={photo.src} className="group">
                  <figure className="flex h-full flex-col">
                    <button
                      type="button"
                      onClick={() => setActivePhoto(photo)}
                      aria-label={`Enlarge photograph: ${photo.caption}`}
                      className="photo-card block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-canvas-alt text-left"
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </button>
                    <figcaption className="border-t border-line bg-surface px-5 py-3.5 text-xs leading-relaxed text-fg-secondary">
                      {photo.caption}
                    </figcaption>
                  </figure>
                </SpotlightCard>
              ))}
          </div>
        </div>
      </section>

      {/* 4. BOTH VERIFIED IUP 2026 CERTIFICATES */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Supporting Evidence"
            title="Official IUP 2026 certificates."
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {IUP_RESEARCH.certificates.map((cert) => (
              <SpotlightCard key={cert.id}>
                <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-warm/30 bg-warm-soft text-warm">
                        <FileText size={18} />
                      </span>
                      <Badge tone="warm">{cert.date}</Badge>
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-bold tracking-tight text-fg">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-fg-secondary">
                      Recipient: {cert.recipient}
                    </p>

                    {/* Embedded PDF Preview */}
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      aria-label={`Preview ${cert.title}`}
                      className="mt-5 block w-full cursor-pointer overflow-hidden rounded-xl border border-line bg-canvas-alt text-left transition-colors hover:border-line-strong"
                    >
                      <iframe
                        src={`${cert.file}#toolbar=0&navpanes=0&scrollbar=0`}
                        title={cert.title}
                        className="pointer-events-none h-64 w-full bg-white"
                      />
                    </button>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setActiveCert(cert)}
                    >
                      <Eye size={14} />
                      <span>Inspect Certificate</span>
                    </Button>
                    <ButtonAnchor
                      href={cert.file}
                      download
                      variant="secondary"
                      size="sm"
                    >
                      <Download size={14} />
                      <span>Download PDF</span>
                    </ButtonAnchor>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO LIGHTBOX MODAL */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={modalTransition}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              transition={modalTransition}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
                <p className="min-w-0 truncate text-xs font-medium text-fg sm:text-sm">
                  {activePhoto.caption}
                </p>
                <Button
                  variant="secondary"
                  size="icon-sm"
                  onClick={() => setActivePhoto(null)}
                  aria-label="Close photograph"
                >
                  <X size={15} />
                </Button>
              </div>
              <div className="photo-card flex flex-1 items-center justify-center overflow-auto bg-canvas-alt p-4">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  className="max-h-[76vh] max-w-full rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CERTIFICATE LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={modalTransition}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              transition={modalTransition}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-fg-muted">
                    {activeCert.date}
                  </p>
                  <h3 className="mt-0.5 truncate font-heading text-base font-bold text-fg sm:text-lg">
                    {activeCert.title}
                  </h3>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <ButtonAnchor
                    href={activeCert.file}
                    external
                    variant="secondary"
                    size="icon-sm"
                    aria-label="Open in new tab"
                  >
                    <ExternalLink size={14} />
                  </ButtonAnchor>
                  <ButtonAnchor
                    href={activeCert.file}
                    download
                    variant="primary"
                    size="sm"
                  >
                    <Download size={13} />
                    <span className="hidden sm:inline">Download</span>
                  </ButtonAnchor>
                  <Button
                    variant="secondary"
                    size="icon-sm"
                    onClick={() => setActiveCert(null)}
                    aria-label="Close viewer"
                  >
                    <X size={15} />
                  </Button>
                </div>
              </div>
              <div className="flex-1 overflow-auto bg-canvas-alt p-4 sm:p-6">
                <iframe
                  src={activeCert.file}
                  title={activeCert.title}
                  className="mx-auto h-[72vh] w-full max-w-4xl rounded-xl border border-line bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
