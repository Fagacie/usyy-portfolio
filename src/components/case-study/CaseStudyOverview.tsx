import type { ProjectItem } from "@/data/portfolio";

export function CaseStudyOverview({ project }: { project: ProjectItem }) {
  const sections = [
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
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="case-study-overview-heading"
            className="font-heading text-2xl font-bold tracking-tight text-fg sm:text-3xl"
          >
            Overview
          </h2>
          <p className="mt-4 text-base leading-[1.8] text-fg-secondary sm:text-lg">
            {project.summary}
          </p>

          {project.technologies.length > 0 && (
            <ul
              aria-label="Technologies used"
              className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-fg-muted"
            >
              {project.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Simple, Card-Free Problem / Approach / Outcome */}
        <dl className="mt-14 divide-y divide-line border-y border-line">
          {sections.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:gap-8"
            >
              <dt className="font-heading text-base font-semibold text-fg md:col-span-3">
                {item.label}
              </dt>
              <dd className="max-w-[65ch] text-sm leading-[1.78] text-fg-secondary sm:text-[15px] md:col-span-9">
                {item.body}
              </dd>
            </div>
          ))}
        </dl>

        {/* Simple, Card-Free Key Capabilities */}
        {project.deliverables.length > 0 && (
          <div className="mt-14">
            <h3 className="font-heading text-xl font-bold tracking-tight text-fg">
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
