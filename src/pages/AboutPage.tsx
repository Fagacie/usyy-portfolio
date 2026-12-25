import { useRef, useState } from "react";
import { Link } from "react-router";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  FileText,
  Globe,
  GraduationCap,
  Map as MapIcon,
  Users,
  type LucideIcon,
} from "lucide-react";
import { AWARDS, PROFILE } from "@/data/portfolio";
import {
  Badge,
  ButtonAnchor,
  ButtonLink,
  SectionHeader,
  SpotlightCard,
} from "@/components/ui";
import { TypewriterText } from "@/components/TypewriterText";

const EASE = [0.22, 1, 0.36, 1] as const;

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
    image: "/assets/research/iup-2026-conference-group.jpeg",
    imageAlt: "Conference delegates and faculty at IUP 2026, Universiti Malaysia Terengganu",
    icon: GraduationCap,
    link: {
      label: "IUP 2026 Research Presentation",
      href: "/research",
      internal: true,
    },
  },
  {
    id: "nmcim",
    period: "2025 – Present",
    role: "Media & Publicity Officer (Former Treasurer)",
    org: "Nigerian Muslim Community in Malaysia (NMCIM)",
    description:
      "Directing official digital communications, publicity materials, and the community web platform (www.nmcim.org) since May 2026.",
    highlight:
      "Previously served as Treasurer (2025 – April 2026), managing organizational budgets and audited financial records.",
    image: "/assets/projects/nmcim-community-website/homepage.jpg",
    imageAlt: "Nigerian Muslim Community in Malaysia official website homepage",
    icon: Users,
    link: { label: "www.nmcim.org", href: "https://www.nmcim.org/" },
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
    image: "/assets/projects/travel-visa-platform/home.jpg",
    imageAlt: "Full-stack travel and visa platform built by USYYTECH SOLUTIONS",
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
    image: "/assets/projects/survey-estimation-system/map-planner.jpg",
    imageAlt: "Survey Estimation System Leaflet GIS map planner built at Eco Hydrotech Solutions",
    icon: MapIcon,
    isCurrent: true,
    link: { label: "Explore SES & ETMS Builds", href: "/work", internal: true },
  },
];

function TimelinePhoto({ milestone }: { milestone: TimelineMilestone }) {
  const [failed, setFailed] = useState(false);
  const Icon = milestone.icon;

  return (
    <div className="photo-card group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-surface shadow-lg">
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-canvas text-accent">
            <Icon size={22} />
          </div>
          <div>
            <p className="font-heading text-sm font-semibold text-fg">
              {milestone.org}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-fg-secondary">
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
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/70 via-transparent to-transparent" />
        </>
      )}
    </div>
  );
}

