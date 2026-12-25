import { useRef, type ReactNode } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Cinematic bidirectional scroll chapter (olivierlarose/perspective-section-transition style).
 * Smoothly appears from nowhere as it enters the viewport, stays crisp while focused,
 * and gracefully recedes/fades out as the user scrolls past to the next section.
 */
export function ScrollChapter({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const opacity = useTransform(smooth, [0, 0.22, 0.78, 1], [0.04, 1, 1, 0.04]);
  const scale = useTransform(smooth, [0, 0.24, 0.76, 1], [0.92, 1, 1, 0.92]);
  const y = useTransform(smooth, [0, 0.24, 0.76, 1], [64, 0, 0, -54]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { opacity, scale, y, transformOrigin: "center center" }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Continuous scroll-linked depth wrapper (Linear / Vercel / Olivier Larose pattern).
 * Directly binds y-offset, scale, and opacity to scrollYProgress so sections
 * physically glide into focus as you scroll.
 */
export function ScrollParallaxCard({
  children,
  className = "",
  yRange = [42, -32],
  scaleRange = [0.96, 1],
}: {
  children: ReactNode;
  className?: string;
  yRange?: [number, number];
  scaleRange?: [number, number];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });
  const y = useTransform(smoothProgress, [0, 1], yRange);
  const scale = useTransform(smoothProgress, [0, 0.45, 1], [scaleRange[0], scaleRange[1], 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduceMotion ? undefined : { y, scale }}>
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Section entrance driven directly by scroll position — smoothly lifts and
 * fades in as the section enters the viewport, then stays crisp and still.
 */
export function ScrollSectionReveal({
  children,
  className = "",
  delay = 0,
  y = 32,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : delay,
        ease: EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Continuous scroll-velocity marquee (DavidHDev/react-bits ScrollVelocity pattern).
 * Gently scrolls horizontally and speeds up / reverses direction based on the
 * user's real scroll velocity.
 */
export function ScrollVelocityRibbon({
  items,
  baseVelocity = -1.6,
}: {
  items: readonly string[];
  baseVelocity?: number;
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });
  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000) * 6;
    const vf = velocityFactor.get();
    if (vf < -0.1) directionFactor.current = -1;
    else if (vf > 0.1) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * Math.abs(vf);

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-line bg-canvas-alt/60 py-4 select-none"
    >
      <motion.div
        style={{ x: reduceMotion ? 0 : x }}
        className="flex w-max items-center gap-10 whitespace-nowrap"
      >
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="font-heading text-sm font-semibold tracking-wide text-fg-muted sm:text-base"
          >
            {label}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
