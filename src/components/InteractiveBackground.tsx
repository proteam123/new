import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
};

type ClickRipple = {
  x: number;
  y: number;
  radius: number;
  alpha: number;
};

/**
 * Full-viewport cursor-reactive background with a lerped aurora spotlight
 * and an interactive particle constellation canvas.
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
      targetX: width * 0.5,
      targetY: height * 0.35,
      x: width * 0.5,
      y: height * 0.35,
      active: false,
    };

    const ripples: ClickRipple[] = [];

    const particleCount = Math.min(72, Math.max(32, Math.floor((width * height) / 24000)));
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: 1 + Math.random() * 1.4,
      alpha: 0.22 + Math.random() * 0.38,
    }));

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

    const handlePointerDown = (e: PointerEvent) => {
      if (reducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        alpha: 0.45,
      });
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    const drawFrame = () => {
      pointer.x += (pointer.targetX - pointer.x) * 0.085;
      pointer.y += (pointer.targetY - pointer.y) * 0.085;

      spotlight.style.background = `
        radial-gradient(620px circle at ${pointer.x}px ${pointer.y}px, rgba(34, 211, 238, 0.14), transparent 58%),
        radial-gradient(340px circle at ${pointer.x}px ${pointer.y}px, rgba(59, 130, 246, 0.11), transparent 50%)
      `;

      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const influenceRadius = 155;
            if (distSq > 1 && distSq < influenceRadius * influenceRadius) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / influenceRadius) * 0.42;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }
        }
      }

      const maxLinkDist = 135;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        const distToCursor = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        const cursorBoost = pointer.active ? Math.max(0, 1 - distToCursor / 220) : 0;

        ctx.fillStyle = `rgba(56, 189, 248, ${Math.min(0.9, a.alpha + cursorBoost * 0.55)})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius + cursorBoost * 1.1, 0, Math.PI * 2);
        ctx.fill();

        if (pointer.active && distToCursor < 175) {
          ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - distToCursor / 175) * 0.28})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            const lineAlpha = (1 - dist / maxLinkDist) * (0.1 + cursorBoost * 0.16);
            ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.radius += 3.2;
        r.alpha *= 0.94;
        if (r.alpha < 0.02) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(34, 211, 238, ${r.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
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
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        ref={spotlightRef}
        className="absolute inset-0 transition-opacity duration-300"
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
