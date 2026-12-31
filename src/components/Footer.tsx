import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-canvas-alt/65 py-14 text-sm text-fg-secondary">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-t border-line pt-10 md:flex-row md:items-center">
          <div>
            <Link
              to="/"
              className="font-heading text-[15px] font-semibold text-fg"
            >
              {PROFILE.name}
            </Link>
            <p className="mt-1 text-xs text-fg-muted">{PROFILE.location}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              to="/contact"
              className="font-medium text-fg transition-colors hover:text-accent"
            >
              Contact
            </Link>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-fg"
            >
              GitHub <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-fg"
            >
              LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.agencyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-fg"
            >
              USYYTECH <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-fg"
            >
              Résumé <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="mt-8 text-xs text-fg-muted">
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
      </div>
    </footer>
  );
}
