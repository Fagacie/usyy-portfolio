import { useEffect, useState, type MouseEvent } from "react";
import { Link } from "react-router";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  Github,
  Linkedin,
} from "lucide-react";
import {
  AWARDS,
  IUP_RESEARCH,
  PROFILE,
  PROJECTS,
  TECH_MARQUEE,
} from "@/data/portfolio";
import { BorderlessProjectCard } from "@/components/BorderlessProjectCard";

const EASE = [0.22, 1, 0.36, 1] as const;

const HERO_PHRASES = [
  "software systems.",
  "Laravel & Java APIs.",
  "spatial GIS tools.",
  "connected IoT nodes.",
] as const;

const FOCUS_AREAS = [
  {
    index: "01",
    title: "Full-Stack Platforms",
    description:
      "Production web applications in Laravel, PHP, React, Next.js, Vue 3, and Java with clean role-based access control.",
    tags: ["Laravel 12", "React & Next.js", "Java 17"],
    slug: "etms-training-management",
  },
  {
    index: "02",
    title: "3NF Relational & GIS",
    description:
      "Normalized MySQL and PostgreSQL/PostGIS schemas paired with interactive Leaflet mapping and survey tooling.",
    tags: ["MySQL 3NF", "PostGIS", "Leaflet GIS"],
    slug: "survey-estimation-system",
  },
  {
    index: "03",
    title: "Connected IoT & Applied Research",
    description:
      "Raspberry Pi Pico W MQTT telemetry systems alongside developing research in Artificial Intelligence and Machine Learning.",
    tags: ["MicroPython", "MQTT", "IUP 2026"],
    slug: "smart-campus-iot",
  },
] as const;

const HIGHLIGHTS = [
  { value: `${PROJECTS.length}`, suffix: "", label: "Documented Builds" },
  { value: "3", suffix: "×", label: "Dean's List" },
  { value: "IUP '26", suffix: "", label: "Conference Presenter" },
  { value: `${AWARDS.length}`, suffix: "", label: "Verified Certificates" },
] as const;

function TypingPhrase() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState<string>(HERO_PHRASES[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = HERO_PHRASES[index];
    let timer: number;

    if (!deleting && text === full) {
      timer = window.setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % HERO_PHRASES.length);
    } else {
      const next = deleting
        ? full.slice(0, text.length - 1)
        : full.slice(0, text.length + 1);
      timer = window.setTimeout(() => setText(next), deleting ? 32 : 58);
    }

    return () => window.clearTimeout(timer);
  }, [text, deleting, index]);

  return (
    <span className="inline-flex items-baseline">
      <span className="text-[#A1A1AA]">{text}</span>
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{
          duration: 0.9,
          repeat: Infinity,
          times: [0, 0.5, 0.5, 1],
        }}
        className="ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] rounded-full bg-[#FAFAFA]"
      />
    </span>
  );
}

