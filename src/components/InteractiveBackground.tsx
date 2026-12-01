import { useEffect, useRef } from "react";

/**
 * Architectural cursor-reactive surface:
 * - Smoothly lerped ambient spotlight that follows the pointer
 * - Subtle precision dot-matrix canvas that illuminates near the cursor
 */
export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    const spotlight = spotlightRef.current;
    if (!canvas || !spotlight) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;

    const pointer = {
      targetX: width * 0.65,
      targetY: height * 0.25,
      x: width * 0.65,
      y: height * 0.25,
      active: false,
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    const spacing = 32;
    const influenceRadius = 210;

    const drawFrame = () => {
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      const isDark = document.documentElement.classList.contains("dark");
      const glowColor = isDark ? "rgba(56, 189, 248, 0.075)" : "rgba(2, 132, 199, 0.055)";
      const secondaryGlow = isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(15, 23, 42, 0.025)";

      spotlight.style.background = `
        radial-gradient(640px circle at ${pointer.x}px ${pointer.y}px, ${glowColor}, transparent 60%),
        radial-gradient(280px circle at ${pointer.x}px ${pointer.y}px, ${secondaryGlow}, transparent 55%)
      `;

      ctx.clearRect(0, 0, width, height);

      const baseDotAlpha = isDark ? 0.08 : 0.075;
      const dotBaseRgb = isDark ? "255, 255, 255" : "9, 9, 11";
      const accentRgb = isDark ? "56, 189, 248" : "2, 132, 199";

      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          const dist = Math.hypot(x - pointer.x, y - pointer.y);
          const proximity = pointer.active ? Math.max(0, 1 - dist / influenceRadius) : 0;

          if (proximity > 0.02) {
            ctx.fillStyle = `rgba(${accentRgb}, ${baseDotAlpha + proximity * 0.36})`;
            ctx.beginPath();
            ctx.arc(x, y, 1 + proximity * 0.85, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(${dotBaseRgb}, ${baseDotAlpha})`;
            ctx.fillRect(x - 0.6, y - 0.6, 1.2, 1.2);
          }
        }
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div ref={spotlightRef} className="absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
