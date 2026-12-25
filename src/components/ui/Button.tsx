import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { Link, type LinkProps } from "react-router";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "icon-sm" | "icon-md";

const BASE =
  "inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-fg font-semibold hover:bg-accent-strong shadow-sm",
  secondary:
    "border border-line bg-surface text-fg hover:border-line-strong hover:bg-surface-hover",
  ghost: "text-fg-secondary hover:bg-surface hover:text-fg",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-5 text-sm",
  "icon-sm": "h-9 w-9",
  "icon-md": "h-11 w-11",
};

export function buttonClassName(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  extra = "",
) {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${extra}`.trim();
}

type StyleProps = { variant?: ButtonVariant; size?: ButtonSize };

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & StyleProps) {
  return (
    <button
      type={type}
      className={buttonClassName(variant, size, className)}
      {...rest}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  ...rest
}: LinkProps & StyleProps) {
  return (
    <Link className={buttonClassName(variant, size, className)} {...rest} />
  );
}

export function ButtonAnchor({
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> &
  StyleProps & { external?: boolean }) {
  return (
    <a
      className={buttonClassName(variant, size, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    />
  );
}
