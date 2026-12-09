import type { ProjectItem } from "@/data/portfolio";

export function CaseStudyOverview({ project }: { project: ProjectItem }) {
  const narrative = [
    { label: "Problem", body: project.challenge },
    { label: "Approach", body: project.solution },
    { label: "Outcome", body: project.outcome },
  ];

  return (
    <section
      id="overview"
      aria-labelledby="case-study-overview-heading"
      className="py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="case-study-overview-heading"
            className="font-heading text-2xl font-semibold tracking-tight text-fg sm:text-3xl"
          >
            Overview
          </h2>
          <p className="mt-4 text-base leading-[1.8] text-fg-secondary sm:text-lg">
            {project.summary}
          </p>

          {project.technologies.length > 0 && (
            <p className="mt-6 text-xs text-fg-muted">
              {project.technologies.join(" · ")}
            </p>
          )}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3">
          {narrative.map((item) => (
            <div key={item.label} className="min-w-0">
              <h3 className="font-heading text-base font-semibold text-fg">
                {item.label}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.75] text-fg-secondary sm:text-[15px]">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {project.deliverables.length > 0 && (
          <div className="mt-16">
            <h3 className="font-heading text-xl font-semibold tracking-tight text-fg">
              Key capabilities
            </h3>
            <ul className="mt-6 grid grid-cols-1 gap-x-12 gap-y-7 sm:grid-cols-2">
              {project.deliverables.map((item) => (
                <li key={item.title} className="min-w-0">
                  <h4 className="font-heading text-[15px] font-semibold text-fg">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
