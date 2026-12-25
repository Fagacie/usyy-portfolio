import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectImage } from "@/components/ProjectImage";

const EASE = [0.22, 1, 0.36, 1] as const;

export function BorderlessProjectCard({
  project,
  index,
  className = "",
  frameClassName = "aspect-[16/10]",
}: {
  project: ProjectItem;
  index: number;
  className?: string;
  frameClassName?: string;
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const screenCount = project.screenshots?.length ?? (project.image ? 1 : 0);

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduceMotion ? 0 : 0.4,
        delay: reduceMotion ? 0 : Math.min((index % 2) * 0.05, 0.1),
        ease: EASE,
      }}
      className={`group ${className}`.trim()}
    >
      <Link to={`/projects/${project.slug}`} className="block">
        {/* Elevated studio cover stage */}
        <div className="overflow-hidden rounded-2xl bg-surface p-3 ring-1 ring-line transition-colors duration-300 group-hover:ring-accent/50 sm:p-4">
          <div
            className={`relative w-full overflow-hidden rounded-xl bg-canvas shadow-sm ${frameClassName}`}
          >
            <ProjectImage
              src={project.image}
              alt={project.imageAlt ?? `${project.title} cover preview`}
              wrapperClassName="h-full w-full"
              imageClassName="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
            />
          </div>
        </div>

        {/* Clean editorial metadata below */}
        <div className="mt-4 flex items-start justify-between gap-4 px-0.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium text-accent">
                {project.category}
              </span>
              <span aria-hidden="true" className="text-fg-muted">
                &middot;
              </span>
              <span className="text-fg-muted">{project.timeline}</span>
              {screenCount > 1 && (
                <>
                  <span aria-hidden="true" className="text-fg-muted">
                    &middot;
                  </span>
                  <span className="text-fg-muted">{screenCount} screens</span>
                </>
              )}
            </div>

            <h3 className="mt-1.5 font-heading text-lg font-semibold tracking-tight text-fg transition-colors group-hover:text-accent">
              {project.shortTitle}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-fg-secondary">
              {project.shortOutcome}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-fg-secondary transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-fg"
          >
            <ArrowUpRight size={15} />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
