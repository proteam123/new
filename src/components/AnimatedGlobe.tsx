import { useEffect, useRef, useState } from "react";
import type { VoiceAgentState } from "@/hooks/useGeminiVoiceAgent";

type AnimatedGlobeProps = {
  agentState?: VoiceAgentState;
  audioLevel?: number;
};

type Point3D = {
  x: number;
  y: number;
  z: number;
};

type GeoJsonPolygon = number[][][];
type GeoJsonMultiPolygon = number[][][][];

type CountryFeature = {
  geometry: {
    type: "Polygon" | "MultiPolygon";
    coordinates: GeoJsonPolygon | GeoJsonMultiPolygon;
  };
};

type CountryCollection = {
  features: CountryFeature[];
};

function rotatePoint(point: Point3D, rotationX: number, rotationY: number): Point3D {
  const cosY = Math.cos(rotationY);
  const sinY = Math.sin(rotationY);
  const x1 = point.x * cosY - point.z * sinY;
  const z1 = point.x * sinY + point.z * cosY;

  const cosX = Math.cos(rotationX);
  const sinX = Math.sin(rotationX);
  const y1 = point.y * cosX - z1 * sinX;
  const z2 = point.y * sinX + z1 * cosX;

  return { x: x1, y: y1, z: z2 };
}

