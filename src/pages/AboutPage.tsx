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
import { AWARDS, PROFILE } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

const TYPING_ROLES = [
  "Software Engineering.",
  "Full-Stack Development.",
  "Geospatial & IoT Systems.",
  "Applied AI & Research.",
] as const;

const STACK_PILLS = [
  "PHP 8.4",
  "Laravel 12",
  "Java 17",
  "Python",
  "React",
  "Next.js",
  "Tailwind CSS",
  "MySQL (3NF)",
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
  description: string;
  highlight: string;
  meta?: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  isCurrent?: boolean;
  link?: { label: string; href: string; internal?: boolean };
}

const STORY_MILESTONES: TimelineMilestone[] = [
  {
    id: "umt",
    period: "2023 – March 2027 (Expected)",
    role: "Bachelor of Computer Science (Software Engineering) with Honours",
    org: "Universiti Malaysia Terengganu (UMT)",
    description:
      "Core training in software architecture, 3NF relational database engineering, web development, algorithms, and developing interests in Artificial Intelligence, Machine Learning, and applied research.",
    highlight:
      "Three-time Dean's List recipient, PAMERKOM 2026 Consolation Prize recipient, and IUP 2026 conference presenter.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Software engineering workstation",
    icon: GraduationCap,
    link: { label: "IUP 2026 Research Presentation", href: "/research", internal: true },
  },
  {
    id: "nmcim",
    period: "2025 – Present",
    role: "Media & Publicity Officer (Former Treasurer)",
    org: "Nigerian Muslim Community in Malaysia (NMCIM)",
    description:
      "Directing official digital communications, publicity materials, and the community web platform (nmcim.vercel.app) since May 2026.",
    highlight:
      "Previously served as Treasurer (2025 – April 2026), managing organizational budgets and audited financial records.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Community leadership and digital communications collaboration",
    icon: Users,
    link: { label: "nmcim.vercel.app", href: "https://nmcim.vercel.app" },
  },
  {
    id: "usyytech",
    period: "Feb 2026 – Present",
    role: "Founder & Software Engineer",
    org: "USYYTECH SOLUTIONS",
    description:
      "Building full-stack web platforms, PHP/Laravel and Java backends, normalized 3NF databases, and connected IoT software for real-world clients.",
    highlight:
      "Delivering maintainable software systems from requirements scoping through production deployment.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Modern software engineering code workspace",
    icon: Building2,
    link: { label: "usyytechsolutions.vercel.app", href: PROFILE.agencyUrl },
  },
  {
    id: "ecohydrotech",
    period: "August 2026 – Present (Ongoing)",
    role: "Software Engineering Intern",
    org: "Eco Hydrotech Solutions Sdn. Bhd.",
    description:
      "Ongoing industrial training developing two production systems: the Survey Estimation System (SES) for SBES survey planning, distance/time estimation, geospatial mapping, and drone mapping estimation; and the Eco HydroTech Training Management System (ETMS) for sessions, instructors, bookings, modules, payments, and digital certification.",
    highlight:
      "Completed UMT industrial training progress assessment; placement remains active.",
    meta: "Company Supervisor: Assoc. Prof. Dr. Effi Helmy Ariffin · Faculty Supervisor: Dr. Siti NurFarahim Binti Shaharudin · Technical Guidance: Dr. Nurul Hidayah Binti Mat Zaki",
    image:
      "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Geospatial mapping and hydrographic survey planning visualization",
    icon: MapIcon,
    isCurrent: true,
    link: { label: "Explore SES & ETMS Builds", href: "/work", internal: true },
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
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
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
      {/* 1. CLEAN CENTERED EDITORIAL HERO + ACADEMIC SUMMARY + MARQUEE */}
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
              About &middot; {PROFILE.name}
            </p>

            <h1 className="mt-4 font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] text-[#FAFAFA]">
              Engineering software grounded in real workflows.
            </h1>

            <TypingRoles />

            <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
              Final-year Software Engineering student focused on dependable web
              platforms, 3NF data modeling, and geospatial/IoT software, with
              developing academic and research interests in Artificial
              Intelligence and Machine Learning.
            </p>
          </motion.div>

          {/* Compact Verified Academic Profile Strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 rounded-2xl border border-[#27272A] bg-[#111113] p-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                Programme
              </p>
              <p className="mt-1 text-sm font-medium text-[#FAFAFA]">
                {PROFILE.academic.degree}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                Institution
              </p>
              <p className="mt-1 text-sm font-medium text-[#FAFAFA]">
                {PROFILE.academic.institution}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                Study Period
              </p>
              <p className="mt-1 text-sm font-medium text-[#FAFAFA]">
                {PROFILE.academic.entryYear} &ndash;{" "}
                {PROFILE.academic.expectedGraduation} (Expected)
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                Academic Recognition
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-[#FAFAFA]">
                {PROFILE.academic.honour}
              </p>
            </div>
          </div>

          {/* Seamless Tech Marquee */}
          <div className="mt-14 border-t border-[#27272A]/80 pt-10">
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
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              Journey
            </p>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#FAFAFA]">
              Education, internship &amp; leadership.
            </h2>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/awards"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#111113] px-4 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-zinc-500 hover:text-[#FAFAFA]"
              >
                <span>View {AWARDS.length} verified certificates</span>
                <ArrowRight size={13} />
              </Link>
              <Link
                to="/research"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#111113] px-4 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-zinc-500 hover:text-[#FAFAFA]"
              >
                <span>IUP 2026 Research</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div ref={timelineRef} className="relative">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-4 w-px bg-[#27272A] md:left-1/2 md:-translate-x-1/2"
            />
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

                    <div
                      className={
                        photoOnLeft ? "md:order-1 md:pr-4" : "md:order-2 md:pl-4"
                      }
                    >
                      <TimelinePhoto milestone={milestone} />
                    </div>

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

                      {milestone.meta && (
                        <p className="mt-3 border-t border-[#27272A]/80 pt-3 font-mono text-[11px] leading-relaxed text-zinc-500">
                          {milestone.meta}
                        </p>
                      )}

                      {milestone.link && (
                        <div className="mt-4">
                          {milestone.link.internal ? (
                            <Link
                              to={milestone.link.href}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAFAFA] transition-colors hover:text-zinc-300"
                            >
                              <span>{milestone.link.label}</span>
                              <ArrowRight size={13} />
                            </Link>
                          ) : (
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
                          )}
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* 3. Closing Résumé CTA */}
          <div className="mt-24 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#27272A] bg-[#111113] p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#FAFAFA]">
                Want a copy of my résumé?
              </h3>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Full engineering summary, academic profile, research, and project
                links.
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
