import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  siApachetomcat,
  siDocker,
  siFastapi,
  siFirebase,
  siFlutter,
  siLaravel,
  siLeaflet,
  siMicropython,
  siMqtt,
  siMysql,
  siNestjs,
  siNextdotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siRaspberrypi,
  siReact,
  siRedis,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";

interface TechItem {
  name: string;
  icon: SimpleIcon;
  monochrome?: boolean;
}

const STACK_ITEMS: TechItem[] = [
  { name: "PHP 8.4", icon: siPhp },
  { name: "Laravel 12", icon: siLaravel },
  { name: "Java 17", icon: siOpenjdk, monochrome: true },
  { name: "NestJS", icon: siNestjs },
  { name: "FastAPI", icon: siFastapi },
  { name: "Python", icon: siPython },
  { name: "React", icon: siReact },
  { name: "TypeScript", icon: siTypescript },
  { name: "Next.js", icon: siNextdotjs, monochrome: true },
  { name: "Vue 3", icon: siVuedotjs },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "Flutter", icon: siFlutter },
  { name: "MySQL 8.0", icon: siMysql },
  { name: "PostgreSQL", icon: siPostgresql },
  { name: "Redis", icon: siRedis },
  { name: "Leaflet GIS", icon: siLeaflet },
  { name: "Raspberry Pi", icon: siRaspberrypi },
  { name: "MicroPython", icon: siMicropython, monochrome: true },
  { name: "MQTT", icon: siMqtt },
  { name: "Docker", icon: siDocker },
  { name: "Tomcat", icon: siApachetomcat },
  { name: "Vercel", icon: siVercel, monochrome: true },
  { name: "Firebase", icon: siFirebase },
];

export function TechStackSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-fg sm:text-3xl">
            Technology stack
          </h2>
          <p className="mt-2 text-sm text-fg-secondary sm:text-base">
            Languages, frameworks, databases, and hardware tools used across
            production builds.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {STACK_ITEMS.map((item) => {
            const brandColor = item.monochrome
              ? "var(--text-primary)"
              : `#${item.icon.hex}`;
            return (
              <motion.li
                key={item.name}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                transition={{ duration: 0.18 }}
                className="flex min-w-0 items-center gap-3 rounded-xl bg-surface/90 px-3.5 py-3 ring-1 ring-line transition-colors duration-200 hover:bg-surface-hover hover:ring-accent/45"
              >
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                  style={
                    {
                      backgroundColor: item.monochrome
                        ? "var(--bg-canvas-alt)"
                        : `color-mix(in srgb, #${item.icon.hex} 14%, transparent)`,
                    } as CSSProperties
                  }
                >
                  <svg
                    role="img"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4.5 w-4.5 fill-current"
                    style={{ color: brandColor }}
                  >
                    <path d={item.icon.path} />
                  </svg>
                </span>
                <span className="truncate text-sm font-medium text-fg">
                  {item.name}
                </span>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
