import {
  ArrowDown,
  ArrowRight,
  Cloud,
  Cpu,
  Database,
  FileOutput,
  Globe,
  Layers,
  Map as MapIcon,
  Monitor,
  Radio,
  Server,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

function getStageIcon(stageLabel: string): LucideIcon {
  const lower = stageLabel.toLowerCase();
  if (/(actor|role|user|client)/.test(lower)) return UserRound;
  if (/(presentation|view|portal|public|ui|layout)/.test(lower)) return Monitor;
  if (/(service|logic|backend|api|engine|intelligence|admin)/.test(lower))
    return Server;
  if (/(persistence|storage|data|db|spatial)/.test(lower)) return Database;
  if (/(guard|security|auth)/.test(lower)) return ShieldCheck;
  if (/(sensor|edge|hardware)/.test(lower)) return Cpu;
  if (/(transport|mqtt|network)/.test(lower)) return Radio;
  if (/(gis|map)/.test(lower)) return MapIcon;
  if (/(cloud|delivery)/.test(lower)) return Cloud;
  if (/(export|report)/.test(lower)) return FileOutput;
  if (/(web|site)/.test(lower)) return Globe;
  return Layers;
}

function getGridClass(count: number): string {
  if (count >= 4) return "grid-cols-1 md:grid-cols-2 lg:grid-cols-4";
  if (count === 3) return "grid-cols-1 md:grid-cols-3";
  if (count === 2) return "grid-cols-1 md:grid-cols-2";
  return "grid-cols-1";
}

export function CaseStudyArchitecture({ project }: { project: ProjectItem }) {
  if (project.stages.length === 0) return null;
  const stageCount = project.stages.length;

  return (
    <section
      id="architecture"
      aria-labelledby="case-study-architecture-heading"
      className="py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <h2
          id="case-study-architecture-heading"
          className="font-heading text-2xl font-bold tracking-tight text-fg sm:text-3xl"
        >
          System architecture
        </h2>

        <ol className={`mt-10 grid gap-8 lg:gap-6 ${getGridClass(stageCount)}`}>
          {project.stages.map((stage, index) => {
            const Icon = getStageIcon(stage.stageLabel);
            const isLast = index === stageCount - 1;

            return (
              <li
                key={`${stage.stageNumber}-${stage.stageLabel}`}
                className="flex min-w-0 flex-col"
              >
                <div className="flex items-center gap-3">
                  <Icon
                    size={22}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="shrink-0 text-accent"
                  />
                  <h3 className="font-heading text-base font-semibold text-fg">
                    {stage.stageLabel}
                  </h3>
                  {!isLast && (
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="ml-auto hidden shrink-0 text-fg-muted lg:block"
                    />
                  )}
                </div>

                <ul className="mt-4 space-y-2.5 border-l border-line pl-4">
                  {stage.nodes.map((node) => (
                    <li
                      key={`${node.title}-${node.tag}`}
                      className="rounded-xl bg-surface px-4 py-3"
                    >
                      <p className="text-sm font-medium text-fg">{node.title}</p>
                      <p className="mt-0.5 text-xs text-fg-secondary">
                        {node.tag}
                      </p>
                    </li>
                  ))}
                </ul>

                {!isLast && (
                  <ArrowDown
                    size={15}
                    aria-hidden="true"
                    className="mt-5 ml-1 text-fg-muted lg:hidden"
                  />
                )}
              </li>
            );
          })}
        </ol>

        {/* Improved Challenge & Architectural Decision Section (Clean Paired Rows) */}
        {project.decisions.length > 0 && (
          <div className="mt-16 border-t border-line pt-12">
            <h3 className="font-heading text-xl font-bold tracking-tight text-fg">
              Challenges &amp; architectural decisions
            </h3>
            <div className="mt-8 space-y-8">
              {project.decisions.map((item, idx) => (
                <div
                  key={`${item.challenge}-${idx}`}
                  className="grid grid-cols-1 gap-6 border-b border-line pb-8 last:border-b-0 last:pb-0 lg:grid-cols-2 lg:gap-12"
                >
                  <div className="min-w-0 border-l-2 border-line-strong pl-5">
                    <h4 className="text-xs font-semibold text-fg-muted">
                      Challenge
                    </h4>
                    <p className="mt-2 text-sm leading-[1.75] text-fg-secondary sm:text-[15px]">
                      {item.challenge}
                    </p>
                  </div>
                  <div className="min-w-0 border-l-2 border-accent pl-5">
                    <h4 className="text-xs font-semibold text-accent">
                      Architectural decision
                    </h4>
                    <p className="mt-2 text-sm leading-[1.75] text-fg sm:text-[15px]">
                      {item.decision}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
