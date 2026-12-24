import { useCallback, useEffect, useRef, useState } from "react";

type EchoPreloaderProps = {
  onComplete: () => void;
};

export default function EchoPreloader({ onComplete }: EchoPreloaderProps) {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  const lettersRef = useRef<HTMLSpanElement>(null);
  const staticDotRef = useRef<HTMLSpanElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const flyingDotRef = useRef<SVGCircleElement>(null);
  const dismissedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    document.body.style.overflow = "";
    setHidden(true);
    onComplete();
    window.setTimeout(() => setRemoved(true), 560);
  }, [onComplete]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      dismiss();
      return;
    }

    const letters = lettersRef.current;
    const staticDot = staticDotRef.current;
    const svg = svgRef.current;
    const pathEl = pathRef.current;
    const flyingDot = flyingDotRef.current;

    if (!letters || !staticDot || !svg || !pathEl || !flyingDot) {
      dismiss();
      return;
    }

    document.body.style.overflow = "hidden";

    const rafReveal = window.requestAnimationFrame(() => {
      letters.style.opacity = "1";
    });

    let rafAnim = 0;
    let orbitTimer = 0;
    let finishTimer = 0;

    const dotTimer = window.setTimeout(() => {
      if (dismissedRef.current) return;
      staticDot.style.transition =
        "transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.35s ease";
      staticDot.style.opacity = "1";
      staticDot.style.transform = "scale(1)";

      orbitTimer = window.setTimeout(() => {
        if (dismissedRef.current) return;

        const lRect = letters.getBoundingClientRect();
        const dRect = staticDot.getBoundingClientRect();
        const sRect = svg.getBoundingClientRect();

        const startX = dRect.left + dRect.width / 2 - sRect.left;
        const startY = dRect.top + dRect.height / 2 - sRect.top;
        const centerX = (lRect.left + lRect.right) / 2 - sRect.left;
        const centerY = (lRect.top + lRect.bottom) / 2 - sRect.top;
        const halfWidth = lRect.width / 2;

        const rDot = Math.hypot(startX - centerX, startY - centerY);
        const theta0 = Math.atan2(startY - centerY, startX - centerX);
        const rOrbit = Math.max(halfWidth + 44, rDot + 16);
        const waveAmp = Math.max(10, Math.min(16, rOrbit * 0.08));

        const nWaves = 10;
        const numSamples = 84;
        const pts: Array<{ x: number; y: number }> = [];

        for (let i = 0; i <= numSamples; i += 1) {
          const t = i / numSamples;
          const theta = theta0 - 2 * Math.PI * t;
          const blend = Math.sin(Math.PI * t);
          const baseR = rDot + (rOrbit - rDot) * blend;
          const wave = waveAmp * Math.sin(2 * Math.PI * nWaves * t) * blend;
          const r = baseR + wave;
          pts.push({
            x: centerX + r * Math.cos(theta),
            y: centerY + r * Math.sin(theta),
          });
        }

        let d = `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)} `;
        for (let i = 0; i < pts.length - 1; i += 1) {
          const p0 = i > 0 ? pts[i - 1] : pts[i];
          const p1 = pts[i];
          const p2 = pts[i + 1];
          const p3 = i + 2 < pts.length ? pts[i + 2] : pts[i + 1];
          const cp1x = p1.x + (p2.x - p0.x) / 6;
          const cp1y = p1.y + (p2.y - p0.y) / 6;
          const cp2x = p2.x - (p3.x - p1.x) / 6;
          const cp2y = p2.y - (p3.y - p1.y) / 6;
          d += `C ${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)} `;
        }

        pathEl.setAttribute("d", d);
        const totalLength = pathEl.getTotalLength();
        pathEl.style.strokeDasharray = String(totalLength);
        pathEl.style.strokeDashoffset = String(totalLength);
        pathEl.style.opacity = "1";

        staticDot.style.opacity = "0";
        flyingDot.setAttribute("cx", String(startX));
        flyingDot.setAttribute("cy", String(startY));
        flyingDot.style.opacity = "1";

        const duration = 1250;
        let startTime: number | null = null;

        const easeInOutCubic = (t: number) =>
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        const step = (timestamp: number) => {
          if (dismissedRef.current) return;
          if (startTime === null) startTime = timestamp;
          const elapsed = timestamp - startTime;
          const raw = Math.min(elapsed / duration, 1);
          const progress = easeInOutCubic(raw);

          const point = pathEl.getPointAtLength(progress * totalLength);
          flyingDot.setAttribute("cx", String(point.x));
          flyingDot.setAttribute("cy", String(point.y));
          pathEl.style.strokeDashoffset = String(totalLength * (1 - progress));

          if (raw < 1) {
            rafAnim = window.requestAnimationFrame(step);
          } else {
            staticDot.style.transition = "opacity 0.2s ease, transform 0.2s ease";
            staticDot.style.opacity = "1";
            flyingDot.style.opacity = "0";
            pathEl.style.transition = "opacity 0.3s ease";
            pathEl.style.opacity = "0";
            finishTimer = window.setTimeout(dismiss, 320);
          }
        };

        rafAnim = window.requestAnimationFrame(step);
      }, 360);
    }, 420);

    const safetyTimer = window.setTimeout(dismiss, 3000);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.cancelAnimationFrame(rafReveal);
      window.cancelAnimationFrame(rafAnim);
      window.clearTimeout(dotTimer);
      window.clearTimeout(orbitTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dismiss]);

  if (removed) return null;

  return (
    <div
      id="echo-preloader"
      onClick={dismiss}
      role="status"
      aria-label="Loading Mishal Muhammed TM Portfolio"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#080B14] select-none cursor-pointer ${
        hidden ? "loader-hidden" : ""
      }`}
    >
      <div className="relative flex items-center justify-center">
        <div className="relative flex items-baseline font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
          <span
            ref={lettersRef}
            className="opacity-0 transition-opacity duration-500"
          >
            MISHAL
          </span>
          <span
            ref={staticDotRef}
            className="ml-1.5 inline-block h-2.5 w-2.5 rounded-full bg-[#38BDF8] opacity-0 scale-50"
          />
        </div>

        <svg
          ref={svgRef}
          className="pointer-events-none fixed inset-0 h-screen w-screen"
          aria-hidden="true"
        >
          <defs>
            <filter id="echo-dot-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            ref={pathRef}
            fill="none"
            stroke="rgba(96,165,250,0.85)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0 }}
          />
          <circle
            ref={flyingDotRef}
            r="6"
            fill="#60A5FA"
            filter="url(#echo-dot-glow)"
            style={{ opacity: 0 }}
          />
        </svg>
      </div>
    </div>
  );
}
