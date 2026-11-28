import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, CheckCircle2, Copy } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;
const TOPICS = ["Full-Stack", "Laravel / PHP", "GIS / IoT", "Collaboration"] as const;

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [selected, setSelected] = useState<string[]>(["Full-Stack"]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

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
        : [...prev, t]
    );
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    const subject = encodeURIComponent(
      `Portfolio Enquiry — ${selected.join(", ")} (${name})`
    );
    const body = encodeURIComponent(
      [`Name: ${name}`, `Email: ${email}`, `Topic: ${selected.join(", ")}`, "", message].join("\n")
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    toast.success("Email client opened");
  }

  return (
    <div className="bg-[#09090B] text-[#FAFAFA]">
      <section className="pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="mx-auto max-w-5xl px-6 lg:px-8 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Minimal Column */}
          <div className="lg:col-span-5 space-y-6">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-[#FAFAFA]">
              Let&apos;s talk.
            </h1>
            <p className="text-sm sm:text-base text-[#A1A1AA]">
              Open for engineering roles, freelance builds, and collaborations.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-sm text-[#FAFAFA] hover:text-zinc-300"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#27272A] bg-[#111113] text-[#A1A1AA] hover:border-zinc-500 hover:text-[#FAFAFA]"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>
          </div>

          {/* Right Minimal Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-7 rounded-3xl border border-[#27272A] bg-[#111113] p-7 sm:p-9 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="py-10 text-center space-y-4"
                >
                  <CheckCircle2 size={30} className="mx-auto text-emerald-400" />
                  <h2 className="font-heading text-xl font-bold text-[#FAFAFA]">
                    Ready to send
                  </h2>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex h-10 cursor-pointer items-center rounded-full bg-[#FAFAFA] px-5 text-xs font-semibold text-[#09090B]"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-7"
                >
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => {
                      const active = selected.includes(t);
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => toggleTopic(t)}
                          className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? "border-[#FAFAFA] bg-[#FAFAFA] text-[#09090B] font-semibold"
                              : "border-[#27272A] bg-transparent text-[#A1A1AA] hover:border-zinc-500 hover:text-[#FAFAFA]"
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      aria-label="Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Name"
                      className="w-full border-b border-[#27272A] bg-transparent py-2.5 text-sm text-[#FAFAFA] placeholder:text-zinc-500 focus:border-[#FAFAFA] focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      aria-label="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      className="w-full border-b border-[#27272A] bg-transparent py-2.5 text-sm text-[#FAFAFA] placeholder:text-zinc-500 focus:border-[#FAFAFA] focus:outline-none"
                    />
                  </div>

                  <textarea
                    rows={4}
                    required
                    aria-label="Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your role or project..."
                    className="w-full resize-none border-b border-[#27272A] bg-transparent py-2.5 text-sm text-[#FAFAFA] placeholder:text-zinc-500 focus:border-[#FAFAFA] focus:outline-none"
                  />

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FAFAFA] px-7 text-sm font-semibold text-[#09090B] hover:bg-zinc-200"
                    >
                      <span>Send Message</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
