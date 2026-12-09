import type { ReactNode } from "react";

export { Button, ButtonAnchor, ButtonLink, buttonClassName } from "./Button";
export type { ButtonSize, ButtonVariant } from "./Button";
export { Badge, statusTone } from "./Badge";
export type { BadgeTone } from "./Badge";

/** Clean, unadorned surface container (zero glow, zero decorative chrome). */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-surface ${className}`.trim()}>
      {children}
    </div>
  );
}

/** Clean heading block (no decorative eyebrow dash). */
export function SectionHeader({
  title,
  description,
  action,
  id,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${className}`.trim()}
    >
      <div className="min-w-0">
        <h2
          id={id}
          className="font-heading text-2xl font-semibold tracking-tight text-fg sm:text-3xl"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-secondary sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
