import { useState } from "react";
import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import {
  IUP_RESEARCH,
  PROFILE,
  PROJECTS,
  TECH_MARQUEE,
  type ProjectItem,
} from "@/data/portfolio";
import { ButtonAnchor, ButtonLink } from "@/components/ui";
import { BorderlessProjectCard } from "@/components/BorderlessProjectCard";
import { TechStackSection } from "@/components/TechStackSection";
import { TypewriterText } from "@/components/TypewriterText";
import {
  ScrollChapter,
  ScrollParallaxCard,
  ScrollSectionReveal,
  ScrollVelocityRibbon,
} from "@/components/ScrollEffects";

const HERO_PHRASES = [
  "Building dependable software for real-world operations.",
  "Engineering full-stack web platforms and APIs.",
  "Designing geospatial survey and IoT systems.",
] as const;

const SELECTED_SLUGS = [
  "psm-e-learning",
  "travel-visa-platform",
  "smart-campus-iot",
  "nmcim-community-website",
] as const;

const HIGHLIGHTS = [
  {
    title: "PAMERKOM 2026: Consolation Prize",
    detail: "Final Year Project Competition, UMT and Cisco CDA-UMT",
    year: "2026",
    accent: "var(--accent)",
    to: "/awards",
  },
  {
    title: "IUP 2026: Conference Presenter",
    detail:
      "Integrated E-Learning Platform paper with Prof. Ts. Dr. Muhammad Suzuri Hitam",
    year: "2026",
    accent: "var(--sage)",
    to: "/research",
  },
  {
    title: "3× Dean's List",
    detail: "Bachelor of Computer Science (Software Engineering) with Honours",
    year: "2024–2026",
    accent: "var(--cobalt)",
    to: "/awards",
  },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function HomePage() {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;

  const selectedProjects: ProjectItem[] = SELECTED_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug),
  ).filter((p): p is ProjectItem => Boolean(p));

  const researchPhoto = IUP_RESEARCH.photos[0];

  return (
    <div className="text-fg">
      {/* Hero with Typewriter & Continuous Scroll Parallax Portrait */}
      <ScrollChapter>
        <section className="pt-24 pb-14 sm:pt-28 sm:pb-18 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.6, ease: EASE }}
                className="min-w-0 lg:col-span-7"
              >
                <h1 className="min-h-[3.6em] min-w-0 break-words font-heading text-3xl leading-[1.1] font-bold tracking-tight text-fg sm:min-h-[2.9em] sm:text-5xl lg:text-[3.5rem]">
                  <TypewriterText phrases={HERO_PHRASES} />
                </h1>

                <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-fg-secondary sm:mt-5 sm:text-lg sm:leading-[1.75]">
                  I&apos;m {PROFILE.name}. I design and deliver web platforms,
                  geospatial estimation tools, and connected IoT systems from
                  relational database architecture to live deployment.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <ButtonLink to="/work" variant="primary" size="md">
                    <span>Explore work</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </ButtonLink>

                  <ButtonAnchor
                    href={PROFILE.resumeUrl}
                    external
                    variant="secondary"
                    size="md"
                  >
                    <span>Résumé</span>
                  </ButtonAnchor>

                  <div className="flex items-center gap-1">
                    <ButtonAnchor
                      href={PROFILE.socials.github}
                      external
                      variant="ghost"
                      size="icon-md"
                      aria-label="GitHub"
                    >
                      <Github size={18} aria-hidden="true" />
                    </ButtonAnchor>
                    <ButtonAnchor
                      href={PROFILE.socials.linkedin}
                      external
                      variant="ghost"
                      size="icon-md"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={18} aria-hidden="true" />
                    </ButtonAnchor>
                  </div>
                </div>
              </motion.div>

              <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
                <ScrollParallaxCard yRange={[24, -36]} scaleRange={[0.96, 1]}>
                  <div className="aspect-[4/4.6] w-full overflow-hidden rounded-3xl bg-surface ring-1 ring-line">
                    {!portraitFailed ? (
                      <img
                        src={PROFILE.portrait}
                        alt={PROFILE.name}
                        width={800}
                        height={920}
                        fetchPriority="high"
                        onError={() => setPortraitFailed(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-heading text-3xl font-semibold text-fg-muted">
                        {PROFILE.monogram}
                      </div>
                    )}
                  </div>
                </ScrollParallaxCard>
              </div>
            </div>
          </div>
        </section>
      </ScrollChapter>

      {/* Scroll-Velocity Interactive Tech Ribbon (react-bits pattern) */}
      <ScrollVelocityRibbon items={TECH_MARQUEE} baseVelocity={-1.4} />

      {/* Selected Work (4 Flagship Projects with Continuous Scroll Depth) */}
      <ScrollChapter>
        <section className="py-16 sm:py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <ScrollSectionReveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                  <TypewriterText
                    phrases={["Selected work"]}
                    loop={false}
                    triggerOnView
                    typingSpeed={65}
                  />
                </h2>
                <p className="mt-2 max-w-lg text-sm text-fg-secondary sm:text-base">
                  Four flagship platforms spanning full-stack web, geospatial
                  survey tools, and connected IoT.
                </p>
              </div>
              <Link
                to="/work"
                className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-accent transition-opacity hover:opacity-80"
              >
                <span>View all {PROJECTS.length} projects</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </ScrollSectionReveal>

            <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
              {selectedProjects.map((project, index) => (
                <ScrollParallaxCard
                  key={project.slug}
                  yRange={index % 2 === 0 ? [34, -18] : [52, -26]}
                  scaleRange={[0.96, 1]}
                >
                  <BorderlessProjectCard project={project} index={index} />
                </ScrollParallaxCard>
              ))}
            </div>
          </div>
        </section>
      </ScrollChapter>

      {/* Research Preview with Scroll Parallax */}
      <ScrollChapter>
        <section className="bg-canvas-alt/75 py-16 sm:py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <ScrollSectionReveal className="min-w-0 lg:col-span-7">
                <p className="text-sm font-semibold text-sage">
                  {IUP_RESEARCH.shortConference}, {IUP_RESEARCH.date}
                </p>
                <h2 className="mt-3 break-words font-heading text-2xl leading-snug font-bold tracking-tight text-fg sm:text-3xl lg:text-4xl">
                  {IUP_RESEARCH.paperTitle}
                </h2>
                <div className="mt-8">
                  <ButtonLink to="/research" variant="secondary" size="md">
                    <span>Read research details</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </ButtonLink>
                </div>
              </ScrollSectionReveal>

              {researchPhoto && (
                <div className="min-w-0 lg:col-span-5">
                  <ScrollParallaxCard yRange={[36, -30]} scaleRange={[0.95, 1]}>
                    <div className="aspect-[4/4.2] w-full overflow-hidden rounded-3xl bg-surface ring-1 ring-line">
                      <img
                        src={researchPhoto.src}
                        alt={researchPhoto.caption}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </ScrollParallaxCard>
                </div>
              )}
            </div>
          </div>
        </section>
      </ScrollChapter>

      {/* Technology Stack */}
      <ScrollChapter>
        <TechStackSection />
      </ScrollChapter>

      {/* Recognition (Redesigned: Clean Asymmetric Editorial Entries) */}
      <ScrollChapter>
        <section className="bg-canvas-alt/75 py-16 sm:py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <ScrollSectionReveal className="lg:col-span-4">
                <h2 className="font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                  <TypewriterText
                    phrases={["Recognition"]}
                    loop={false}
                    triggerOnView
                    typingSpeed={65}
                  />
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
                  Verified competition, conference, and academic honours.
                </p>
                <Link
                  to="/awards"
                  className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent transition-opacity hover:opacity-80"
                >
                  <span>All credentials</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </ScrollSectionReveal>

              <div className="space-y-7 lg:col-span-8">
                {HIGHLIGHTS.map((item, idx) => (
                  <ScrollSectionReveal key={item.title} delay={idx * 0.08} y={22}>
                    <Link
                      to={item.to}
                      style={{ borderColor: item.accent }}
                      className="group flex flex-col justify-between gap-2 border-l-2 pl-5 py-1 transition-transform duration-200 hover:translate-x-1 sm:flex-row sm:items-baseline sm:gap-6"
                    >
                      <div className="min-w-0">
                        <h3 className="font-heading text-lg font-semibold text-fg transition-colors group-hover:text-accent sm:text-xl">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-fg-secondary">
                          {item.detail}
                        </p>
                      </div>
                      <span
                        className="shrink-0 font-mono text-xs font-medium tabular-nums"
                        style={{ color: item.accent }}
                      >
                        {item.year}
                      </span>
                    </Link>
                  </ScrollSectionReveal>
                ))}
              </div>
            </div>

            <ScrollSectionReveal
              y={28}
              className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-12 sm:flex-row sm:items-center"
            >
              <div className="max-w-xl">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                  <TypewriterText
                    phrases={["Open to engineering roles and collaborations."]}
                    loop={false}
                    triggerOnView
                    typingSpeed={42}
                  />
                </h2>
                <p className="mt-2.5 text-sm text-fg-secondary sm:text-base">
                  Send your scope, timeline, or role details for a direct reply.
                </p>
              </div>
              <ButtonLink to="/contact" variant="primary" size="md">
                <span>Get in touch</span>
                <ArrowRight size={15} aria-hidden="true" />
              </ButtonLink>
            </ScrollSectionReveal>
          </div>
        </section>
      </ScrollChapter>
    </div>
  );
}
