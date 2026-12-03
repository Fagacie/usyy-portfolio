import { useEffect, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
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

const EASE = [0.22, 1, 0.36, 1] as const;

type IupCert = (typeof IUP_RESEARCH.certificates)[number];
type IupPhoto = (typeof IUP_RESEARCH.photos)[number];

export function ResearchPage() {
  const [activeCert, setActiveCert] = useState<IupCert | null>(null);
  const [activePhoto, setActivePhoto] = useState<IupPhoto | null>(null);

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

  return (
    <div className="bg-[#09090B] text-[#FAFAFA]">
      {/* 1. HERO */}
      <section className="relative overflow-hidden border-b border-[#27272A]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[380px] bg-[radial-gradient(ellipse_at_top,rgba(250,250,250,0.07),transparent_70%)]"
        />
        <div className="relative z-10 mx-auto max-w-5xl px-6 pt-32 pb-16 md:pt-40 md:pb-20 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              <span>Research &amp; Conference Presentation</span>
              <span aria-hidden="true" className="text-zinc-600">
                &middot;
              </span>
              <span>{IUP_RESEARCH.shortConference}</span>
            </div>

            <h1 className="mt-4 font-heading text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-[#FAFAFA]">
              {IUP_RESEARCH.paperTitle}
            </h1>

            <p className="mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
              {IUP_RESEARCH.conference}
            </p>

            {/* Key Conference Metadata */}
            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#27272A] bg-[#111113] p-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                  <Calendar size={12} />
                  <span>Conference Date</span>
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#FAFAFA]">
                  {IUP_RESEARCH.date}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                  <MapPin size={12} />
                  <span>Institution</span>
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#FAFAFA]">
                  {IUP_RESEARCH.institution}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                  <UserCheck size={12} />
                  <span>Role</span>
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#FAFAFA]">
                  {IUP_RESEARCH.role}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                  <Users size={12} />
                  <span>Co-Author &amp; Supervisor</span>
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#FAFAFA]">
                  {IUP_RESEARCH.coAuthor}
                </p>
              </div>
            </div>

            <p className="mt-4 font-mono text-xs text-zinc-500">
              Status: {IUP_RESEARCH.statusNote}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. ABSTRACT & PROJECT-TO-RESEARCH EVOLUTION */}
      <section className="border-b border-[#27272A] py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                Overview
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#FAFAFA]">
                Research abstract.
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5">
              <p className="text-base leading-relaxed text-[#A1A1AA]">
                {IUP_RESEARCH.abstract}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to={`/projects/${IUP_RESEARCH.relatedProjectSlug}`}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#FAFAFA] px-5 text-xs font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
                >
                  <BookOpen size={14} />
                  <span>Inspect {IUP_RESEARCH.relatedProjectTitle}</span>
                  <ArrowRight size={13} />
                </Link>
                <Link
                  to="/awards"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-[#27272A] bg-[#111113] px-5 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-zinc-500"
                >
                  <span>All Verified Credentials</span>
                </Link>
              </div>
            </div>
          </div>

          {/* How the software project evolved into a research contribution */}
          <div>
            <div className="mb-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                From Engineering to Research
              </p>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA]">
                How the PSM system became a conference paper.
              </h2>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#27272A] overflow-hidden rounded-2xl border border-[#27272A] bg-[#111113] md:grid-cols-2 md:divide-y-0">
              {IUP_RESEARCH.evolutionSteps.map((item, idx) => (
                <div
                  key={item.step}
                  className={`p-6 sm:p-7 ${
                    idx % 2 === 1 ? "md:border-l md:border-[#27272A]" : ""
                  } ${idx >= 2 ? "md:border-t md:border-[#27272A]" : ""}`}
                >
                  <span className="font-mono text-xs text-zinc-500">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-semibold text-[#FAFAFA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONFERENCE PRESENTATION PHOTOGRAPHS */}
      <section className="border-b border-[#27272A] py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="mb-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              Presentation Gallery
            </p>
            <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA]">
              Selected IUP 2026 photographs.
            </h2>
          </div>

          <div className="space-y-6">
            {/* Two portrait presentation photos side-by-side */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {IUP_RESEARCH.photos
                .filter((p) => p.orientation === "portrait")
                .map((photo) => (
                  <figure
                    key={photo.src}
                    className="group overflow-hidden rounded-2xl border border-[#27272A] bg-[#111113]"
                  >
                    <button
                      type="button"
                      onClick={() => setActivePhoto(photo)}
                      className="photo-card block aspect-[4/5] w-full cursor-pointer overflow-hidden bg-[#09090B]"
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                    <figcaption className="border-t border-[#27272A] px-5 py-3.5 text-xs leading-relaxed text-[#A1A1AA]">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
            </div>

            {/* Wide conference group photograph */}
            {IUP_RESEARCH.photos
              .filter((p) => p.orientation === "landscape")
              .map((photo) => (
                <figure
                  key={photo.src}
                  className="group overflow-hidden rounded-2xl border border-[#27272A] bg-[#111113]"
                >
                  <button
                    type="button"
                    onClick={() => setActivePhoto(photo)}
                    className="photo-card block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#09090B]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </button>
                  <figcaption className="border-t border-[#27272A] px-5 py-3.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
          </div>
        </div>
      </section>

      {/* 4. BOTH VERIFIED IUP 2026 CERTIFICATES */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="mb-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              Supporting Evidence
            </p>
            <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#FAFAFA]">
              Official IUP 2026 certificates.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {IUP_RESEARCH.certificates.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#111113] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#27272A] bg-[#09090B] text-[#FAFAFA]">
                      <FileText size={18} />
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold tracking-tight text-[#FAFAFA]">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A1A1AA]">
                    Recipient: {cert.recipient}
                  </p>

                  {/* Embedded PDF Preview */}
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="mt-5 block w-full cursor-pointer overflow-hidden rounded-xl border border-[#27272A] bg-[#09090B] text-left transition-colors hover:border-zinc-500"
                  >
                    <iframe
                      src={`${cert.file}#toolbar=0&navpanes=0&scrollbar=0`}
                      title={cert.title}
                      className="pointer-events-none h-64 w-full bg-white"
                    />
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#FAFAFA] px-5 text-xs font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
                  >
                    <Eye size={14} />
                    <span>Inspect Certificate</span>
                  </button>
                  <a
                    href={cert.file}
                    download
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-[#27272A] bg-[#09090B] px-5 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-zinc-500"
                  >
                    <Download size={14} />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO LIGHTBOX MODAL */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#27272A] bg-[#111113] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#27272A] px-5 py-4 sm:px-6">
                <p className="truncate text-xs sm:text-sm font-medium text-[#FAFAFA]">
                  {activePhoto.caption}
                </p>
                <button
                  type="button"
                  onClick={() => setActivePhoto(null)}
                  aria-label="Close photograph"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#27272A] bg-[#09090B] text-[#FAFAFA] hover:border-zinc-500"
                >
                  <X size={15} />
                </button>
              </div>
              <div className="flex flex-1 items-center justify-center overflow-auto bg-[#09090B] p-4">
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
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
                    {activeCert.date}
                  </p>
                  <h3 className="mt-0.5 truncate font-heading text-base sm:text-lg font-bold text-[#FAFAFA]">
                    {activeCert.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeCert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open in new tab"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#27272A] bg-[#09090B] text-[#A1A1AA] hover:border-zinc-500 hover:text-[#FAFAFA]"
                  >
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href={activeCert.file}
                    download
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#FAFAFA] px-4 text-xs font-semibold text-[#09090B] hover:bg-zinc-200"
                  >
                    <Download size={13} />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    aria-label="Close viewer"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#27272A] bg-[#09090B] text-[#FAFAFA] hover:border-zinc-500"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-auto bg-[#09090B] p-4 sm:p-6">
                <iframe
                  src={activeCert.file}
                  title={activeCert.title}
                  className="mx-auto h-[72vh] w-full max-w-4xl rounded-xl border border-[#27272A] bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
