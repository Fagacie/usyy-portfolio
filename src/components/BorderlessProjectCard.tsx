import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowUpRight, Layers } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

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
  const [failed, setFailed] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.08, ease: EASE }}
      className={`group ${className}`}
    >
      <Link
        to={`/projects/${project.slug}`}
        className={`photo-card relative block w-full overflow-hidden rounded-2xl border border-[#27272A] bg-[#111113] transition-colors duration-300 hover:border-zinc-500/60 shadow-lg ${frameClassName}`}
      >
        {!failed ? (
          <img
            src={project.image}
            alt={project.shortTitle}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center bg-[#111113]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(250,250,250,0.09) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#27272A] bg-[#09090B] text-zinc-400">
              <Layers size={20} />
            </div>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10 transition-opacity duration-300 group-hover:via-black/55"
        />

        {/* Top Right Arrow */}
        <div className="absolute top-4 right-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/55 text-[#FAFAFA] backdrop-blur-md transition-all duration-300 group-hover:border-[#FAFAFA] group-hover:bg-[#FAFAFA] group-hover:text-[#09090B]">
            <ArrowUpRight size={16} />
          </span>
        </div>

        {/* Overlaid Text */}
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {project.pills.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#FAFAFA] backdrop-blur-md"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#FAFAFA]">
            {project.shortTitle}
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-zinc-300 line-clamp-2">
            {project.shortOutcome}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
