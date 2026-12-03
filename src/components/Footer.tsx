import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success("Email copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy email.");
    }
  }

  return (
    <footer className="border-t border-[#27272A] bg-[#09090B] text-[#A1A1AA]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Col 1: Brand */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#27272A] bg-[#FAFAFA] font-heading text-xs font-bold text-[#09090B]">
                {PROFILE.monogram}
              </span>
              <span className="font-heading text-sm font-bold text-[#FAFAFA]">
                {PROFILE.name}
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
              Software Engineering | Software Development | Artificial
              Intelligence | Machine Learning | Research.
            </p>
            <p className="flex items-center gap-1.5 text-xs text-zinc-500">
              <MapPin size={12} />
              <span>{PROFILE.location}</span>
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-3">
            <h4 className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FAFAFA]">
              Pages
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", to: "/" },
                { label: "Work", to: "/work" },
                { label: "Research", to: "/research" },
                { label: "About", to: "/about" },
                { label: "Awards", to: "/awards" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct Contact & Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FAFAFA]">
              Connect
            </h4>
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-sm text-[#FAFAFA] hover:text-zinc-300"
              >
                <Mail size={14} className="text-[#A1A1AA]" />
                <span>{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy email"
                className="cursor-pointer rounded-md border border-[#27272A] bg-[#111113] p-1.5 text-[#A1A1AA] hover:border-zinc-500 hover:text-[#FAFAFA]"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#FAFAFA]"
              >
                <span>GitHub</span>
                <ArrowUpRight size={12} />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#FAFAFA]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={12} />
              </a>
              <a
                href={PROFILE.agencyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#FAFAFA]"
              >
                <span>USYYTECH</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#27272A] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FAFAFA]"
          >
            Download Résumé PDF
          </a>
        </div>
      </div>
    </footer>
  );
}
