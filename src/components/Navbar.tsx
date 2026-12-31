import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Work", id: "work", href: "/#work" },
  { label: "Research", id: "research", href: "/#research" },
  { label: "Stack", id: "stack", href: "/#stack" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const { pathname } = useLocation();
  const navigate = useNavigate();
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

  // Track active section while on the single-page home route
  useEffect(() => {
    if (pathname !== "/") {
      setActiveId(pathname.startsWith("/projects/") ? "work" : "");
      return;
    }

    const ids = [...NAV_LINKS.map((l) => l.id), "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));

    const onScrollTop = () => {
      if (window.scrollY < 180) setActiveId("");
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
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

  const handleNavClick = (id: string) => {
    setOpen(false);
    if (pathname === "/") {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        setActiveId(id);
        window.history.replaceState(null, "", `/#${id}`);
      }
      return;
    }
    navigate(`/#${id}`);
  };

  const handleBrandClick = () => {
    setOpen(false);
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      setActiveId("");
      window.history.replaceState(null, "", "/");
    }
  };

  return (
    <>
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-accent"
        />
      )}

      {/* Centered Dynamic Island Navigation */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4 sm:px-4">
        <div
          style={{
            backgroundColor: "var(--island-bg)",
            borderColor: "var(--island-border)",
          }}
          className="pointer-events-auto flex h-13 w-full max-w-[420px] items-center justify-between gap-2 rounded-full border px-3 shadow-xl backdrop-blur-xl md:w-auto md:max-w-none md:gap-1.5 md:px-2.5"
        >
          <Link
            to="/"
            onClick={handleBrandClick}
            className="inline-flex h-10 min-w-0 items-center px-2 font-heading text-sm font-semibold tracking-tight text-fg transition-colors hover:text-accent md:px-3"
          >
            {PROFILE.shortName}
          </Link>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-line md:inline-block"
          />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const active = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  aria-current={active ? "location" : undefined}
                  className={`relative isolate inline-flex h-9 items-center rounded-full px-3.5 text-sm whitespace-nowrap transition-colors ${
                    active
                      ? "font-semibold text-fg"
                      : "text-fg-secondary hover:text-fg"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "island-active-pill"}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-surface-hover ring-1 ring-line-strong"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-line md:inline-block"
          />

          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("contact");
            }}
            aria-current={activeId === "contact" ? "location" : undefined}
            className="hidden h-9 items-center rounded-full bg-accent px-4 text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-strong md:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-fg-secondary transition-colors hover:bg-surface-hover hover:text-fg md:hidden"
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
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
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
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
              className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between overflow-y-auto border-l border-line bg-canvas p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Link
                    to="/"
                    onClick={handleBrandClick}
                    className="font-heading text-[15px] font-semibold text-fg"
                  >
                    {PROFILE.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-fg-secondary hover:bg-surface hover:text-fg"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile" className="mt-8 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => {
                    const active = activeId === link.id;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.id);
                        }}
                        aria-current={active ? "location" : undefined}
                        className={`rounded-xl px-3 py-3 text-lg transition-colors ${
                          active
                            ? "bg-surface font-semibold text-accent"
                            : "text-fg-secondary hover:bg-surface/60 hover:text-fg"
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("contact");
                }}
                aria-current={activeId === "contact" ? "location" : undefined}
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-strong"
              >
                Contact
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