export default function AnimatedGlobe({
  agentState = "idle",
  audioLevel = 0,
}: AnimatedGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const agentStateRef = useRef<VoiceAgentState>(agentState);
  const audioLevelRef = useRef(audioLevel);

  useEffect(() => {
    agentStateRef.current = agentState;
  }, [agentState]);

  useEffect(() => {
    audioLevelRef.current = audioLevel;
  }, [audioLevel]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);

    const handlePreference = () => setReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", handlePreference);
    return () => mediaQuery.removeEventListener("change", handlePreference);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let rotationX = -0.18;
    let rotationY = 0.4;
    let velocityX = 0;
    let velocityY = 0;
    let zoom = 1;
    let dragging = false;
    let previousX = 0;
    let previousY = 0;
    let countryData: CountryCollection | null = null;
    let cancelled = false;

    fetch("/world-countries.geojson")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load country boundaries");
        return response.json() as Promise<CountryCollection>;
      })
      .then((data) => {
        if (!cancelled) countryData = data;
      })
      .catch(() => {
        countryData = null;
      });

    const globePoints: Point3D[] = Array.from({ length: 420 }, (_, index) => {
      const t = (index + 0.5) / 420;
      const phi = Math.acos(1 - 2 * t);
      const theta = Math.PI * (1 + Math.sqrt(5)) * index;
      return {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta),
      };
    });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    const handlePointerDown = (event: PointerEvent) => {
      dragging = true;
      previousX = event.clientX;
      previousY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      const deltaX = event.clientX - previousX;
      const deltaY = event.clientY - previousY;
      previousX = event.clientX;
      previousY = event.clientY;
      velocityY = -deltaX * 0.006;
      velocityX = deltaY * 0.005;
      rotationY += velocityY;
      rotationX = Math.max(-1.2, Math.min(1.2, rotationX + velocityX));
    };

    const handlePointerUp = () => {
      dragging = false;
    };

    const handleWheel = (event: WheelEvent) => {
      if (!event.ctrlKey) return;
      event.preventDefault();
      zoom = Math.max(0.82, Math.min(1.35, zoom - event.deltaY * 0.0008));
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerUp);
    canvas.addEventListener("wheel", handleWheel, { passive: false });

    const BASE_RADIUS_FACTOR = 0.385;

    const projectCoordinate = (longitude: number, latitude: number, scale = 1) => {
      const lat = (latitude * Math.PI) / 180;
      const lon = (longitude * Math.PI) / 180;
      const point = rotatePoint(
        {
          x: Math.cos(lat) * Math.cos(lon),
          y: Math.sin(lat),
          z: Math.cos(lat) * Math.sin(lon),
        },
        rotationX,
        rotationY,
      );

      const projectionRadius = Math.min(width, height) * BASE_RADIUS_FACTOR * zoom * scale;
      return {
        x: width / 2 + point.x * projectionRadius,
        y: height / 2 - point.y * projectionRadius,
        z: point.z,
      };
    };

    const drawRing = (
      ring: number[][],
      fill: boolean,
      options?: { scale?: number; fillStyle?: string; strokeStyle?: string; lineWidth?: number },
    ) => {
      context.beginPath();
      let started = false;
      let previousLongitude = 0;
      const scale = options?.scale ?? 1;

      ring.forEach((coordinate, index) => {
        const [longitude, latitude] = coordinate;
        const projected = projectCoordinate(longitude, latitude, scale);

        if (
          projected.z < -0.03 ||
          (index > 0 && Math.abs(longitude - previousLongitude) > 180)
        ) {
          started = false;
          previousLongitude = longitude;
          return;
        }

        if (!started) {
          context.moveTo(projected.x, projected.y);
          started = true;
        } else {
          context.lineTo(projected.x, projected.y);
        }
        previousLongitude = longitude;
      });

      if (fill) {
        context.closePath();
        context.fillStyle = options?.fillStyle ?? "rgba(255, 255, 255, 0.86)";
        context.fill();
      } else {
        context.strokeStyle = options?.strokeStyle ?? "rgba(11, 17, 32, 0.72)";
        context.lineWidth = options?.lineWidth ?? 0.75;
        context.stroke();
      }
    };

    const drawCountries = (isListening: boolean, energy: number, isDark: boolean) => {
      if (!countryData) return;

      const liftedScale = isListening ? 1.09 + energy * 0.045 : 1;
      const pulseScale = 1.03 + energy * 0.02;

      if (isListening) {
        context.save();
        context.shadowColor = "rgba(37, 99, 235, 0.85)";
        context.shadowBlur = 16 + energy * 16;

        for (const feature of countryData.features) {
          const polygons =
            feature.geometry.type === "Polygon"
              ? [feature.geometry.coordinates as GeoJsonPolygon]
              : (feature.geometry.coordinates as GeoJsonMultiPolygon);

          for (const polygon of polygons) {
            if (polygon[0]) {
              drawRing(polygon[0], true, {
                scale: pulseScale,
                fillStyle: `rgba(37, 99, 235, ${0.32 + energy * 0.28})`,
              });
            }
          }
        }
        context.restore();
      }

      const landFill = isDark
        ? isListening
          ? "rgba(226, 232, 240, 0.9)"
          : "rgba(203, 213, 225, 0.82)"
        : isListening
          ? "rgba(255, 255, 255, 0.96)"
          : "rgba(255, 255, 255, 0.88)";

      const borderColor = isDark
        ? "rgba(15, 23, 42, 0.85)"
        : "rgba(30, 58, 138, 0.65)";

      for (const feature of countryData.features) {
        const polygons =
          feature.geometry.type === "Polygon"
            ? [feature.geometry.coordinates as GeoJsonPolygon]
            : (feature.geometry.coordinates as GeoJsonMultiPolygon);

        for (const polygon of polygons) {
          if (polygon[0]) {
            drawRing(polygon[0], true, { scale: liftedScale, fillStyle: landFill });
            drawRing(polygon[0], false, {
              scale: liftedScale,
              strokeStyle: borderColor,
              lineWidth: isListening ? 0.9 : 0.72,
            });
          }
          for (let index = 1; index < polygon.length; index += 1) {
            drawRing(polygon[index], false, {
              scale: liftedScale,
              strokeStyle: borderColor,
              lineWidth: 0.65,
            });
          }
        }
      }
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");
      const currentAgentState = agentStateRef.current;
      const energy = audioLevelRef.current;
      const isActiveVoice =
        currentAgentState === "listening" ||
        currentAgentState === "speaking" ||
        currentAgentState === "connecting";
      const voiceBoost =
        currentAgentState === "speaking"
          ? 0.25 + energy * 0.65
          : currentAgentState === "listening"
            ? 0.14 + energy * 0.45
            : currentAgentState === "connecting"
              ? 0.18
              : 0;

      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * BASE_RADIUS_FACTOR * zoom;

      // Soft ambient halo that dissolves completely into the hero background
      const halo = context.createRadialGradient(
        centerX,
        centerY,
        radius * 0.4,
        centerX,
        centerY,
        radius * (1.42 + voiceBoost * 0.18),
      );
      if (isDark) {
        halo.addColorStop(0, `rgba(56, 189, 248, ${0.14 + voiceBoost * 0.2})`);
        halo.addColorStop(0.55, `rgba(37, 99, 235, ${0.06 + voiceBoost * 0.08})`);
        halo.addColorStop(1, "rgba(8, 11, 20, 0)");
      } else {
        halo.addColorStop(0, `rgba(37, 99, 235, ${0.11 + voiceBoost * 0.18})`);
        halo.addColorStop(0.58, `rgba(96, 165, 250, ${0.05 + voiceBoost * 0.07})`);
        halo.addColorStop(1, "rgba(243, 245, 248, 0)");
      }
      context.fillStyle = halo;
      context.beginPath();
      context.arc(centerX, centerY, radius * (1.42 + voiceBoost * 0.18), 0, Math.PI * 2);
      context.fill();

      if (!reducedMotion) {
        if (!dragging) {
          velocityY *= 0.94;
          velocityX *= 0.94;
        }
        if (!dragging && Math.abs(velocityY) < 0.001) {
          rotationY += currentAgentState === "speaking" ? 0.0042 : 0.0018;
        }
        rotationY += velocityY;
        rotationX = Math.max(-1.2, Math.min(1.2, rotationX + velocityX));
      }

      context.save();
      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.clip();

      // Seamless sphere shading matching the Cobalt-Slate identity
      const sphereGradient = context.createRadialGradient(
        centerX - radius * 0.36,
        centerY - radius * 0.38,
        radius * 0.04,
        centerX + radius * 0.1,
        centerY + radius * 0.1,
        radius * 1.15,
      );
      if (isDark) {
        sphereGradient.addColorStop(0, "#3b82f6");
        sphereGradient.addColorStop(0.38, "#1e3a8a");
        sphereGradient.addColorStop(0.76, "#0f172a");
        sphereGradient.addColorStop(1, "#060913");
      } else {
        sphereGradient.addColorStop(0, "#f8fbff");
        sphereGradient.addColorStop(0.45, "#dbeafe");
        sphereGradient.addColorStop(0.82, "#93c5fd");
        sphereGradient.addColorStop(1, "#3b82f6");
      }
      context.fillStyle = sphereGradient;
      context.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);

      // Graticule grid
      const gridStroke = isDark
        ? "rgba(147, 197, 253, 0.16)"
        : "rgba(37, 99, 235, 0.16)";

      for (let latitude = -60; latitude <= 60; latitude += 30) {
        context.beginPath();
        let started = false;
        for (let longitude = -180; longitude <= 180; longitude += 4) {
          const lat = (latitude * Math.PI) / 180;
          const lon = (longitude * Math.PI) / 180;
          const point = rotatePoint(
            { x: Math.cos(lat) * Math.cos(lon), y: Math.sin(lat), z: Math.cos(lat) * Math.sin(lon) },
            rotationX,
            rotationY,
          );
          if (point.z < -0.02) continue;
          const x = centerX + point.x * radius;
          const y = centerY - point.y * radius;
          if (!started) {
            context.moveTo(x, y);
            started = true;
          } else {
            context.lineTo(x, y);
          }
        }
        context.strokeStyle = gridStroke;
        context.lineWidth = 0.7;
        context.stroke();
      }

      for (let longitude = -150; longitude <= 180; longitude += 30) {
        context.beginPath();
        let started = false;
        for (let latitude = -90; latitude <= 90; latitude += 4) {
          const lat = (latitude * Math.PI) / 180;
          const lon = (longitude * Math.PI) / 180;
          const point = rotatePoint(
            { x: Math.cos(lat) * Math.cos(lon), y: Math.sin(lat), z: Math.cos(lat) * Math.sin(lon) },
            rotationX,
            rotationY,
          );
          if (point.z < -0.02) continue;
          const x = centerX + point.x * radius;
          const y = centerY - point.y * radius;
          if (!started) {
            context.moveTo(x, y);
            started = true;
          } else {
            context.lineTo(x, y);
          }
        }
        context.strokeStyle = gridStroke;
        context.lineWidth = 0.7;
        context.stroke();
      }

      if (currentAgentState !== "listening") {
        drawCountries(false, energy, isDark);
      }

      for (const point of globePoints) {
        const rotated = rotatePoint(point, rotationX, rotationY);
        if (rotated.z < -0.08) continue;

        const depth = (rotated.z + 1) / 2;
        const x = centerX + rotated.x * radius;
        const y = centerY - rotated.y * radius;
        context.fillStyle = isDark
          ? `rgba(147, 197, 253, ${0.14 + depth * 0.36})`
          : `rgba(30, 64, 175, ${0.1 + depth * 0.24})`;
        context.beginPath();
        context.arc(x, y, 0.45 + depth * 0.65, 0, Math.PI * 2);
        context.fill();
      }

      context.restore();

      if (currentAgentState === "listening") {
        const listenRim = context.createRadialGradient(
          centerX,
          centerY,
          radius * 0.94,
          centerX,
          centerY,
          radius * 1.16,
        );
        listenRim.addColorStop(0, "rgba(37, 99, 235, 0)");
        listenRim.addColorStop(0.55, `rgba(37, 99, 235, ${0.28 + energy * 0.24})`);
        listenRim.addColorStop(1, "rgba(37, 99, 235, 0)");
        context.fillStyle = listenRim;
        context.beginPath();
        context.arc(centerX, centerY, radius * 1.16, 0, Math.PI * 2);
        context.fill();

        drawCountries(true, energy, isDark);
      }

      // Precision orbital rim & tilted telemetry ring
      context.save();
      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.shadowColor = isActiveVoice
        ? "rgba(56, 189, 248, 0.85)"
        : "rgba(37, 99, 235, 0.45)";
      context.shadowBlur = 18 + voiceBoost * 22;
      context.strokeStyle = isDark
        ? `rgba(147, 197, 253, ${0.55 + voiceBoost * 0.4})`
        : `rgba(37, 99, 235, ${0.42 + voiceBoost * 0.45})`;
      context.lineWidth = 1.2 + voiceBoost * 1.3;
      context.stroke();
      context.restore();

      context.beginPath();
      context.arc(centerX, centerY, radius + 12 + voiceBoost * 9, 0.25, Math.PI * 1.68);
      context.strokeStyle = isDark
        ? `rgba(56, 189, 248, ${0.22 + voiceBoost * 0.35})`
        : `rgba(37, 99, 235, ${0.2 + voiceBoost * 0.32})`;
      context.lineWidth = 1 + voiceBoost * 0.8;
      context.stroke();

      context.beginPath();
      context.ellipse(centerX, centerY, radius * 1.28, radius * 0.3, -0.28, 0, Math.PI * 2);
      context.strokeStyle = isDark
        ? "rgba(147, 197, 253, 0.2)"
        : "rgba(30, 58, 138, 0.16)";
      context.setLineDash([4, 7]);
      context.lineWidth = 1;
      context.stroke();
      context.setLineDash([]);

      animationFrame = window.requestAnimationFrame(draw);
    };

    animationFrame = window.requestAnimationFrame(draw);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerup", handlePointerUp);
      canvas.removeEventListener("pointercancel", handlePointerUp);
      canvas.removeEventListener("wheel", handleWheel);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive animated globe"
    />
  );
}
