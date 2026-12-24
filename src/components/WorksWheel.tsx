import { useEffect, useRef, useState } from "react";
import type { PortfolioProject } from "@/data/portfolioData";
import { getProjectVisualSrc } from "@/lib/projectVisuals";

type WorksWheelProps = {
  items: PortfolioProject[];
  label?: string;
  onSelect: (project: PortfolioProject) => void;
};

const CARD_H = 0.38;
const CARD_MAX_W = 0.36;
const CARD_RATIO = 1.48;
const STEP = 36;
const DRUM = 2.28;
const LENS = 2.7;
const RING_R = 1.14;
const BOW = 1.82;
const TITLE_RATIO = 0.105;
const INDEX_RATIO = 0.036;
const CULL = 1.8;

const WHEEL_UNITS = 900;
const DRAG_UNITS = 420;
const SETTLE = 140;
const EASE = 0.12;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rad = (deg: number) => (deg * Math.PI) / 180;
const bowAt = (drumDeg: number, bow: number) => -bow * (1 - Math.cos(rad(drumDeg)));

function placeCard(
  ringDeg: number,
  drumDeg: number,
  ringR: number,
  drumR: number,
  bow: number,
  m: number,
) {
  return (
    `translateX(${m * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
    ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
  );
}

export default function WorksWheel({
  items,
  label = "WORKS '26",
  onSelect,
}: WorksWheelProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const indexRailRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  const [activeIndex, setActiveIndex] = useState(0);
  const [indexFontSize, setIndexFontSize] = useState(14);
  const targetRef = useRef(1);
  const activeRef = useRef(0);
  const wasDraggingRef = useRef(false);

  const count = items.length;
  const last = Math.max(0, count - 1);

  const goTo = (nextTarget: number) => {
    targetRef.current = clamp(nextTarget, 0, last + 1);
  };

  useEffect(() => {
    const stageEl = stageRef.current;
    const wheelEl = wheelRef.current;
    const labelEl = labelRef.current;
    const titleEl = titleRef.current;
    if (!stageEl || !wheelEl || !labelEl || !titleEl || count === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let turn = 1;
    targetRef.current = 1;
    let dragBase = 0;
    let dragOrigin = 0;
    let dragMoved = false;
    let dragging = false;
    let settlingTimer = 0;

    let currentMetrics = {
      cardW: 320,
      cardH: 220,
      ringR: 250,
      ringScale: 0.4,
      drumR: 500,
      bow: 400,
      lensPx: 600,
    };

    const measure = () => {
      const h = stageEl.offsetHeight || 560;
      const w = stageEl.offsetWidth || 1000;
      const isNarrow = w < 640;
      const cardW = isNarrow
        ? clamp(w * 0.78, 210, 300)
        : clamp(h * CARD_H, 160, (w * CARD_MAX_W) / CARD_RATIO) * CARD_RATIO;
      const cardH = cardW / CARD_RATIO;
      const ringR = cardH * RING_R;
      const ringScale = clamp(1.3 / count, 0.25, 0.48);
      const drumR = cardH * DRUM;
      const bow = isNarrow ? 0 : cardH * BOW;
      const lensPx = cardH * LENS;
      currentMetrics = { cardW, cardH, ringR, ringScale, drumR, bow, lensPx };

      stageEl.style.perspective = `${lensPx}px`;
      titleEl.style.fontSize = `${Math.max(isNarrow ? 16 : 18, h * TITLE_RATIO * (isNarrow ? 0.46 : 0.65))}px`;
      labelEl.style.fontSize = `${Math.max(18, h * TITLE_RATIO * 0.72)}px`;
      setIndexFontSize(Math.max(11, Math.round(h * INDEX_RATIO * 0.62)));

      cardRefs.current.forEach((card) => {
        if (!card) return;
        card.style.width = `${cardW}px`;
        card.style.height = `${cardH}px`;
        card.style.marginLeft = `${-cardW / 2}px`;
        card.style.marginTop = `${-cardH / 2}px`;
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stageEl);

    const scheduleSettle = () => {
      window.clearTimeout(settlingTimer);
      settlingTimer = window.setTimeout(() => {
        targetRef.current = clamp(Math.round(targetRef.current), 0, last + 1);
      }, SETTLE);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      const target = e.target instanceof Element ? e.target : null;
      const insideWheelCards = Boolean(
        target && wheelRef.current?.contains(target) && target.closest("button"),
      );
      const insideIndexRail = Boolean(target && indexRailRef.current?.contains(target));

      // Only intercept wheel when cursor is over the 3D drum cards or the index rail;
      // anywhere else inside the container lets the main page scroll freely up/down.
      if (!insideWheelCards && !insideIndexRail) {
        return;
      }

      const next = clamp(targetRef.current + e.deltaY / WHEEL_UNITS, 0, last + 1);
      if ((targetRef.current <= 0 && e.deltaY < 0) || (targetRef.current >= last + 1 && e.deltaY > 0)) {
        return;
      }
      e.preventDefault();
      targetRef.current = next;
      scheduleSettle();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button > 0) return;
      const target = e.target instanceof Element ? e.target : null;
      const insideWheelCards = Boolean(
        target && wheelRef.current?.contains(target) && target.closest("button"),
      );
      if (!insideWheelCards) return;

      dragging = true;
      dragBase = targetRef.current;
      dragOrigin = e.clientY;
      dragMoved = false;
      wasDraggingRef.current = false;
      window.clearTimeout(settlingTimer);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dy = dragOrigin - e.clientY;
      if (Math.abs(dy) > 6) {
        dragMoved = true;
        wasDraggingRef.current = true;
      }
      targetRef.current = clamp(dragBase + dy / DRAG_UNITS, 0, last + 1);
    };

    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      if (dragMoved) {
        targetRef.current = clamp(Math.round(targetRef.current), 0, last + 1);
        window.setTimeout(() => {
          wasDraggingRef.current = false;
        }, 80);
      }
    };

    stageEl.addEventListener("wheel", onWheel, { passive: false });
    stageEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    let frameId = 0;
    let running = true;

    const draw = () => {
      if (!running) return;
      frameId = window.requestAnimationFrame(draw);

      const gap = targetRef.current - turn;
      if (Math.abs(gap) < 0.0005) {
        turn = targetRef.current;
      } else {
        turn += gap * (reduced ? 1 : EASE);
      }

      const t = turn;
      const m = clamp(t, 0, 1);
      const pos = Math.max(0, t - 1);

      const { ringR, ringScale, drumR, bow } = currentMetrics;
      wheelEl.style.transform = `translateZ(${-m * drumR}px)`;

      for (let i = 0; i < count; i += 1) {
        const d = i - pos;
        const drumDeg = d * STEP;
        const card = cardRefs.current[i];
        if (!card) continue;

        const isCulled = m > 0.5 && Math.abs(d) > CULL;
        card.style.transform = placeCard(d * (360 / count), drumDeg, ringR, drumR, bow, m);
        card.style.opacity = isCulled ? "0" : "1";
        card.style.pointerEvents = isCulled ? "none" : "auto";
        card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));

        const face = card.firstElementChild as HTMLElement | null;
        if (face) {
          face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
        }
      }

      labelEl.style.opacity = String(1 - m);
      titleEl.style.opacity = String(m);

      const near = clamp(Math.round(pos), 0, last);
      if (near !== activeRef.current) {
        activeRef.current = near;
        setActiveIndex(near);
      }
      if (items[near] && titleEl.textContent !== items[near].title) {
        titleEl.textContent = items[near].title;
      }
    };

    frameId = window.requestAnimationFrame(draw);

    return () => {
      running = false;
      window.cancelAnimationFrame(frameId);
      ro.disconnect();
      stageEl.removeEventListener("wheel", onWheel);
      stageEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.clearTimeout(settlingTimer);
    };
  }, [count, items, last]);

  const activeItem = items[activeIndex];

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-border bg-card shadow-inner">
      <div
        ref={stageRef}
        className="relative flex-1 cursor-grab overflow-hidden select-none active:cursor-grabbing"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Center label when in ring mode */}
        <div
          ref={labelRef}
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-black uppercase tracking-tight text-foreground opacity-0"
        >
          {label}
        </div>

        {/* Front active card title overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex flex-col items-center px-4 text-center">
          <div
            ref={titleRef}
            className="font-black uppercase tracking-tight text-foreground drop-shadow-sm"
          >
            {activeItem?.title}
          </div>
          {activeItem && (
            <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              {activeItem.subtitle} • {activeItem.period}
            </p>
          )}
        </div>

        {/* 3D Wheel Stage */}
        <div
          ref={wheelRef}
          className="pointer-events-none absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {items.map((project, idx) => {
            const isFront = idx === activeIndex;
            return (
              <button
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => {
                  if (wasDraggingRef.current) return;
                  if (isFront) {
                    onSelectRef.current(project);
                  } else {
                    goTo(idx + 1);
                  }
                }}
                aria-label={`Inspect ${project.title}`}
                className="pointer-events-auto absolute left-1/2 top-1/2 block origin-center touch-pan-x focus:outline-none"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="h-full w-full overflow-hidden rounded-2xl border border-border/80 bg-[#0D0D0D] shadow-2xl transition-shadow hover:shadow-black/30">
                  <img
                    src={getProjectVisualSrc(project)}
                    alt={project.title}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right-hand index rail */}
        <div
          ref={indexRailRef}
          className="absolute right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-1.5 sm:flex md:right-7"
          style={{ fontSize: `${indexFontSize}px` }}
        >
          {items.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => goTo(idx + 1)}
                className={`block cursor-pointer text-right uppercase tracking-wider transition-all duration-200 outline-none ${
                  isActive
                    ? "scale-105 font-bold text-foreground underline decoration-2 underline-offset-4"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {project.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div className="flex items-center justify-between gap-2 border-t border-border bg-background/80 px-4 py-3 backdrop-blur-sm sm:px-6 sm:py-3.5">
        <span className="font-mono text-xs font-semibold tabular-nums text-muted-foreground">
          {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => goTo(Math.round(targetRef.current) - 1)}
            className="rounded-full border border-border bg-card px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-foreground transition hover:border-foreground sm:px-4 sm:text-[11px]"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => {
              if (activeItem) onSelectRef.current(activeItem);
            }}
            className="rounded-full bg-foreground px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-background transition hover:opacity-85 sm:px-4 sm:text-[11px]"
          >
            Inspect
          </button>
          <button
            type="button"
            onClick={() => goTo(Math.round(targetRef.current) + 1)}
            className="rounded-full border border-border bg-card px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-foreground transition hover:border-foreground sm:px-4 sm:text-[11px]"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
