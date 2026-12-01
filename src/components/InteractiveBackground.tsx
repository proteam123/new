import { useEffect, useRef } from "react";

type GraphNode = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
};

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], input, textarea, select, [data-cursor='interactive']";

/**
 * Architectural cursor-reactive graph network + custom precision reticle cursor.
 * - Renders a drifting graph of nodes & edges that illuminates and connects around the cursor.
 * - Replaces the native cursor on fine-pointer desktop devices with a dot + lerped ring reticle.
 */
export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const canvas = canvasRef.current;
    const spotlight = spotlightRef.current;
    const cursorDot = cursorDotRef.current;
    const cursorRing = cursorRingRef.current;
    if (!canvas || !spotlight) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (finePointer && !reducedMotion) {
      document.documentElement.classList.add("custom-cursor-active");
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;

    const pointer = {
      targetX: width * 0.5,
      targetY: height * 0.35,
      x: width * 0.5,
      y: height * 0.35,
      ringX: width * 0.5,
      ringY: height * 0.35,
      active: false,
      hoveringInteractive: false,
      pressed: false,
    };

    const nodeCount = Math.min(76, Math.max(36, Math.floor((width * height) / 21000)));
    const nodes: GraphNode[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      radius: 1.1 + Math.random() * 1.2,
      alpha: 0.2 + Math.random() * 0.32,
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

      const targetEl = e.target instanceof Element ? e.target.closest(INTERACTIVE_SELECTOR) : null;
      pointer.hoveringInteractive = Boolean(targetEl);
    };

    const handlePointerDown = () => {
      pointer.pressed = true;
    };

    const handlePointerUp = () => {
      pointer.pressed = false;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.hoveringInteractive = false;
      pointer.pressed = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    const nodeLinkDist = 145;
    const cursorLinkDist = 185;

    const drawFrame = () => {
      pointer.x += (pointer.targetX - pointer.x) * 0.09;
      pointer.y += (pointer.targetY - pointer.y) * 0.09;
      pointer.ringX += (pointer.targetX - pointer.ringX) * 0.18;
      pointer.ringY += (pointer.targetY - pointer.ringY) * 0.18;

      const isDark = document.documentElement.classList.contains("dark");
      const glowColor = isDark ? "rgba(56, 189, 248, 0.08)" : "rgba(2, 132, 199, 0.055)";
      const accentRgb = isDark ? "56, 189, 248" : "2, 132, 199";
      const neutralRgb = isDark ? "244, 244, 245" : "24, 24, 27";

      spotlight.style.background = `radial-gradient(560px circle at ${pointer.x}px ${pointer.y}px, ${glowColor}, transparent 60%)`;

      if (finePointer && !reducedMotion && cursorDot && cursorRing) {
        const visibleOpacity = pointer.active ? "1" : "0";
        cursorDot.style.opacity = visibleOpacity;
        cursorRing.style.opacity = visibleOpacity;

        cursorDot.style.transform = `translate3d(${pointer.targetX}px, ${pointer.targetY}px, 0) translate(-50%, -50%) scale(${pointer.pressed ? 0.75 : 1})`;

        const ringScale = pointer.pressed ? 0.8 : pointer.hoveringInteractive ? 1.45 : 1;
        cursorRing.style.transform = `translate3d(${pointer.ringX}px, ${pointer.ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
        cursorRing.style.borderColor = pointer.hoveringInteractive
          ? `rgba(${accentRgb}, 0.85)`
          : `rgba(${neutralRgb}, 0.42)`;
      }

      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        for (const node of nodes) {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }
      }

      // Draw graph relations (edges between nodes & cursor-to-node links)
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        const distToCursor = Math.hypot(a.x - pointer.targetX, a.y - pointer.targetY);
        const cursorProximity = pointer.active ? Math.max(0, 1 - distToCursor / cursorLinkDist) : 0;

        // Cursor-to-node graph edges
        if (pointer.active && distToCursor < cursorLinkDist) {
          ctx.strokeStyle = `rgba(${accentRgb}, ${cursorProximity * 0.34})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(pointer.targetX, pointer.targetY);
          ctx.lineTo(a.x, a.y);
          ctx.stroke();
        }

        // Node-to-node graph edges (stronger near cursor)
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < nodeLinkDist) {
            const distBCursor = Math.hypot(b.x - pointer.targetX, b.y - pointer.targetY);
            const pairBoost = pointer.active
              ? Math.max(0, 1 - Math.min(distToCursor, distBCursor) / (cursorLinkDist * 1.15))
              : 0;
            const edgeAlpha = (1 - dist / nodeLinkDist) * (0.07 + pairBoost * 0.28);

            ctx.strokeStyle =
              pairBoost > 0.15
                ? `rgba(${accentRgb}, ${edgeAlpha})`
                : `rgba(${neutralRgb}, ${edgeAlpha})`;
            ctx.lineWidth = pairBoost > 0.15 ? 0.85 : 0.65;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Draw node
        ctx.fillStyle =
          cursorProximity > 0.08
            ? `rgba(${accentRgb}, ${Math.min(0.95, a.alpha + cursorProximity * 0.6)})`
            : `rgba(${neutralRgb}, ${a.alpha * 0.65})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius + cursorProximity * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div ref={spotlightRef} className="absolute inset-0" />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>

      {/* Custom precision reticle cursor (desktop fine pointers only) */}
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-7 w-7 rounded-full border border-foreground/40 opacity-0 transition-[border-color,opacity] duration-150 md:block"
      />
      <div
        ref={cursorDotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-1.5 w-1.5 rounded-full bg-accent opacity-0 transition-opacity duration-150 md:block"
      />
    </>
  );
}