export function AboutPage() {
  const prefersReducedMotion = useReducedMotion();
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
    <div className="text-fg">
      {/* Personal Intro & Academic Profile */}
      <section className="pt-28 pb-12 sm:pt-32 md:pt-36 md:pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-8">
              <h1 className="min-h-[1.2em] font-heading text-3xl leading-[1.1] font-bold tracking-tight text-fg sm:text-5xl">
                <TypewriterText
                  phrases={[`About ${PROFILE.shortName}.`]}
                  loop={false}
                  typingSpeed={70}
                />
              </h1>

              <p className="mt-4 max-w-2xl text-[15px] leading-[1.78] text-fg-secondary sm:text-lg">
                I&apos;m {PROFILE.name}, a Software Engineering Honours student
                at {PROFILE.academic.institution} and founder of USYYTECH
                SOLUTIONS. I build full-stack web platforms, geospatial survey
                tools, and connected IoT systems focused on reliable daily
                operations.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink to="/contact" variant="primary" size="md">
                  <span>Get in touch</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </ButtonLink>
                <ButtonAnchor
                  href={PROFILE.resumeUrl}
                  external
                  variant="secondary"
                  size="md"
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>Open Résumé PDF</span>
                </ButtonAnchor>
              </div>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="aspect-[4/4.6] w-full max-w-[260px] overflow-hidden rounded-3xl bg-surface ring-1 ring-line">
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Clean Card-Free Hairline Academic Profile Strip */}
          <dl className="mt-14 grid grid-cols-1 gap-6 border-y border-line py-7 sm:grid-cols-2 lg:grid-cols-4">
            <div className="min-w-0">
              <dt className="text-xs font-medium text-accent">Programme</dt>
              <dd className="mt-1.5 text-sm font-medium leading-snug text-fg">
                {PROFILE.academic.degree}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs font-medium text-accent">Institution</dt>
              <dd className="mt-1.5 text-sm font-medium leading-snug text-fg">
                {PROFILE.academic.institution}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs font-medium text-accent">Study Period</dt>
              <dd className="mt-1.5 text-sm font-medium leading-snug text-fg">
                {PROFILE.academic.entryYear} &ndash;{" "}
                {PROFILE.academic.expectedGraduation} (Expected)
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs font-medium text-accent">Recognition</dt>
              <dd className="mt-1.5 font-heading text-base font-bold text-fg">
                {PROFILE.academic.honour} · IUP &amp; PAMERKOM 2026
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Education, Internship & Leadership Timeline */}
      <section aria-labelledby="journey-heading" className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <SectionHeader
            id="journey-heading"
            eyebrow="Journey"
            title="Education, internship & leadership."
            description="Academic training, community stewardship, independent engineering, and ongoing industrial placement."
            action={
              <div className="flex flex-wrap items-center gap-2.5">
                <ButtonLink to="/awards" variant="secondary" size="sm">
                  <span>View {AWARDS.length} verified certificates</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </ButtonLink>
                <ButtonLink to="/research" variant="secondary" size="sm">
                  <span>IUP 2026 Research</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </ButtonLink>
              </div>
            }
            className="mb-16"
          />

          <div ref={timelineRef} className="relative">
            {/* Static timeline rail */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-4 w-px bg-line md:left-1/2 md:-translate-x-1/2"
            />
            {/* Sky-accent scroll progress line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: prefersReducedMotion ? 1 : smoothScaleY }}
              className="absolute top-0 bottom-0 left-4 w-0.5 origin-top bg-accent md:left-1/2 md:-translate-x-1/2"
            />

            <div className="space-y-14 md:space-y-20">
              {STORY_MILESTONES.map((milestone, index) => {
                const photoOnLeft = index % 2 === 0;

                return (
                  <motion.article
                    key={milestone.id}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 20 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.45,
                      ease: EASE,
                    }}
                    className="relative grid grid-cols-1 items-center gap-6 pl-10 sm:pl-12 md:grid-cols-2 md:gap-14 md:pl-0"
                  >
                    {/* Timeline node */}
                    <div
                      aria-hidden="true"
                      className="absolute top-6 left-4 z-10 -translate-x-1/2 md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                    >
                      {milestone.isCurrent ? (
                        <span className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-canvas">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        </span>
                      ) : (
                        <span className="flex h-3 w-3 items-center justify-center rounded-full border-2 border-line-strong bg-canvas" />
                      )}
                    </div>

                    <div
                      className={`min-w-0 ${
                        photoOnLeft ? "md:order-1 md:pr-4" : "md:order-2 md:pl-4"
                      }`}
                    >
                      <TimelinePhoto milestone={milestone} />
                    </div>

                    <div
                      className={`min-w-0 ${
                        photoOnLeft ? "md:order-2 md:pl-4" : "md:order-1 md:pr-4"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          tone={milestone.isCurrent ? "accent" : "neutral"}
                          dot={milestone.isCurrent}
                        >
                          {milestone.period}
                        </Badge>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                          {milestone.org}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-heading text-xl font-bold tracking-tight text-fg sm:text-2xl">
                        {milestone.role}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
                        {milestone.description}
                      </p>
                      <p className="mt-2.5 text-sm font-medium leading-relaxed text-fg">
                        {milestone.highlight}
                      </p>

                      {milestone.meta && (
                        <p className="mt-3 border-t border-line pt-3 font-mono text-[11px] leading-relaxed text-fg-muted break-words">
                          {milestone.meta}
                        </p>
                      )}

                      {milestone.link && (
                        <div className="mt-4">
                          {milestone.link.internal ? (
                            <Link
                              to={milestone.link.href}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-colors hover:text-accent-strong"
                            >
                              <span>{milestone.link.label}</span>
                              <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                          ) : (
                            <a
                              href={milestone.link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-colors hover:text-accent-strong"
                            >
                              <Globe
                                size={13}
                                aria-hidden="true"
                                className="text-fg-muted"
                              />
                              <span>{milestone.link.label}</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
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

          {/* 4. CLOSING RÉSUMÉ CTA */}
          <SpotlightCard className="mt-24 p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  Curriculum Vitae
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-bold text-fg">
                  Want a copy of my résumé?
                </h3>
                <p className="mt-1 text-sm text-fg-secondary">
                  Full engineering summary, academic profile, research, and
                  project links.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <ButtonAnchor
                  href={PROFILE.resumeUrl}
                  external
                  variant="primary"
                  size="md"
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>Open Résumé PDF</span>
                </ButtonAnchor>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </div>
  );
}
