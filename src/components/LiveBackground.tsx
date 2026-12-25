import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Interactive Dot-Grid & Soft Cursor Spotlight Background
 * Inspired by the most-starred 2026 UI repositories:
 *  - DavidHDev/react-bits (Dot Grid)
 *  - magicuidesign/magicui (Dot Pattern with radial mask)
 *  - ibelick/background-snippets (Crisp architectural studio base)
 *
 * Uses a single lightweight HTML5 Canvas on GPU-friendly 2D context:
 * clean monochrome dots that subtly brighten near the cursor, with zero
 * rainbow blobs or cluttered noise. Respects prefers-reduced-motion.
 */
export function LiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const spacing = 28;
    const baseRadius = 1.1;
    const hoverRadius = 150;
    const pointer = { x: -9999, y: -9999 };
    let rafId = 0;
    let width = 0;
    let height = 0;

    function getThemeColors() {
      const isLight =
        document.documentElement.getAttribute("data-theme") === "light";
      return isLight
        ? {
            baseDot: "rgba(15, 23, 42, 0.14)",
            activeDot: "rgba(234, 88, 12, 0.72)",
          }
        : {
            baseDot: "rgba(244, 244, 246, 0.13)",
            activeDot: "rgba(249, 115, 22, 0.8)",
          };
    }

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const { baseDot, activeDot } = getThemeColors();
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let r = 0; r < rows; r++) {
        const y = r * spacing;
        for (let c = 0; c < cols; c++) {
          const x = c * spacing;
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (!reduceMotion && dist < hoverRadius) {
            const strength = 1 - dist / hoverRadius;
            ctx.beginPath();
            ctx.arc(x, y, baseRadius + strength * 1.4, 0, Math.PI * 2);
            ctx.fillStyle = activeDot;
            ctx.globalAlpha = 0.25 + strength * 0.75;
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(x, y, baseRadius, 0, Math.PI * 2);
            ctx.fillStyle = baseDot;
            ctx.globalAlpha = 1;
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    function onMove(e: PointerEvent) {
      if (reduceMotion) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    }

    function onLeave() {
      pointer.x = -9999;
      pointer.y = -9999;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    }

    const observer = new MutationObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-canvas"
    >
      {/* Subtle top studio spotlight (Linear / Vercel / ibelick style) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, var(--top-glow), transparent 72%)",
        }}
      />

      {/* Interactive cursor-reactive dot matrix canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Soft edge fade so dots breathe cleanly at screen borders */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, transparent 38%, var(--bg-canvas) 100%)",
        }}
      />
    </div>
  );
}
