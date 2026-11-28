import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { motion, useScroll, useSpring } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Globe,
  GraduationCap,
  Map as MapIcon,
  Users,
  type LucideIcon,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

const TYPING_ROLES = [
  "Full-Stack Engineer.",
  "Laravel & Java Architect.",
  "Spatial GIS & IoT Builder.",
] as const;

const STACK_PILLS = [
  "PHP 8.4",
  "Laravel 12",
  "Java EE",
  "React",
  "Next.js",
  "Tailwind CSS",
  "MySQL",
  "Redis",
  "Docker",
  "Leaflet GIS",
  "MicroPython",
] as const;

interface TimelineMilestone {
  id: string;
  period: string;
  role: string;
  org: string;
  tag: string;
  description: string;
  highlight: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  isCurrent?: boolean;
  link?: { label: string; href: string };
}

const STORY_MILESTONES: TimelineMilestone[] = [
  {
    id: "umt",
    period: "2023 – 2027",
    role: "B.Sc. Software Engineering (Honours)",
    org: "Universiti Malaysia Terengganu",
    tag: "Education",
    description:
      "Grounded in software architecture, 3NF relational database engineering, algorithms, and full-stack systems delivery.",
    highlight:
      "Three-Time Dean's List recipient & PAMERKOM 2026 1st Prize (Gold Award) winner.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Laptop showing code on a dark minimalist software engineering desk",
    icon: GraduationCap,
  },
  {
    id: "nmcim",
    period: "2025 – Present",
    role: "Media & Publicity Officer (Former Treasurer)",
    org: "NMCIM",
    tag: "Leadership",
    description:
      "Designed and launched the official nmcim.vercel.app community platform to centralize announcements, student onboarding, and events.",
    highlight:
      "Previously served as Treasurer managing organization finances and audited ledgers.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Collaborative leadership and digital media design workspace",
    icon: Users,
    link: { label: "nmcim.vercel.app", href: "https://nmcim.vercel.app" },
  },
  {
    id: "ecohydrotech",
    period: "2026 – Present",
    role: "Software Engineer Intern",
    org: "Ecohydrotech Solutions",
    tag: "Industry",
    description:
      "Engineered the Survey Estimation System (SES) with interactive Leaflet spatial GIS modules for field quoting and mapping workflows.",
    highlight:
      "Architected the Ecohydrotech Training Management System (ETMS) for cohorts and certificates.",
    image:
      "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Topographic map and spatial GIS engineering visualization",
    icon: MapIcon,
  },
  {
    id: "usyytech",
    period: "Feb 2026 – Present",
    role: "Founder & Principal Software Engineer",
    org: "USYYTECH SOLUTIONS",
    tag: "Current Venture",
    description:
      "Leading system architecture, PHP/Laravel & Java backends, Next.js web platforms, and connected IoT delivery from discovery to launch.",
    highlight:
      "Delivering production-grade web, GIS, and automation systems for real-world clients.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern dark software engineering workstation displaying production code",
    icon: Building2,
    isCurrent: true,
    link: { label: "usyytech-solutions.vercel.app", href: PROFILE.agencyUrl },
  },
];

function TypingRoles() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fullText = TYPING_ROLES[roleIndex];
    let timeoutId: number;

    if (!deleting && displayed === fullText) {
      timeoutId = window.setTimeout(() => setDeleting(true), 1900);
    } else if (deleting && displayed === "") {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
    } else {
      const nextText = deleting
        ? fullText.slice(0, displayed.length - 1)
        : fullText.slice(0, displayed.length + 1);
      timeoutId = window.setTimeout(
        () => setDisplayed(nextText),
        deleting ? 34 : 62
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, deleting, roleIndex]);

  return (
    <div
      className="mt-4 flex min-h-[1.75rem] items-center justify-center gap-1.5 font-mono text-sm sm:text-base text-[#A1A1AA]"
      aria-live="polite"
    >
      <span className="font-medium tracking-tight text-[#FAFAFA]">
        {displayed}
      </span>
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{
          duration: 0.9,
          repeat: Infinity,
          times: [0, 0.5, 0.5, 1],
        }}
        className="inline-block h-4 w-[2px] bg-[#FAFAFA]"
      />
    </div>
  );
}

