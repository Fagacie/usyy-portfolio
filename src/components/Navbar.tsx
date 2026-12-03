import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeProvider";
import { PROFILE } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Research", href: "/research" },
  { label: "About", href: "/about" },
  { label: "Awards", href: "/awards" },
  { label: "Contact", href: "/contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href ||
    (href === "/work" && pathname.startsWith("/projects/"));

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-50 mx-auto max-w-5xl px-4">
        <div className="site-header-pill grid h-14 grid-cols-2 items-center rounded-full border border-[#27272A] bg-zinc-950/75 px-3.5 sm:px-5 shadow-lg backdrop-blur-md md:grid-cols-3">
          {/* Left: Monogram + Wordmark */}
          <div className="flex items-center justify-start">
            <Link
              to="/"
              aria-label="Usman Abbas Adamu home"
              className="inline-flex items-center gap-2.5 select-none"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#27272A] bg-[#FAFAFA] font-heading text-xs font-bold text-[#09090B]">
                {PROFILE.monogram}
              </span>
              <span className="font-heading text-sm font-bold tracking-tight text-[#FAFAFA]">
                {PROFILE.shortName}
              </span>
            </Link>
          </div>

          {/* Center: Optically Centered Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center justify-center gap-6"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? "text-[#FAFAFA]"
                      : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Theme Toggle + Resume Pill / Mobile Menu */}
          <div className="flex items-center justify-end gap-2">
            <ThemeToggle />

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex h-9 items-center justify-center rounded-full bg-[#FAFAFA] px-4 text-xs font-semibold text-[#09090B] transition-colors hover:bg-zinc-200 whitespace-nowrap"
            >
              View Résumé
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#27272A] bg-[#111113] text-[#FAFAFA] transition-colors hover:border-zinc-500 md:hidden"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Right-Side Slide-In Sheet */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: EASE }}
              className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-[#27272A] bg-[#09090B] p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#27272A] pb-5">
                  <span className="font-heading text-sm font-bold text-[#FAFAFA]">
                    {PROFILE.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#27272A] bg-[#111113] text-[#FAFAFA]"
                  >
                    <X size={15} />
                  </button>
                </div>

                <nav
                  aria-label="Mobile Navigation"
                  className="mt-6 flex flex-col gap-1"
                >
                  {NAV_LINKS.map((link) => {
                    const active = isActive(link.href);
                    return (
                      <Link
                        key={link.label}
                        to={link.href}
                        onClick={() => setOpen(false)}
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          active
                            ? "bg-[#111113] text-[#FAFAFA]"
                            : "text-[#A1A1AA] hover:bg-[#111113] hover:text-[#FAFAFA]"
                        }`}
                      >
                        <span>{link.label}</span>
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FAFAFA]" />
                        )}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-[#27272A] pt-5">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#FAFAFA] text-sm font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
                >
                  View Résumé
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
