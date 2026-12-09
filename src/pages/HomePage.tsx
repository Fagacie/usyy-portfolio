import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import {
  IUP_RESEARCH,
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from "@/data/portfolio";
import { ButtonAnchor, ButtonLink } from "@/components/ui";
import { BorderlessProjectCard } from "@/components/BorderlessProjectCard";
import { TechStackSection } from "@/components/TechStackSection";

const SELECTED_SLUGS = [
  "etms-training-management",
  "psm-e-learning",
  "survey-estimation-system",
  "smart-campus-iot",
  "travel-visa-platform",
  "nmcim-community-website",
] as const;

const HIGHLIGHTS = [
  {
    category: "Competition",
    title: "PAMERKOM 2026: Consolation Prize",
    detail: "Final Year Project Competition, UMT & Cisco CDA-UMT",
    year: "2026",
    to: "/awards",
  },
  {
    category: "Research",
    title: "IUP 2026: Conference Presenter",
    detail:
      "Integrated E-Learning Platform paper with Prof. Ts. Dr. Muhammad Suzuri Hitam",
    year: "2026",
    to: "/research",
  },
  {
    category: "Honour",
    title: "3× Dean's List",
    detail: "Sustained academic distinction in Software Engineering",
    year: "2024–2026",
    to: "/awards",
  },
] as const;

export function HomePage() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  const selectedProjects: ProjectItem[] = SELECTED_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug),
  ).filter((p): p is ProjectItem => Boolean(p));

  const researchPhoto = IUP_RESEARCH.photos[0];

  return (
    <div className="text-fg">
      {/* Hero */}
      <section className="pt-28 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold tracking-wide text-accent">
                Software Engineer
              </p>

              <h1 className="mt-4 font-heading text-4xl leading-[1.06] font-bold tracking-tight text-fg sm:text-5xl lg:text-6xl">
                Building dependable software for real-world operations
                <span className="text-accent">.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.75] text-fg-secondary sm:text-lg">
                I&apos;m {PROFILE.name}, a software engineer designing and
                delivering full-stack web platforms, geospatial estimation
                tools, and connected IoT systems, from relational database
                architecture to live production deployment.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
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

                <div className="ml-1 flex items-center gap-1">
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
            </div>

            <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
              <div className="aspect-[4/4.6] w-full overflow-hidden rounded-3xl bg-surface ring-1 ring-line">
                {!portraitFailed ? (
                  <img
                    src={PROFILE.portrait}
                    alt={PROFILE.name}
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-heading text-3xl font-semibold text-fg-muted">
                    {PROFILE.monogram}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                Selected work
              </h2>
              <p className="mt-2 max-w-lg text-sm text-fg-secondary sm:text-base">
                Full-stack platforms, geospatial survey tools, and IoT systems
                with documented architecture and live screens.
              </p>
            </div>
            <Link
              to="/work"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent transition-opacity hover:opacity-80"
            >
              <span>View all {PROJECTS.length} projects</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
            {selectedProjects.map((project, index) => (
              <BorderlessProjectCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Research preview (full details on /research) */}
      <section className="bg-canvas-alt/65 py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-sage">
                {IUP_RESEARCH.shortConference} &middot; {IUP_RESEARCH.date}
              </p>
              <h2 className="mt-3 font-heading text-2xl leading-snug font-bold tracking-tight text-fg sm:text-3xl lg:text-4xl">
                {IUP_RESEARCH.paperTitle}
              </h2>
              <div className="mt-8">
                <ButtonLink to="/research" variant="secondary" size="md">
                  <span>Read research details</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>

            {researchPhoto && (
              <div className="lg:col-span-5">
                <div className="aspect-[4/4.2] w-full overflow-hidden rounded-3xl bg-surface ring-1 ring-line">
                  <img
                    src={researchPhoto.src}
                    alt={researchPhoto.caption}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <TechStackSection />

      {/* Recognition & Contact */}
      <section className="bg-canvas-alt/65 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-fg sm:text-3xl">
              Recognition
            </h2>
            <Link
              to="/awards"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-opacity hover:opacity-80"
            >
              <span>All credentials</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <ul className="divide-y divide-line">
            {HIGHLIGHTS.map((item) => (
              <li key={item.title}>
                <Link
                  to={item.to}
                  className="group flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-accent">
                      {item.category}
                    </span>
                    <h3 className="mt-0.5 font-heading text-base font-semibold text-fg transition-colors group-hover:text-accent">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-fg-secondary">
                      {item.detail}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-xs text-fg-muted">
                    <span>{item.year}</span>
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-20 flex flex-col items-start justify-between gap-6 rounded-3xl bg-surface p-8 sm:flex-row sm:items-center sm:p-12">
            <div className="max-w-xl">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                Let&apos;s build something meaningful together
                <span className="text-accent">.</span>
              </h2>
              <p className="mt-2.5 text-sm text-fg-secondary sm:text-base">
                Open to software engineering roles, postgraduate research, and
                technical collaborations.
              </p>
            </div>
            <ButtonLink to="/contact" variant="primary" size="md">
              <span>Get in touch</span>
              <ArrowRight size={15} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