function TimelinePhoto({ milestone }: { milestone: TimelineMilestone }) {
  const [failed, setFailed] = useState(false);
  const Icon = milestone.icon;

  return (
    <div className="photo-card group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#27272A] bg-[#111113] shadow-lg">
      {failed ? (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
          style={{
            backgroundImage:
              "radial-gradient(rgba(250,250,250,0.08) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#27272A] bg-[#09090B] text-[#FAFAFA]">
            <Icon size={22} />
          </div>
          <div>
            <p className="font-heading text-sm font-semibold text-[#FAFAFA]">
              {milestone.org}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
              {milestone.period}
            </p>
          </div>
        </div>
      ) : (
        <>
          <img
            src={milestone.image}
            alt={milestone.imageAlt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/60 via-transparent to-transparent" />
        </>
      )}
    </div>
  );
}

export function AboutPage() {
  // Scroll-linked Story Timeline center rail fill
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const smoothScaleY = useSpring(timelineProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div className="bg-[#09090B] text-[#FAFAFA]">
      {/* 1. CLEAN CENTERED EDITORIAL HERO + SEAMLESS MARQUEE */}
      <section className="relative overflow-hidden border-b border-[#27272A]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(250,250,250,0.07),transparent_70%)]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-32 pb-16 md:pt-40 md:pb-20 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              About
            </p>

            <h1 className="mt-4 font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] text-[#FAFAFA]">
              Engineering software grounded in real workflows.
            </h1>

            <TypingRoles />

            <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
              I design normalized 3NF data models, dependable Laravel &amp; Java
              backends, and clean interfaces teams can rely on long after launch.
            </p>
          </motion.div>

          {/* Clean Seamless Tech Marquee */}
          <div className="mt-16 border-t border-[#27272A]/80 pt-10">
            <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]">
              <div className="animate-marquee flex items-center">
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1}
                    className="flex shrink-0 items-center gap-12 pr-12"
                  >
                    {STACK_PILLS.map((tech) => (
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

      {/* 2. STORY TIMELINE JOURNEY */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          {/* Centered Header */}
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              Journey
            </p>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#FAFAFA]">
              Experience, education &amp; leadership.
            </h2>
            <div className="mt-5">
              <Link
                to="/awards"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#111113] px-4 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-zinc-500 hover:text-[#FAFAFA]"
              >
                <span>View 7 certificates</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Alternating Timeline Container */}
          <div ref={timelineRef} className="relative">
            {/* Base Rail */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-4 w-px bg-[#27272A] md:left-1/2 md:-translate-x-1/2"
            />

            {/* Animated Scroll Progress Rail */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: smoothScaleY }}
              className="absolute top-0 bottom-0 left-4 w-px origin-top bg-[#FAFAFA] md:left-1/2 md:-translate-x-1/2"
            />

            <div className="space-y-14 md:space-y-20">
              {STORY_MILESTONES.map((milestone, index) => {
                const photoOnLeft = index % 2 === 0;

                return (
                  <motion.article
                    key={milestone.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="relative grid grid-cols-1 items-center gap-6 pl-12 md:grid-cols-2 md:gap-14 md:pl-0"
                  >
                    {/* Rail Milestone Dot */}
                    <div
                      aria-hidden="true"
                      className="absolute top-6 left-4 z-10 -translate-x-1/2 md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                    >
                      {milestone.isCurrent ? (
                        <span className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FAFAFA] bg-[#09090B]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FAFAFA]" />
                        </span>
                      ) : (
                        <span className="flex h-3 w-3 items-center justify-center rounded-full border-2 border-zinc-500 bg-[#09090B]" />
                      )}
                    </div>

                    {/* Photo Column */}
                    <div
                      className={
                        photoOnLeft ? "md:order-1 md:pr-4" : "md:order-2 md:pl-4"
                      }
                    >
                      <TimelinePhoto milestone={milestone} />
                    </div>

                    {/* Story Content Column */}
                    <div
                      className={
                        photoOnLeft ? "md:order-2 md:pl-4" : "md:order-1 md:pr-4"
                      }
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                            milestone.isCurrent
                              ? "border-zinc-500 bg-[#18181B] text-[#FAFAFA]"
                              : "border-[#27272A] bg-[#111113] text-[#A1A1AA]"
                          }`}
                        >
                          {milestone.period}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                          {milestone.org}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#FAFAFA]">
                        {milestone.role}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                        {milestone.description}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#FAFAFA]/85">
                        {milestone.highlight}
                      </p>

                      {milestone.link && (
                        <div className="mt-4">
                          <a
                            href={milestone.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAFAFA] transition-colors hover:text-zinc-300"
                          >
                            <Globe size={13} className="text-[#A1A1AA]" />
                            <span>{milestone.link.label}</span>
                            <ArrowUpRight size={13} />
                          </a>
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* 3. Closing Résumé CTA */}
          <div className="mt-24 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#27272A] bg-[#111113] p-8 sm:flex-row sm:items-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#FAFAFA]">
                Want a copy of my résumé?
              </h3>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Full engineering summary, education, and project links.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#FAFAFA] px-6 text-sm font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
              >
                Open Résumé PDF
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
