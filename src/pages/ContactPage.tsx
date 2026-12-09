import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import { Button, SpotlightCard } from "@/components/ui";
import { PROFILE } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;
const TOPICS = [
  "Full-Stack",
  "Laravel / PHP",
  "GIS / IoT",
  "Collaboration",
] as const;

const SOCIAL_LINKS = [
  { label: "GitHub", href: PROFILE.socials.github },
  { label: "LinkedIn", href: PROFILE.socials.linkedin },
  { label: "X", href: PROFILE.socials.x },
  { label: "Instagram", href: PROFILE.socials.instagram },
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactPage() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [selected, setSelected] = useState<string[]>(["Full-Stack"]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success("Email copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy email.");
    }
  }

  function toggleTopic(t: string) {
    setSelected((prev) =>
      prev.includes(t)
        ? prev.length > 1
          ? prev.filter((x) => x !== t)
          : prev
        : [...prev, t],
    );
  }

  function clearFieldError(field: keyof FormErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim()) {
      nextErrors.message = "Please add a short message about your enquiry.";
    }
    return nextErrors;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error("Please check the highlighted fields.");
      if (nextErrors.name) {
        nameRef.current?.focus();
      } else if (nextErrors.email) {
        emailRef.current?.focus();
      } else if (nextErrors.message) {
        messageRef.current?.focus();
      }
      return;
    }

    setErrors({});
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const subject = encodeURIComponent(
      `Portfolio Enquiry: ${selected.join(", ")} (${trimmedName})`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${trimmedName}`,
        `Email: ${trimmedEmail}`,
        `Topic: ${selected.join(", ")}`,
        "",
        trimmedMessage,
      ].join("\n"),
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    toast.success("Email client opened");
  }

  const inputBaseClass =
    "w-full rounded-xl border bg-canvas px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted transition-colors focus:outline-none focus-visible:outline-none focus:ring-2";

  return (
    <div className="text-fg">
      <section className="pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-10 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Column: Direct Channels */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="space-y-4">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                <span aria-hidden="true" className="h-px w-4 bg-accent" />
                Contact
              </p>
              <h1 className="font-heading text-4xl font-bold leading-[1.06] tracking-tight text-fg sm:text-5xl">
                Let&apos;s talk.
              </h1>
              <p className="text-sm leading-relaxed text-fg-secondary sm:text-base">
                Open for engineering roles, freelance builds, and
                collaborations.
              </p>
            </div>

            <SpotlightCard className="p-5">
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-fg-muted">
                    Direct Email
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2.5">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex min-w-0 items-center gap-2 font-mono text-sm text-fg transition-colors hover:text-accent focus-visible:rounded-md"
                    >
                      <Mail
                        size={15}
                        aria-hidden="true"
                        className="shrink-0 text-accent"
                      />
                      <span className="break-all">{PROFILE.email}</span>
                    </a>
                    <Button
                      type="button"
                      variant="secondary"
                      size="icon-sm"
                      onClick={copyEmail}
                      aria-label={copied ? "Email copied" : "Copy email"}
                      title={copied ? "Email copied" : "Copy email"}
                      className="focus-visible:ring-2 focus-visible:ring-accent/40"
                    >
                      {copied ? (
                        <Check size={14} className="text-emerald" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="border-t border-line pt-4">
                  <p className="flex items-center gap-2 text-xs text-fg-secondary">
                    <MapPin
                      size={14}
                      aria-hidden="true"
                      className="shrink-0 text-fg-muted"
                    />
                    <span>{PROFILE.location}</span>
                  </p>
                </div>

                <div className="border-t border-line pt-4">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-fg-muted">
                    Elsewhere
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SOCIAL_LINKS.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-3 py-1 text-xs font-medium text-fg-secondary transition-colors hover:border-line-strong hover:bg-surface-hover hover:text-fg focus-visible:ring-2 focus-visible:ring-accent/40"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column: Enquiry Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: EASE }
            }
            className="min-w-0 lg:col-span-7"
          >
            <SpotlightCard className="rounded-3xl p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="done"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion ? undefined : { opacity: 0, y: -8 }
                    }
                    transition={
                      prefersReducedMotion ? { duration: 0 } : { duration: 0.25 }
                    }
                    className="space-y-4 py-10 text-center"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-soft text-emerald">
                      <CheckCircle2 size={26} aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <h2 className="font-heading text-xl font-bold text-fg">
                        Ready to send
                      </h2>
                      <p className="mx-auto max-w-sm text-sm text-fg-secondary">
                        Your email client has been opened with your message
                        pre-filled for{" "}
                        <span className="font-mono text-fg">
                          {PROFILE.email}
                        </span>
                        .
                      </p>
                    </div>
                    <div className="pt-2">
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={() => setSubmitted(false)}
                      >
                        Send another
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <fieldset className="space-y-2.5 border-0 p-0">
                      <legend className="text-xs font-medium text-fg-secondary">
                        Topic
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {TOPICS.map((t) => {
                          const active = selected.includes(t);
                          return (
                            <button
                              key={t}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleTopic(t)}
                              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-accent/40 ${
                                active
                                  ? "border-accent/30 bg-accent-soft font-semibold text-accent"
                                  : "border-line bg-canvas text-fg-secondary hover:border-line-strong hover:text-fg"
                              }`}
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-medium text-fg-secondary"
                        >
                          Name <span className="text-accent">*</span>
                        </label>
                        <input
                          ref={nameRef}
                          id="contact-name"
                          name="name"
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
                          aria-describedby={
                            errors.name ? "contact-name-error" : undefined
                          }
                          className={`${inputBaseClass} ${
                            errors.name
                              ? "border-warm focus:border-warm focus:ring-warm/25"
                              : "border-line focus:border-accent focus:ring-accent/25"
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-warm"
                          >
                            <AlertCircle size={13} aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-medium text-fg-secondary"
                        >
                          Email <span className="text-accent">*</span>
                        </label>
                        <input
                          ref={emailRef}
                          id="contact-email"
                          name="email"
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
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
                          className={`${inputBaseClass} ${
                            errors.email
                              ? "border-warm focus:border-warm focus:ring-warm/25"
                              : "border-line focus:border-accent focus:ring-accent/25"
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-warm"
                          >
                            <AlertCircle size={13} aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-medium text-fg-secondary"
                      >
                        Message <span className="text-accent">*</span>
                      </label>
                      <textarea
                        ref={messageRef}
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        autoComplete="off"
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          clearFieldError("message");
                        }}
                        placeholder="Tell me about your role or project..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        className={`${inputBaseClass} resize-y ${
                          errors.message
                            ? "border-warm focus:border-warm focus:ring-warm/25"
                            : "border-line focus:border-accent focus:ring-accent/25"
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-warm"
                        >
                          <AlertCircle size={13} aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-fg-muted">
                        Opens your default email client with the details
                        pre-filled.
                      </p>
                      <Button
                        type="submit"
                        variant="primary"
                        size="md"
                        className="w-full sm:w-auto"
                      >
                        <span>Send Message</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
