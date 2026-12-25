import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Accessible typewriter effect supporting both looping hero phrases and
 * one-shot scroll-triggered section headings.
 */
export function TypewriterText({
  phrases,
  typingSpeed = 52,
  deletingSpeed = 30,
  pauseMs = 2200,
  loop = true,
  triggerOnView = false,
  className = "",
}: {
  phrases: readonly string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  loop?: boolean;
  triggerOnView?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion() ?? false;
  const shouldStart = !triggerOnView || inView;

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState(
    reduceMotion ? (phrases[0] ?? "") : triggerOnView ? "" : (phrases[0] ?? ""),
  );
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setDisplayed(phrases[0] ?? "");
      return;
    }
    if (!shouldStart) return;

    const current = phrases[phraseIndex] ?? "";

    // One-shot typing mode for section headlines
    if (!loop) {
      if (displayed.length >= current.length) return;
      const t = setTimeout(
        () => setDisplayed(current.slice(0, displayed.length + 1)),
        typingSpeed,
      );
      return () => clearTimeout(t);
    }

    // Looping mode for hero
    if (phrases.length <= 1) {
      if (displayed.length >= current.length) return;
      const t = setTimeout(
        () => setDisplayed(current.slice(0, displayed.length + 1)),
        typingSpeed,
      );
      return () => clearTimeout(t);
    }

    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting && displayed === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && displayed === "") {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      const nextLength = displayed.length + (isDeleting ? -1 : 1);
      timeout = setTimeout(
        () => setDisplayed(current.slice(0, nextLength)),
        isDeleting ? deletingSpeed : typingSpeed,
      );
    }

    return () => clearTimeout(timeout);
  }, [
    displayed,
    isDeleting,
    phraseIndex,
    phrases,
    typingSpeed,
    deletingSpeed,
    pauseMs,
    loop,
    shouldStart,
    reduceMotion,
  ]);

  const currentPhrase = phrases[phraseIndex] ?? phrases[0] ?? "";
  const showCaret = !reduceMotion && (loop || displayed.length < currentPhrase.length);

  return (
    <span ref={ref} className={`inline-block min-w-0 ${className}`.trim()}>
      <span className="sr-only">{currentPhrase}</span>
      <span aria-hidden="true">
        {reduceMotion ? phrases[0] : displayed}
        {showCaret && (
          <span className="typewriter-caret ml-0.5 inline-block h-[0.88em] w-[3px] translate-y-[0.06em] rounded-xs bg-accent align-baseline" />
        )}
      </span>
    </span>
  );
}
