import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeProvider";
import { PROFILE } from "@/data/portfolio";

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
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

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
      <header className="fixed inset-x-0 top-0 z-50 h-16 bg-[var(--header-bg)] backdrop-blur-md">
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-accent"
          />
        )}
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-6 lg:px-8">
          <Link
            to="/"
            aria-label={`${PROFILE.name} home`}
            className="font-heading text-[15px] font-semibold tracking-tight text-fg transition-opacity hover:opacity-80"
          >
            {PROFILE.name}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm transition-colors ${
                    active
                      ? "font-semibold text-accent"
                      : "text-fg-secondary hover:text-fg"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-sm font-medium text-accent transition-opacity hover:opacity-80 lg:inline-block"
            >
              Résumé
            </a>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-fg-secondary transition-colors hover:bg-surface hover:text-fg md:hidden"
            >
              <Menu size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[60] md:hidden">
            <motion.div
              aria-hidden="true"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            />
            <motion.div
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
              initial={reduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduceMotion ? undefined : { x: "100%" }}
              transition={{ duration: reduceMotion ? 0 : 0.24 }}
              className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between bg-canvas p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Link
                    to="/"
                    onClick={() => setOpen(false)}
                    className="font-heading text-[15px] font-semibold text-fg"
                  >
                    {PROFILE.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-fg-secondary hover:bg-surface hover:text-fg"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile" className="mt-8 flex flex-col gap-1">
                  {[{ label: "Home", href: "/" }, ...NAV_LINKS].map((link) => {
                    const active =
                      link.href === "/"
                        ? pathname === "/"
                        : isActive(link.href);
                    return (
                      <Link
                        key={link.href}
                        to={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`rounded-xl px-3 py-2.5 text-lg transition-colors ${
                          active
                            ? "font-semibold text-fg"
                            : "text-fg-secondary hover:text-fg"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-accent text-sm font-medium text-accent-fg transition-colors hover:bg-accent-strong"
              >
                View Résumé
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
