import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
} from "lucide-react";
import { toast } from "sonner";
import {
  IUP_RESEARCH,
  PROFILE,
  PROJECTS,
  TECH_MARQUEE,
  type ProjectItem,
} from "@/data/portfolio";
import { Button, ButtonAnchor } from "@/components/ui";
import { BorderlessProjectCard } from "@/components/BorderlessProjectCard";
import { TechStackSection } from "@/components/TechStackSection";
import { TypewriterText } from "@/components/TypewriterText";
import {
  ScrollChapter,
  ScrollParallaxCard,
  ScrollSectionReveal,
  ScrollVelocityRibbon,
} from "@/components/ScrollEffects";

const HERO_PHRASES = [
  "Software engineer building dependable web systems.",
  "Full-stack platforms, APIs, and geospatial tools.",
  "Practical engineering from database to production.",
] as const;

const SELECTED_SLUGS = [
  "psm-e-learning",
  "travel-visa-platform",
  "smart-campus-iot",
  "nmcim-community-website",
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function HomePage() {
  const { hash } = useLocation();
  const reduceMotion = useReducedMotion() ?? false;

  // Minimal direct contact form state
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // Scroll to section when navigating from a case study via /#section
  useEffect(() => {
    if (!hash) return;
    const id = hash.replace(/^#/, "");
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [hash, reduceMotion]);

  const selectedProjects: ProjectItem[] = SELECTED_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug),
  ).filter((p): p is ProjectItem => Boolean(p));

  const otherProjects = PROJECTS.filter(
    (p) => !SELECTED_SLUGS.includes(p.slug as (typeof SELECTED_SLUGS)[number]),
  );

  const researchPhoto = IUP_RESEARCH.photos[0];

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success("Email copied");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy email.");
    }
  }

  function clearFieldError(field: keyof FormErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = "Enter your name.";
    if (!email.trim() || !EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!message.trim()) nextErrors.message = "Add a short message.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const subject = encodeURIComponent(`Enquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    toast.success("Email client opened");
  }

  const inputBase =
    "min-h-11 w-full rounded-xl border bg-canvas px-4 py-2.5 text-sm text-fg placeholder:text-fg-muted transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <div className="text-fg">
      {/* 1. Minimal Text-Only Hero (No portrait image, no résumé duplication) */}
      <section className="flex min-h-[78vh] items-center pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="mx-auto w-full max-w-4xl px-5 text-center sm:px-6 lg:px-8">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, ease: EASE }}
            >
              <h1 className="mx-auto min-h-[2.6em] max-w-3xl min-w-0 break-words font-heading text-4xl leading-[1.08] font-bold tracking-tight text-fg sm:min-h-[2.2em] sm:text-5xl lg:text-6xl">
                <TypewriterText phrases={HERO_PHRASES} />
              </h1>

              <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-fg-secondary sm:text-lg">
                {PROFILE.name}. Selected software, GIS, and IoT work.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("work")?.scrollIntoView({
                      behavior: reduceMotion ? "auto" : "smooth",
                    });
                  }}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-fg shadow-sm transition-colors hover:bg-accent-strong"
                >
                  <span>View work</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("contact")?.scrollIntoView({
                      behavior: reduceMotion ? "auto" : "smooth",
                    });
                  }}
                  className="inline-flex h-11 items-center rounded-full border border-line bg-surface px-5 text-sm font-medium text-fg transition-colors hover:border-line-strong hover:bg-surface-hover"
                >
                  <span>Get in touch</span>
                </a>

                <ButtonAnchor
                  href={PROFILE.socials.github}
                  external
                  variant="ghost"
                  size="icon-md"
                  aria-label="GitHub"
                >
                  <Github size={18} aria-hidden="true" />
                </ButtonAnchor>
                <ButtonAnchor
                  href={PROFILE.socials.linkedin}
                  external
                  variant="ghost"
                  size="icon-md"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} aria-hidden="true" />
                </ButtonAnchor>
              </div>
            </motion.div>
          </div>
      </section>

      {/* Scroll-Velocity Tech Ribbon */}
      <ScrollVelocityRibbon items={TECH_MARQUEE} baseVelocity={-1.4} />

      {/* 2. Selected Work (4 Featured + Compact Archive Index) */}
      <ScrollChapter>
        <section id="work" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <ScrollSectionReveal className="mb-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                  <TypewriterText
                    phrases={["Selected work"]}
                    loop={false}
                    triggerOnView
                    typingSpeed={60}
                  />
                </h2>
                <p className="mt-2 text-sm text-fg-secondary sm:text-base">
                  Four featured builds. Select any project for architecture and
                  screens.
                </p>
              </div>
            </ScrollSectionReveal>

            <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
              {selectedProjects.map((project, index) => (
                <ScrollParallaxCard
                  key={project.slug}
                  yRange={index % 2 === 0 ? [28, -16] : [44, -22]}
                  scaleRange={[0.97, 1]}
                >
                  <BorderlessProjectCard project={project} index={index} />
                </ScrollParallaxCard>
              ))}
            </div>

            {/* Compact Hairline Archive Index (Remaining Public Projects) */}
            {otherProjects.length > 0 && (
              <ScrollSectionReveal className="mt-16 border-t border-line pt-10">
                <h3 className="text-sm font-medium text-fg-muted">
                  More projects
                </h3>
                <ul className="mt-4 divide-y divide-line">
                  {otherProjects.map((project) => (
                    <li key={project.slug}>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="group flex flex-col justify-between gap-1.5 rounded-xl px-2 py-4 transition-colors hover:bg-surface/60 sm:flex-row sm:items-center sm:gap-6 sm:px-3"
                      >
                        <div className="min-w-0">
                          <span className="font-heading text-base font-semibold text-fg transition-colors group-hover:text-accent">
                            {project.shortTitle}
                          </span>
                          <p className="mt-0.5 text-sm text-fg-secondary">
                            {project.shortOutcome}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-4 text-xs text-fg-muted">
                          <span>{project.category}</span>
                          <span className="tabular-nums">
                            {project.timeline}
                          </span>
                          <ArrowUpRight
                            size={15}
                            aria-hidden="true"
                            className="text-fg-secondary transition-colors group-hover:text-accent"
                          />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </ScrollSectionReveal>
            )}
          </div>
        </section>
      </ScrollChapter>

      {/* 3. Research Highlight (Card-Free IUP 2026 + Evaluation Bars) */}
      <ScrollChapter>
        <section
          id="research"
          className="scroll-mt-24 border-t border-line py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <ScrollSectionReveal className="min-w-0 lg:col-span-7">
                <p className="text-sm font-medium text-sage">
                  {IUP_RESEARCH.shortConference}, 11–12 November
                </p>
                <h2 className="mt-3 min-w-0 break-words font-heading text-2xl leading-snug font-bold tracking-tight text-fg sm:text-3xl lg:text-4xl">
                  {IUP_RESEARCH.paperTitle}
                </h2>
                <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-fg-secondary">
                  Presented at {IUP_RESEARCH.institution} with co-author{" "}
                  <span className="font-medium text-fg">
                    {IUP_RESEARCH.coAuthor}
                  </span>
                  . Evaluates a unified training platform covering enrollment,
                  payments, assessment, and QR-verifiable certificates.
                </p>

                <div className="mt-7">
                  <Link
                    to={`/projects/${IUP_RESEARCH.relatedProjectSlug}`}
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-medium text-fg transition-colors hover:border-line-strong hover:bg-surface-hover"
                  >
                    <BookOpen size={15} aria-hidden="true" />
                    <span>View platform case study</span>
                  </Link>
                </div>
              </ScrollSectionReveal>

              {/* Single Conference Photograph */}
              {researchPhoto && (
                <div className="min-w-0 lg:col-span-5">
                  <ScrollParallaxCard yRange={[24, -20]} scaleRange={[0.97, 1]}>
                    <figure>
                      <div className="photo-card aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-surface ring-1 ring-line">
                        <img
                          src={researchPhoto.src}
                          alt={researchPhoto.caption}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <figcaption className="mt-3 text-xs leading-relaxed text-fg-muted">
                        {researchPhoto.caption}
                      </figcaption>
                    </figure>
                  </ScrollParallaxCard>
                </div>
              )}
            </div>
          </div>
        </section>
      </ScrollChapter>

      {/* 4. Technology Stack */}
      <ScrollChapter>
        <TechStackSection />
      </ScrollChapter>

      {/* 5. Open, Card-Free Contact Section */}
      <ScrollChapter>
        <section
          id="contact"
          className="scroll-mt-24 border-t border-line py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
            <ScrollSectionReveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <h2 className="font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                  <TypewriterText
                    phrases={["Contact"]}
                    loop={false}
                    triggerOnView
                    typingSpeed={65}
                  />
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
                  Open to software engineering roles and collaborations.
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-fg transition-colors hover:border-line-strong hover:bg-surface-hover"
                  >
                    {copied ? (
                      <>
                        <Check size={14} className="text-sage" aria-hidden="true" />
                        <span>Email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} className="text-fg-secondary" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-4 text-xs text-fg-muted">
                  Full résumé available upon request.
                </p>
              </div>

              <div className="lg:col-span-7">
                {submitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col items-start gap-3 border-l-2 border-sage py-2 pl-5"
                  >
                    <CheckCircle2
                      size={22}
                      className="text-sage"
                      aria-hidden="true"
                    />
                    <p className="font-heading text-lg font-semibold text-fg">
                      Email client opened
                    </p>
                    <p className="text-sm text-fg-secondary">
                      Your message is ready to send from your mail app.
                    </p>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      className="mt-1"
                      onClick={() => setSubmitted(false)}
                    >
                      Send another
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="home-contact-name"
                          className="mb-1.5 block text-xs font-medium text-fg-secondary"
                        >
                          Name
                        </label>
                        <input
                          id="home-contact-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            clearFieldError("name");
                          }}
                          placeholder="Your name"
                          aria-invalid={Boolean(errors.name)}
                          className={`${inputBase} ${
                            errors.name
                              ? "border-accent"
                              : "border-line focus:border-accent"
                          }`}
                        />
                        {errors.name && (
                          <p
                            role="alert"
                            className="mt-1 flex items-center gap-1 text-xs text-accent"
                          >
                            <AlertCircle size={12} aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="home-contact-email"
                          className="mb-1.5 block text-xs font-medium text-fg-secondary"
                        >
                          Email
                        </label>
                        <input
                          id="home-contact-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            clearFieldError("email");
                          }}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          className={`${inputBase} ${
                            errors.email
                              ? "border-accent"
                              : "border-line focus:border-accent"
                          }`}
                        />
                        {errors.email && (
                          <p
                            role="alert"
                            className="mt-1 flex items-center gap-1 text-xs text-accent"
                          >
                            <AlertCircle size={12} aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="home-contact-message"
                        className="mb-1.5 block text-xs font-medium text-fg-secondary"
                      >
                        Message
                      </label>
                      <textarea
                        id="home-contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          clearFieldError("message");
                        }}
                        placeholder="Role, scope, or timeline..."
                        aria-invalid={Boolean(errors.message)}
                        className={`${inputBase} resize-y ${
                          errors.message
                            ? "border-accent"
                            : "border-line focus:border-accent"
                        }`}
                      />
                      {errors.message && (
                        <p
                          role="alert"
                          className="mt-1 flex items-center gap-1 text-xs text-accent"
                        >
                          <AlertCircle size={12} aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-1">
                      <span className="text-xs text-fg-muted">
                        Opens your email app with this message ready to send.
                      </span>
                      <Button type="submit" variant="primary" size="md">
                        <span>Send message</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </ScrollSectionReveal>
          </div>
        </section>
      </ScrollChapter>
    </div>
  );
}
