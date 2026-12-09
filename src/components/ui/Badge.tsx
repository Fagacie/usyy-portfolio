import type { ReactNode } from "react";

export type BadgeTone = "neutral" | "accent" | "emerald" | "warm";

const TONES: Record<BadgeTone, string> = {
  neutral: "bg-surface text-fg-secondary",
  accent: "bg-accent-soft text-accent",
  emerald: "bg-accent-soft text-accent",
  warm: "bg-surface text-fg",
};

export function Badge({
  tone = "neutral",
  className = "",
  children,
}: {
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${TONES[tone]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}

export function statusTone(statusLabel: string): BadgeTone {
  return statusLabel.toLowerCase().includes("live") ? "accent" : "neutral";
}