export function HomePage() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 22,
  });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  const findProject = (slug: string) =>
    PROJECTS.find((p) => p.slug === slug) ?? PROJECTS[0];

  const featured = [
    { project: findProject("etms-training-management"), span: "md:col-span-7" },
    { project: findProject("survey-estimation-system"), span: "md:col-span-5" },
    { project: findProject("psm-e-learning"), span: "md:col-span-5" },
    { project: findProject("smart-campus-iot"), span: "md:col-span-7" },
  ];

  return (
    <div className="bg-[#09090B] text-[#FAFAFA]">
      {/* 1. EDITORIAL HERO + SEAMLESS TECH MARQUEE */}
      <section className="relative overflow-hidden border-b border-[#27272A]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_at_top,rgba(250,250,250,0.07),transparent_70%)]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 pb-20 md:pt-36 md:pb-24 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="lg:col-span-7"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                {PROFILE.name}
              </p>

              <h1 className="mt-4 font-heading text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-[#FAFAFA]">
                I build dependable{" "}
                <span className="block sm:inline">
                  <TypingPhrase />
                </span>
              </h1>

              <p className="mt-4 font-mono text-xs text-zinc-400">
                {PROFILE.role}
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A1A1AA]">
                {PROFILE.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.18 }}>
                  <Link
                    to="/work"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#FAFAFA] px-6 text-sm font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
                  >
                    <span>Explore Work</span>
                    <ArrowRight size={15} />
                  </Link>
                </motion.div>

                <motion.a
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.18 }}
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#27272A] bg-[#111113] px-5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-zinc-500"
                >
                  <Download size={14} />
                  <span>Résumé</span>
                </motion.a>

                <motion.a
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.18 }}
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#27272A] bg-[#111113] text-[#A1A1AA] transition-colors hover:border-zinc-500 hover:text-[#FAFAFA]"
                >
                  <Github size={16} />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.18 }}
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#27272A] bg-[#111113] text-[#A1A1AA] transition-colors hover:border-zinc-500 hover:text-[#FAFAFA]"
                >
                  <Linkedin size={16} />
                </motion.a>
              </div>
            </motion.div>

            {/* Right Interactive Portrait Card (5 cols) */}
            <div className="lg:col-span-5" style={{ perspective: 950 }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
                onMouseMove={onMove}
                onMouseLeave={() => {
                  mx.set(0);
                  my.set(0);
                }}
                style={{ rotateX, rotateY }}
                className="photo-card relative mx-auto aspect-[4/4.5] max-w-sm overflow-hidden rounded-3xl border border-[#27272A]/80 bg-zinc-900 shadow-2xl"
              >
                {!portraitFailed ? (
                  <img
                    src={PROFILE.portrait}
                    alt={PROFILE.name}
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-zinc-800 to-zinc-950" />
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent"
                />

                <div className="absolute inset-x-3.5 bottom-3.5 rounded-2xl border border-white/12 bg-black/55 px-4 py-3 backdrop-blur-md">
                  <p className="truncate font-heading text-sm font-bold text-[#FAFAFA]">
                    {PROFILE.name}
                  </p>
                  <p className="truncate text-[11px] text-zinc-300">
                    B.CS (Software Engineering) Hons &middot; UMT
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Seamless Tech Marquee */}
          <div className="mt-20 border-t border-[#27272A]/80 pt-10">
            <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]">
              <div className="animate-marquee flex items-center">
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1}
                    className="flex shrink-0 items-center gap-12 pr-12"
                  >
                    {TECH_MARQUEE.map((tech) => (
                      <span
                        key={`${dup}-${tech}`}
                        className="whitespace-nowrap font-heading text-base sm:text-lg font-semibold tracking-tight text-zinc-500 transition-colors hover:text-[#FAFAFA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SELECTED WORK (Asymmetric Editorial Bento Grid: 7/5 & 5/7) */}
      <section className="border-b border-[#27272A] py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                Selected Work
              </p>
              <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#FAFAFA]">
                Major systems delivered.
              </h2>
            </div>

            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
            >
              <span>View all {PROJECTS.length} builds</span>
              <ArrowRight size={14} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {featured.map(({ project, span }, idx) => (
              <BorderlessProjectCard
                key={project.slug}
                project={project}
                index={idx}
                className={span}
                frameClassName="h-[320px] sm:h-[360px] md:h-[390px]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED RESEARCH ACHIEVEMENT (IUP 2026) */}
      <section className="border-b border-[#27272A] py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-[#27272A] bg-[#111113] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                Featured Research &middot; {IUP_RESEARCH.shortConference} &middot;{" "}
                {IUP_RESEARCH.date}
              </p>
              <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-bold tracking-tight leading-snug text-[#FAFAFA]">
                &ldquo;{IUP_RESEARCH.paperTitle}&rdquo;
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                Presented at {IUP_RESEARCH.institution} as {IUP_RESEARCH.role}{" "}
                with co-author and supervisor {IUP_RESEARCH.coAuthor}.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                to="/research"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FAFAFA] px-6 text-sm font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
              >
                <BookOpen size={15} />
                <span>Read Research Details</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE FOCUS (Clean Editorial 3-Column Index) */}
      <section className="border-b border-[#27272A] py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                Core Focus
              </p>
              <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#FAFAFA]">
                Built for reliability and clarity.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
            >
              <span>Read my journey</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#27272A] overflow-hidden rounded-2xl border border-[#27272A] bg-[#111113] md:grid-cols-3 md:divide-x md:divide-y-0">
            {FOCUS_AREAS.map((area, idx) => (
              <motion.div
                key={area.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE }}
                className="group flex flex-col justify-between p-7 sm:p-8 transition-colors hover:bg-[#09090B]/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-zinc-500">
                      {area.index}
                    </span>
                    <Link
                      to={`/projects/${area.slug}`}
                      aria-label={`Inspect ${area.title}`}
                      className="text-zinc-500 transition-colors group-hover:text-[#FAFAFA]"
                    >
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold tracking-tight text-[#FAFAFA]">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {area.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1 border-t border-[#27272A]/80 pt-4 font-mono text-[11px] text-zinc-500">
                  {area.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VERIFIED HIGHLIGHTS + CLEAN CLOSING CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-y-8 border-b border-[#27272A] pb-14 md:grid-cols-4 md:gap-8">
            {HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
              >
                <p className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[#FAFAFA] tabular-nums">
                  {item.value}
                  {item.suffix && (
                    <span className="text-[#A1A1AA]">{item.suffix}</span>
                  )}
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                Open for Software Engineering Roles, Postgraduate Research &amp;
                Collaborations
              </p>
              <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold tracking-tight text-[#FAFAFA]">
                Have a system or research opportunity?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/awards"
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#27272A] bg-[#111113] px-5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-zinc-500"
              >
                View Awards
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#FAFAFA] px-6 text-sm font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
              >
                <span>Get in Touch</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
