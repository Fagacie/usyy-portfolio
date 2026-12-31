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

interface TechGroup {
  label: string;
  items: TechItem[];
}

const STACK_GROUPS: TechGroup[] = [
  {
    label: "Backend",
    items: [
      { name: "PHP 8.4", icon: siPhp },
      { name: "Laravel 12", icon: siLaravel },
      { name: "Java 17", icon: siOpenjdk, monochrome: true },
      { name: "NestJS", icon: siNestjs },
      { name: "FastAPI", icon: siFastapi },
      { name: "Python", icon: siPython },
    ],
  },
  {
    label: "Frontend & mobile",
    items: [
      { name: "React", icon: siReact },
      { name: "TypeScript", icon: siTypescript },
      { name: "Next.js", icon: siNextdotjs, monochrome: true },
      { name: "Vue 3", icon: siVuedotjs },
      { name: "Tailwind CSS", icon: siTailwindcss },
      { name: "Flutter", icon: siFlutter },
    ],
  },
  {
    label: "Data",
    items: [
      { name: "MySQL 8.0", icon: siMysql },
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "Redis", icon: siRedis },
    ],
  },
  {
    label: "GIS, IoT & cloud",
    items: [
      { name: "Leaflet GIS", icon: siLeaflet },
      { name: "Raspberry Pi", icon: siRaspberrypi },
      { name: "MicroPython", icon: siMicropython, monochrome: true },
      { name: "MQTT", icon: siMqtt },
      { name: "Docker", icon: siDocker },
      { name: "Tomcat", icon: siApachetomcat },
      { name: "Vercel", icon: siVercel, monochrome: true },
      { name: "Firebase", icon: siFirebase },
    ],
  },
];

export function TechStackSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="stack"
      className="scroll-mt-24 border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            Technology stack
          </h2>
          <p className="mt-2 text-sm text-fg-secondary sm:text-base">
            Core tools used across shipped builds.
          </p>
        </div>

        <div className="mt-12 divide-y divide-line border-t border-line">
          {STACK_GROUPS.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-1 gap-5 py-7 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <h3 className="text-sm font-medium text-fg-muted lg:col-span-3">
                {group.label}
              </h3>

              <ul className="flex flex-wrap items-center gap-x-7 gap-y-4 lg:col-span-9">
                {group.items.map((item) => {
                  const brandColor = item.monochrome
                    ? "var(--text-primary)"
                    : `#${item.icon.hex}`;
                  return (
                    <motion.li
                      key={item.name}
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      transition={{ duration: 0.16 }}
                      className="group flex items-center gap-2.5"
                    >
                      <svg
                        role="img"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-5 w-5 shrink-0 fill-current transition-transform duration-150 group-hover:scale-110"
                        style={{ color: brandColor }}
                      >
                        <path d={item.icon.path} />
                      </svg>
                      <span className="text-sm font-medium text-fg-secondary transition-colors group-hover:text-fg">
                        {item.name}
                      </span>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
