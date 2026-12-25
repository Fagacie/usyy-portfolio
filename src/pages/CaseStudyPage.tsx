import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight, ExternalLink, Lock } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ButtonAnchor, ButtonLink } from "@/components/ui";
import { ProjectScreenshotGallery } from "@/components/ProjectScreenshotGallery";
import { CaseStudyOverview } from "@/components/case-study/CaseStudyOverview";
import { CaseStudyArchitecture } from "@/components/case-study/CaseStudyArchitecture";

export function CaseStudyPage() {
  const { slug } = useParams();
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  if (!project) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-canvas px-6 text-center">
        <h1 className="font-heading text-3xl font-semibold text-fg">
          Project not found
        </h1>
        <ButtonLink to="/work" variant="primary" size="sm" className="mt-6">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to Work</span>
        </ButtonLink>
      </div>
    );
  }

  const previousProject =
    projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;

  const baseScreenshots = project.screenshots ?? [];
  const effectiveScreenshots =
    project.image && !baseScreenshots.some((s) => s.src === project.image)
      ? [
          {
            src: project.image,
            title: project.shortTitle,
            alt: project.imageAlt ?? `${project.title} screenshot`,
            caption: project.shortOutcome,
            fit: project.imageFit,
          },
          ...baseScreenshots,
        ]
      : baseScreenshots;

  return (
    <div className="text-fg">
      <section className="pt-28 pb-10 md:pt-36 md:pb-14">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Link
            to="/work"
            className="inline-flex items-center gap-1.5 text-sm text-fg-secondary transition-colors hover:text-fg"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Work</span>
          </Link>

          <div className="mt-8 max-w-3xl">
            <p className="text-sm text-fg-muted">
              {project.subcategory} &middot; {project.timeline}
            </p>
            <h1 className="mt-3 font-heading text-4xl leading-[1.08] font-bold tracking-tight text-fg sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-fg-secondary">
              {project.shortOutcome}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <ButtonAnchor
                  href={project.liveUrl}
                  external
                  variant="primary"
                  size="md"
                >
                  <span>{project.liveLabel || "Visit site"}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </ButtonAnchor>
              )}
              {project.researchUrl && (
                <ButtonLink
                  to={project.researchUrl}
                  variant="secondary"
                  size="md"
                >
                  <span>IUP 2026 Research</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </ButtonLink>
              )}
              <ButtonLink
                to="/contact"
                variant={project.liveUrl ? "secondary" : "primary"}
                size="md"
              >
                <Lock size={14} aria-hidden="true" />
                <span>Request code access</span>
              </ButtonLink>
            </div>

            <p className="mt-4 text-xs text-fg-muted">
              Private repository &middot; Source walkthrough and access available
              upon request.
            </p>
          </div>
        </div>
      </section>

      <CaseStudyOverview project={project} />

      <ProjectScreenshotGallery
        screenshots={effectiveScreenshots}
        note={project.screenshotsNote}
      />

      <CaseStudyArchitecture project={project} />

      {(previousProject || nextProject) && (
        <section className="py-12">
          <nav
            aria-label="Project navigation"
            className="mx-auto flex max-w-6xl flex-col justify-between gap-6 border-t border-line px-6 pt-10 sm:flex-row sm:items-center lg:px-8"
          >
            {previousProject ? (
              <Link
                to={`/projects/${previousProject.slug}`}
                className="group inline-flex items-center gap-3 text-fg-secondary transition-colors hover:text-fg"
              >
                <ArrowLeft
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-x-0.5"
                />
                <span>
                  <span className="block text-xs text-fg-muted">Previous</span>
                  <span className="font-heading text-base font-semibold text-fg">
                    {previousProject.shortTitle}
                  </span>
                </span>
              </Link>
            ) : (
              <span />
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group inline-flex items-center gap-3 text-right text-fg-secondary transition-colors hover:text-fg sm:ml-auto"
              >
                <span>
                  <span className="block text-xs text-fg-muted">Next</span>
                  <span className="font-heading text-base font-semibold text-fg">
                    {nextProject.shortTitle}
                  </span>
                </span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            )}
          </nav>
        </section>
      )}
    </div>
  );
}
