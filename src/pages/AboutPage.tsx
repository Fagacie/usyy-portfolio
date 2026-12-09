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
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Software engineering workstation",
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
            className="h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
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
      {/* Education & Academic Profile */}
      <section className="pt-28 pb-10 md:pt-36 md:pb-12">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-fg sm:text-5xl">
            About
          </h1>

          {/* Academic Profile Strip */}
          <SpotlightCard
            interactive={false}
            className="mt-8 p-6 sm:p-7"
          >
            <div className="grid grid-cols-1 gap-6 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-line">
              <div className="min-w-0 pt-0 lg:pr-6">
                <p className="text-xs font-medium text-accent">Programme</p>
                <p className="mt-1.5 text-sm font-medium leading-snug text-fg">
                  {PROFILE.academic.degree}
                </p>
              </div>
              <div className="min-w-0 pt-5 sm:pt-0 lg:px-6">
                <p className="text-xs font-medium text-accent">Institution</p>
                <p className="mt-1.5 text-sm font-medium leading-snug text-fg">
                  {PROFILE.academic.institution}
                </p>
              </div>
              <div className="min-w-0 pt-5 sm:pt-0 lg:px-6">
                <p className="text-xs font-medium text-accent">Study Period</p>
                <p className="mt-1.5 text-sm font-medium leading-snug text-fg">
                  {PROFILE.academic.entryYear} &ndash;{" "}
                  {PROFILE.academic.expectedGraduation} (Expected)
                </p>
              </div>
              <div className="min-w-0 pt-5 sm:pt-0 lg:pl-6">
                <p className="text-xs font-medium text-accent">Recognition</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span className="font-heading text-lg font-bold text-fg">
                    {PROFILE.academic.honour}
                  </span>
                  <Badge tone="accent">Honours</Badge>
                </div>
              </div>
            </div>
          </SpotlightCard>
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
