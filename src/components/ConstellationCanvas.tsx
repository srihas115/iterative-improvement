"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Minus,
  Plus,
  RotateCcw,
  Maximize2,
  List,
  X,
  ArrowRight,
  Compass,
} from "lucide-react";
import {
  WORLD_WIDTH,
  WORLD_HEIGHT,
  WORLD_CENTER,
  THEMES,
  NODES,
  EDGES,
  IMAGE_CREDITS,
  type VisionNode,
  type ThemeId,
} from "../data/constellation";
import {
  CompoundGrowthGraphic,
  ComplacencyChangeGraphic,
  OnlyWayUpGraphic,
  QualityOverQuantityGraphic,
  GaussianGraphic,
  GradientDescentGraphic,
  NeuralNetGraphic,
  AlarmClock530Graphic,
  AppleHardwareGraphic,
} from "./MathVisuals";
import { IndexOverlay } from "./IndexOverlay";

interface Camera {
  x: number;
  y: number;
  scale: number;
}

const MIN_SCALE = 0.28;
const MAX_SCALE = 2.15;

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function buildEdgePath(a: VisionNode, b: VisionNode, offset = 0): string {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 1;
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const nx = -dy / dist;
  const ny = dx / dist;
  const cx = mx + nx * offset;
  const cy = my + ny * offset;
  return `M ${a.x} ${a.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`;
}

function makeStars(count: number) {
  const list: Array<{ x: number; y: number; r: number; o: number; blue: boolean }> = [];
  let seed = 202701;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < count; i++) {
    list.push({
      x: Math.round(rand() * 1000) / 10,
      y: Math.round(rand() * 1000) / 10,
      r: rand() > 0.88 ? 1.8 : rand() > 0.55 ? 1.1 : 0.72,
      o: 0.12 + rand() * 0.36,
      blue: rand() > 0.78,
    });
  }
  return list;
}

const STARS = makeStars(135);

export default function ConstellationCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState({ w: 1440, h: 900 });
  const [camera, setCamera] = useState<Camera>({
    x: WORLD_CENTER.x,
    y: WORLD_CENTER.y,
    scale: 0.44,
  });
  const [isSmooth, setIsSmooth] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTheme, setActiveTheme] = useState<ThemeId | null>(null);
  const [indexOpen, setIndexOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hintDismissed, setHintDismissed] = useState(false);

  const cameraRef = useRef(camera);
  cameraRef.current = camera;

  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragStartRef = useRef<{
    x: number;
    y: number;
    camX: number;
    camY: number;
    moved: boolean;
  } | null>(null);
  const pinchRef = useRef<{
    dist: number;
    scale: number;
  } | null>(null);

  const nodeMap = useMemo(() => {
    const m = new Map<string, VisionNode>();
    for (const n of NODES) m.set(n.id, n);
    return m;
  }, []);

  const neighbors = useMemo(() => {
    const m = new Map<string, Set<string>>();
    for (const n of NODES) m.set(n.id, new Set());
    for (const e of EDGES) {
      m.get(e.from)?.add(e.to);
      m.get(e.to)?.add(e.from);
    }
    return m;
  }, []);

  const creditMap = useMemo(() => {
    const m = new Map<string, (typeof IMAGE_CREDITS)[number]>();
    for (const c of IMAGE_CREDITS) m.set(c.key, c);
    return m;
  }, []);

  const getFitCamera = useCallback((vw: number, vh: number): Camera => {
    const padX = vw < 640 ? 20 : 72;
    const padY = vw < 640 ? 110 : 92;
    const sx = (vw - padX) / 3180;
    const sy = (vh - padY) / 1920;
    const scale = clamp(Math.min(sx, sy), MIN_SCALE, 0.72);
    return { x: 1690, y: 1045, scale };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    const updateSize = (initial = false) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setViewport({ w: vw, h: vh });
      if (initial) {
        if (vw < 720) {
          setCamera({ x: 1700, y: 1020, scale: 0.62 });
        } else {
          setCamera(getFitCamera(vw, vh));
        }
      }
    };
    updateSize(true);
    const onResize = () => updateSize(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [getFitCamera]);

  const animateCameraTo = useCallback(
    (next: Camera) => {
      setIsSmooth(!reducedMotion);
      setCamera({
        x: clamp(next.x, 120, WORLD_WIDTH - 120),
        y: clamp(next.y, 120, WORLD_HEIGHT - 120),
        scale: clamp(next.scale, MIN_SCALE, MAX_SCALE),
      });
      if (!reducedMotion) {
        window.setTimeout(() => setIsSmooth(false), 680);
      }
    },
    [reducedMotion]
  );

  const handleResetView = useCallback(() => {
    setActiveTheme(null);
    setSelectedId(null);
    if (viewport.w < 720) {
      animateCameraTo({ x: 1700, y: 1020, scale: 0.62 });
    } else {
      animateCameraTo(getFitCamera(viewport.w, viewport.h));
    }
  }, [animateCameraTo, getFitCamera, viewport]);

  const handleFitAll = useCallback(() => {
    setActiveTheme(null);
    animateCameraTo(getFitCamera(viewport.w, viewport.h));
  }, [animateCameraTo, getFitCamera, viewport]);

  const handleZoomBy = useCallback(
    (factor: number) => {
      setHintDismissed(true);
      animateCameraTo({
        ...cameraRef.current,
        scale: clamp(cameraRef.current.scale * factor, MIN_SCALE, MAX_SCALE),
      });
    },
    [animateCameraTo]
  );

  const focusNode = useCallback(
    (node: VisionNode) => {
      setHintDismissed(true);
      setSelectedId(node.id);
      setActiveTheme(
        node.theme === "center" || node.theme === "philosophy"
          ? null
          : node.theme
      );
      const targetScale =
        viewport.w < 640
          ? node.kind === "center"
            ? 0.68
            : 0.85
          : Math.max(cameraRef.current.scale, node.kind === "center" ? 0.72 : 0.88);
      animateCameraTo({ x: node.x, y: node.y, scale: targetScale });
    },
    [animateCameraTo, viewport.w]
  );

  const focusTheme = useCallback(
    (themeId: ThemeId) => {
      setHintDismissed(true);
      if (activeTheme === themeId) {
        handleResetView();
        return;
      }
      const t = THEMES.find((x) => x.id === themeId);
      if (!t) return;
      setActiveTheme(themeId);
      setSelectedId(null);
      const targetScale = viewport.w < 640 ? 0.62 : 0.78;
      animateCameraTo({ x: t.anchor.x, y: t.anchor.y, scale: targetScale });
    },
    [activeTheme, animateCameraTo, handleResetView, viewport.w]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (indexOpen) return;
      const panStep = 140 / cameraRef.current.scale;
      if (e.key === "Escape") {
        setSelectedId(null);
        setActiveTheme(null);
      } else if (e.key === "0") {
        handleResetView();
      } else if (e.key === "+" || e.key === "=") {
        handleZoomBy(1.2);
      } else if (e.key === "-") {
        handleZoomBy(0.84);
      } else if (e.key === "ArrowLeft") {
        animateCameraTo({ ...cameraRef.current, x: cameraRef.current.x - panStep });
      } else if (e.key === "ArrowRight") {
        animateCameraTo({ ...cameraRef.current, x: cameraRef.current.x + panStep });
      } else if (e.key === "ArrowUp") {
        animateCameraTo({ ...cameraRef.current, y: cameraRef.current.y - panStep });
      } else if (e.key === "ArrowDown") {
        animateCameraTo({ ...cameraRef.current, y: cameraRef.current.y + panStep });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [animateCameraTo, handleResetView, handleZoomBy, indexOpen]);

  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      if (indexOpen) return;
      e.preventDefault();
      setHintDismissed(true);
      setIsSmooth(false);
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const px = e.clientX - rect.left - rect.width / 2;
      const py = e.clientY - rect.top - rect.height / 2;
      const prev = cameraRef.current;
      const zoomFactor = Math.exp(-e.deltaY * 0.0014);
      const nextScale = clamp(prev.scale * zoomFactor, MIN_SCALE, MAX_SCALE);
      const ratio = nextScale / prev.scale;
      setCamera({
        x: clamp(prev.x + (px / prev.scale) * (1 - 1 / ratio), 120, WORLD_WIDTH - 120),
        y: clamp(prev.y + (py / prev.scale) * (1 - 1 / ratio), 120, WORLD_HEIGHT - 120),
        scale: nextScale,
      });
    },
    [indexOpen]
  );

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-hud]")) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setIsSmooth(false);
    if (pointersRef.current.size === 1) {
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        camX: cameraRef.current.x,
        camY: cameraRef.current.y,
        moved: false,
      };
      pinchRef.current = null;
    } else if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
      pinchRef.current = { dist, scale: cameraRef.current.scale };
      dragStartRef.current = null;
      setIsDragging(true);
    }
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointersRef.current.size === 2 && pinchRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
      const nextScale = clamp(pinchRef.current.scale * (dist / pinchRef.current.dist), MIN_SCALE, MAX_SCALE);
      setHintDismissed(true);
      setCamera((prev) => ({ ...prev, scale: nextScale }));
      return;
    }
    if (dragStartRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      if (!dragStartRef.current.moved && Math.hypot(dx, dy) > 6) {
        dragStartRef.current.moved = true;
        setIsDragging(true);
        setHintDismissed(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {}
      }
      if (!dragStartRef.current.moved) return;
      const s = cameraRef.current.scale;
      setCamera({
        x: clamp(dragStartRef.current.camX - dx / s, 120, WORLD_WIDTH - 120),
        y: clamp(dragStartRef.current.camY - dy / s, 120, WORLD_HEIGHT - 120),
        scale: s,
      });
    }
  }, []);

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    const wasDragMoved = dragStartRef.current?.moved ?? false;
    if (pointersRef.current.size < 2) pinchRef.current = null;
    if (pointersRef.current.size === 0) {
      dragStartRef.current = null;
      setIsDragging(false);
      if (!wasDragMoved && !(e.target as HTMLElement).closest("[data-node]")) {
        setSelectedId(null);
      }
    }
  }, []);

  const activeFocusId = hoveredId ?? selectedId;
  const activeFocusNeighbors = activeFocusId ? neighbors.get(activeFocusId) : null;
  const selectedNode = selectedId ? nodeMap.get(selectedId) ?? null : null;

  const isNodeEmphasized = (n: VisionNode): boolean => {
    if (activeFocusId) {
      return n.id === activeFocusId || (activeFocusNeighbors?.has(n.id) ?? false);
    }
    if (activeTheme) {
      return n.theme === activeTheme || n.theme === "center";
    }
    return true;
  };

  const isEdgeEmphasized = (from: string, to: string): boolean => {
    if (activeFocusId) {
      return from === activeFocusId || to === activeFocusId;
    }
    if (activeTheme) {
      const a = nodeMap.get(from);
      const b = nodeMap.get(to);
      return a?.theme === activeTheme || b?.theme === activeTheme;
    }
    return true;
  };

  const worldTransform = `translate3d(${viewport.w / 2 - camera.x * camera.scale}px, ${viewport.h / 2 - camera.y * camera.scale}px, 0) scale(${camera.scale})`;

  return (
    <div
      ref={containerRef}
      className="relative h-screen w-screen overflow-hidden select-none bg-[#121619]"
      style={{
        cursor: isDragging ? "grabbing" : "grab",
        touchAction: "none",
      }}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="application"
      aria-label="Iterative Improvement 2027 interactive neural constellation vision board"
    >
      {/* Brushed Gunmetal + subtle Electric Blue & Illini atmospheric field */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 62% at 50% 48%, rgba(37, 45, 53, 0.72) 0%, rgba(19, 41, 75, 0.28) 48%, #121619 90%)",
        }}
      />
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(85, 156, 255, 0.08) 0%, transparent 45%), radial-gradient(circle at 82% 22%, rgba(255, 95, 5, 0.08) 0%, transparent 38%), radial-gradient(circle at 18% 76%, rgba(85, 156, 255, 0.07) 0%, transparent 36%)",
        }}
      />

      {/* Restrained silver & electric-blue starfield */}
      <svg
        className="pointer-events-none fixed inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {STARS.map((s, idx) => (
          <circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r={s.r * 0.075}
            fill={s.blue ? "#559CFF" : "#E1E8EF"}
            fillOpacity={s.o}
          />
        ))}
      </svg>

      {/* GPU-accelerated interactive world layer */}
      <div
        className="absolute top-0 left-0 origin-top-left will-change-transform"
        style={{
          width: WORLD_WIDTH,
          height: WORLD_HEIGHT,
          transform: worldTransform,
          transition: isSmooth
            ? "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "none",
        }}
      >
        <svg
          width={WORLD_WIDTH}
          height={WORLD_HEIGHT}
          viewBox={`0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}`}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="edgeOrange" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF5F05" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#E1E8EF" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#FF5F05" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="edgeBlue" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#559CFF" stopOpacity="0.52" />
              <stop offset="50%" stopColor="#E1E8EF" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#559CFF" stopOpacity="0.52" />
            </linearGradient>
            <radialGradient id="centerAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#559CFF" stopOpacity="0.14" />
              <stop offset="48%" stopColor="#13294B" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#121619" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="targetAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF5F05" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#559CFF" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#121619" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx={1700} cy={1055} r={540} fill="url(#centerAura)" />
          <circle cx={2745} cy={455} r={340} fill="url(#targetAura)" />

          {/* Precision gunmetal contour rings */}
          <g fill="none" stroke="#53616E">
            <circle cx={1700} cy={1055} r={355} strokeOpacity={0.28} strokeWidth={1} />
            <circle cx={1700} cy={1055} r={640} strokeOpacity={0.2} strokeWidth={1} strokeDasharray="4 10" />
            <circle cx={1700} cy={1055} r={955} strokeOpacity={0.14} strokeWidth={1} strokeDasharray="2 14" />
            <ellipse cx={1700} cy={1055} rx={1380} ry={815} strokeOpacity={0.12} strokeWidth={1} />
          </g>

          {/* Temporal axis labels */}
          <g className="font-mono-math" fill="#8E9BA8" fillOpacity="0.65" fontSize="13.5" letterSpacing="4">
            <text x={320} y={1905}>PAST EXPERIENCES</text>
            <line x1={555} y1={1900} x2={1555} y2={1900} stroke="#53616E" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 8" />
            <text x={1700} y={1905} textAnchor="middle" fill="#E1E8EF" fillOpacity="0.86">PRESENT ACTIONS</text>
            <line x1={1845} y1={1900} x2={2730} y2={1900} stroke="#559CFF" strokeOpacity="0.42" strokeWidth="1.2" strokeDasharray="4 8" />
            <text x={2975} y={1905} textAnchor="end" fill="#FF5F05" fillOpacity="0.9">FUTURE GROWTH →</text>
          </g>

          {/* Minimalist theme region labels */}
          {THEMES.map((t) => {
            const labelPos: Record<string, { x: number; y: number }> = {
              spirituality: { x: 1055, y: 158 },
              family: { x: 955, y: 1735 },
              discipline: { x: 470, y: 820 },
              intellectual: { x: 475, y: 148 },
              uiuc: { x: 1700, y: 150 },
              career: { x: 2745, y: 310 },
              physical: { x: 2805, y: 1075 },
              relationships: { x: 2265, y: 1915 },
            };
            const pos = labelPos[t.id];
            if (!pos) return null;
            const dimmed = activeTheme && activeTheme !== t.id;
            return (
              <text
                key={t.id}
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                fill={t.accent === "#53616E" ? "#E1E8EF" : t.accent}
                fillOpacity={dimmed ? 0.14 : 0.62}
                fontSize={14.5}
                letterSpacing={5}
                className="font-mono-math uppercase transition-opacity duration-300"
              >
                {t.label}
              </text>
            );
          })}

          {/* Subtle Soundtrack caption under top 3 artists */}
          <text
            x={470}
            y={1828}
            textAnchor="middle"
            fill="#559CFF"
            fillOpacity={0.62}
            fontSize={13}
            letterSpacing={4.5}
            className="font-mono-math uppercase"
          >
            Soundtrack · Top 3 Artists
          </text>

          {/* Curved neural edges */}
          {EDGES.map((edge, idx) => {
            const a = nodeMap.get(edge.from);
            const b = nodeMap.get(edge.to);
            if (!a || !b) return null;
            const d = buildEdgePath(a, b, edge.curveOffset ?? 0);
            const highlighted = isEdgeEmphasized(edge.from, edge.to);
            const isPrimary = edge.strength === "primary";
            const baseOpacity =
              activeFocusId || activeTheme
                ? highlighted
                  ? 0.92
                  : 0.07
                : isPrimary
                ? 0.56
                : edge.strength === "secondary"
                ? 0.36
                : 0.22;
            const strokeColor =
              edge.color === "orange"
                ? "url(#edgeOrange)"
                : edge.color === "blue"
                ? "url(#edgeBlue)"
                : "#53616E";
            const strokeWidth = isPrimary ? 1.75 : edge.strength === "secondary" ? 1.25 : 0.95;

            return (
              <g key={edge.id} style={{ transition: "opacity 280ms ease" }}>
                <path
                  d={d}
                  fill="none"
                  stroke={strokeColor}
                  strokeOpacity={baseOpacity}
                  strokeWidth={
                    highlighted && (activeFocusId || activeTheme)
                      ? strokeWidth + 0.65
                      : strokeWidth
                  }
                />
                {!reducedMotion && edge.pulse && highlighted && (
                  <path
                    d={d}
                    fill="none"
                    stroke={edge.color === "orange" ? "#FF5F05" : "#559CFF"}
                    strokeWidth={isPrimary ? 2.3 : 1.65}
                    strokeLinecap="round"
                    pathLength={1000}
                    className="neural-impulse"
                    style={
                      {
                        "--pulse-duration": `${7.8 + (idx % 5) * 1.5}s`,
                        "--pulse-delay": `-${(idx * 1.3) % 8}s`,
                      } as React.CSSProperties
                    }
                  />
                )}
                <circle
                  cx={a.x}
                  cy={a.y}
                  r={2.4}
                  fill={edge.color === "orange" ? "#FF5F05" : "#559CFF"}
                  fillOpacity={baseOpacity}
                />
                <circle
                  cx={b.x}
                  cy={b.y}
                  r={2.4}
                  fill={edge.color === "orange" ? "#FF5F05" : "#559CFF"}
                  fillOpacity={baseOpacity}
                />
              </g>
            );
          })}
        </svg>

        {/* Nodes */}
        {NODES.map((node) => {
          const emphasized = isNodeEmphasized(node);
          const isSelected = selectedId === node.id;
          const isHovered = hoveredId === node.id;

          const baseStyle: React.CSSProperties = {
            left: node.x - node.w / 2,
            top: node.y - node.h / 2,
            width: node.w,
            height: node.h,
            opacity: emphasized ? 1 : 0.2,
            transform: `rotate(${node.rotation ?? 0}deg) scale(${
              isHovered || isSelected ? 1.035 : 1
            })`,
            transition:
              "opacity 280ms ease, transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
            zIndex: isHovered || isSelected ? 30 : node.kind === "center" ? 20 : node.prominent ? 14 : 10,
          };

          const commonProps = {
            "data-node": node.id,
            onMouseEnter: () => setHoveredId(node.id),
            onMouseLeave: () => setHoveredId(null),
            onClick: (e: React.MouseEvent) => {
              e.stopPropagation();
              if (dragStartRef.current?.moved) return;
              focusNode(node);
            },
            onKeyDown: (e: React.KeyboardEvent) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                focusNode(node);
              }
            },
            tabIndex: 0,
            role: "button" as const,
            "aria-label": `${node.title}${node.subtitle ? ` — ${node.subtitle}` : ""}`,
          };

          // 1. CENTRAL NEXUS
          if (node.kind === "center") {
            return (
              <div
                key={node.id}
                {...commonProps}
                style={baseStyle}
                className="group absolute flex cursor-pointer flex-col items-center justify-center rounded-[20px] outline-none"
              >
                <div className="mb-4 flex items-center gap-4">
                  <img
                    src="/images/uiuc-block-i.svg"
                    alt="University of Illinois Block I logo"
                    className="h-14 w-auto drop-shadow-[0_8px_24px_rgba(255,95,5,0.4)]"
                    draggable={false}
                  />
                  <div className="flex flex-col leading-none">
                    <span className="font-display text-[68px] font-bold tracking-[-0.045em] text-[#E1E8EF]">
                      2027
                    </span>
                    <span className="mt-1.5 font-mono-math text-[11px] font-medium uppercase tracking-[0.24em] text-[#559CFF]">
                      Chapter XX · Turning 20
                    </span>
                  </div>
                </div>

                {/* User's UIUC Grainger Bob Photograph (Unmodified, natural) */}
                <div
                  className="relative h-[300px] w-[300px] overflow-hidden rounded-[18px] border border-[#53616E]/80 bg-[#121619]"
                  style={{
                    boxShadow:
                      "0 24px 66px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(85, 156, 255, 0.25)",
                  }}
                >
                  <img
                    src={node.image}
                    alt={node.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    style={{ objectPosition: node.imagePosition ?? "50% 42%" }}
                    draggable={false}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#121619]/75 to-transparent" />
                </div>

                <div className="mt-4 text-center">
                  <h1 className="font-serif-editorial text-[42px] italic leading-none tracking-[-0.015em] text-[#E1E8EF]">
                    Iterative Improvement
                  </h1>
                  <p className="mt-2 font-mono-math text-[11.5px] uppercase tracking-[0.2em] text-[#8E9BA8]">
                    UIUC · Spring 2027 · Statistics &amp; CS
                  </p>
                </div>
              </div>
            );
          }

          // 2. APPLE HARDWARE DUO (MacBook Pro + iPhone 18 Pro)
          if (node.kind === "appleHardware" && node.image && node.secondaryImage) {
            return (
              <div
                key={node.id}
                {...commonProps}
                style={{
                  ...baseStyle,
                  boxShadow: "0 20px 52px rgba(0,0,0,0.68)",
                }}
                className={`group absolute cursor-pointer overflow-hidden rounded-[14px] border outline-none ${
                  isSelected || isHovered
                    ? "border-[#559CFF]/85"
                    : "border-[#53616E]/60"
                }`}
              >
                <AppleHardwareGraphic
                  macImage={node.image}
                  phoneImage={node.secondaryImage}
                />
              </div>
            );
          }

          // 3. NORTH-STAR TARGET: BIG TECH SUMMER 2028 INTERNSHIP
          if (node.kind === "target") {
            return (
              <div
                key={node.id}
                {...commonProps}
                style={{
                  ...baseStyle,
                  background:
                    "linear-gradient(155deg, #252D35 0%, #161C24 58%, #121619 100%)",
                  boxShadow: "0 20px 54px rgba(0,0,0,0.68)",
                }}
                className="group absolute flex cursor-pointer flex-col justify-between overflow-hidden rounded-[16px] border border-[#FF5F05]/72 p-5 outline-none"
              >
                <div className="target-breathe pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full border border-[#FF5F05]/38" />
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-math text-[10px] uppercase tracking-[0.22em] text-[#559CFF]">
                    North-Star Target
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F05]" />
                </div>

                <div className="my-auto">
                  <div className="font-display text-[31px] font-bold leading-[1.03] tracking-[-0.03em] text-[#E1E8EF]">
                    Big Tech
                    <br />
                    <span className="text-[#FF5F05]">Internship</span>
                  </div>
                  <div className="mt-1.5 font-mono-math text-[13px] tracking-[0.14em] text-[#E1E8EF]/88">
                    SUMMER 2028
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#53616E]/40 pt-2.5 font-mono-math text-[9.5px] uppercase tracking-[0.14em] text-[#8E9BA8]">
                  <span>Goal in progress</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#FF5F05] transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            );
          }

          // 4. 5:30 AM ALARM CLOCK VISUAL
          if (node.kind === "clock530" && node.image) {
            return (
              <div
                key={node.id}
                {...commonProps}
                style={{
                  ...baseStyle,
                  boxShadow: "0 18px 48px rgba(0,0,0,0.68)",
                }}
                className="group absolute cursor-pointer overflow-hidden rounded-[14px] border border-[#53616E]/65 bg-[#121619] outline-none"
              >
                <AlarmClock530Graphic image={node.image} />
              </div>
            );
          }

          // 5. MATHEMATICAL & QUOTE ART NODES
          if (node.kind === "math" || node.kind === "quote") {
            return (
              <div
                key={node.id}
                {...commonProps}
                style={{
                  ...baseStyle,
                  background:
                    "linear-gradient(160deg, rgba(37,45,53,0.9) 0%, rgba(18,22,25,0.94) 100%)",
                  boxShadow: node.prominent
                    ? "0 16px 44px rgba(0,0,0,0.6)"
                    : "0 12px 30px rgba(0,0,0,0.5)",
                }}
                className={`group absolute cursor-pointer overflow-hidden rounded-[14px] border outline-none ${
                  node.prominent ? "border-[#53616E]/65" : "border-[#53616E]/42"
                }`}
              >
                {node.mathKind === "compound" && <CompoundGrowthGraphic />}
                {node.mathKind === "quality" && <QualityOverQuantityGraphic />}
                {node.mathKind === "gaussian" && <GaussianGraphic />}
                {node.mathKind === "gradient" && <GradientDescentGraphic />}
                {node.mathKind === "neural" && <NeuralNetGraphic />}
                {node.quoteKind === "complacency" && <ComplacencyChangeGraphic />}
                {node.quoteKind === "onlyWayUp" && <OnlyWayUpGraphic />}
              </div>
            );
          }

          // 6. SUBTLE STAR PHRASE NODE
          if (node.kind === "star") {
            return (
              <div
                key={node.id}
                {...commonProps}
                style={baseStyle}
                className="group absolute flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#53616E]/55 bg-[#1B2127]/90 px-3.5 text-center outline-none"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#559CFF]" />
                <span className="font-serif-editorial text-[17px] italic leading-none text-[#E1E8EF]">
                  {node.label ?? node.title}
                </span>
              </div>
            );
          }

          // 7. SLEEK PHOTOGRAPHY NODES (Unified gunmetal framing)
          return (
            <div
              key={node.id}
              {...commonProps}
              style={{
                ...baseStyle,
                boxShadow: node.prominent
                  ? "0 20px 52px rgba(0, 0, 0, 0.68)"
                  : "0 14px 36px rgba(0, 0, 0, 0.56)",
              }}
              className={`group absolute cursor-pointer overflow-hidden rounded-[13px] border bg-[#1B2127] outline-none ${
                isSelected || isHovered
                  ? "border-[#559CFF]/85"
                  : node.prominent
                  ? "border-[#53616E]/68"
                  : "border-[#53616E]/42"
              }`}
            >
              {node.image && (
                <img
                  src={node.image}
                  alt={node.imageAlt ?? node.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                  style={{
                    objectPosition: node.imagePosition ?? "50% 50%",
                    filter:
                      node.imageFilter ??
                      "grayscale(0.32) contrast(1.09) brightness(0.88)",
                  }}
                  draggable={false}
                />
              )}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 0%, rgba(18,22,25,0.92) 100%)",
                }}
              />
              <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2">
                <span className="font-display text-[13px] font-medium tracking-[-0.01em] text-[#E1E8EF] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                  {node.label ?? node.title}
                </span>
                <span
                  className="mb-1 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{
                    backgroundColor:
                      node.theme === "uiuc" || node.theme === "career"
                        ? "#FF5F05"
                        : "#559CFF",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* QUIET GUNMETAL HUD */}
      <header
        data-hud
        className="pointer-events-none fixed top-3 right-3 left-3 z-40 flex flex-wrap items-center justify-between gap-2 sm:top-4 sm:right-4 sm:left-4"
      >
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#53616E]/45 bg-[#121619]/84 px-3.5 py-2 backdrop-blur-md">
          <img src="/images/uiuc-block-i.svg" alt="" className="h-4 w-auto" />
          <span className="font-display text-[13px] font-semibold tracking-[-0.01em] text-[#E1E8EF]">
            Iterative Improvement
          </span>
          <span className="hidden font-mono-math text-[10px] text-[#559CFF] sm:inline">
            2027
          </span>
        </div>

        <nav
          aria-label="Jump to theme cluster"
          className="pointer-events-auto hidden items-center gap-1 rounded-full border border-[#53616E]/40 bg-[#121619]/78 p-1 backdrop-blur-md lg:flex"
        >
          {THEMES.map((t) => {
            const active = activeTheme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => focusTheme(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono-math text-[10px] uppercase tracking-[0.1em] transition ${
                  active
                    ? "bg-[#252D35] text-[#E1E8EF]"
                    : "text-[#8E9BA8] hover:bg-[#252D35]/60 hover:text-[#E1E8EF]"
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: active ? "#FF5F05" : t.accent,
                  }}
                />
                {t.shortLabel}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setIndexOpen(true)}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[#53616E]/48 bg-[#121619]/84 px-3.5 py-2 font-mono-math text-[10.5px] uppercase tracking-[0.14em] text-[#E1E8EF] backdrop-blur-md transition hover:border-[#559CFF] hover:text-[#559CFF]"
        >
          <List className="h-3.5 w-3.5" />
          <span>Index</span>
        </button>
      </header>

      {/* Mobile horizontal theme strip */}
      <nav
        data-hud
        aria-label="Jump to theme cluster"
        className="subtle-scroll fixed right-3 bottom-16 left-3 z-40 flex items-center gap-1.5 overflow-x-auto rounded-full border border-[#53616E]/40 bg-[#121619]/84 px-2 py-1.5 backdrop-blur-md lg:hidden"
      >
        {THEMES.map((t) => {
          const active = activeTheme === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => focusTheme(t.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-mono-math text-[10px] uppercase tracking-[0.09em] transition ${
                active ? "bg-[#252D35] text-[#E1E8EF]" : "text-[#8E9BA8]"
              }`}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: active ? "#FF5F05" : t.accent }}
              />
              {t.shortLabel}
            </button>
          );
        })}
      </nav>

      {/* Bottom quiet controls */}
      <div
        data-hud
        className="pointer-events-none fixed right-3 bottom-3 left-3 z-40 flex items-center justify-between gap-2 sm:right-4 sm:bottom-4 sm:left-4"
      >
        <div
          className={`hidden items-center gap-2 rounded-full border border-[#53616E]/32 bg-[#121619]/75 px-3 py-1.5 font-mono-math text-[10px] tracking-[0.08em] text-[#8E9BA8] backdrop-blur-sm transition-opacity duration-500 sm:flex ${
            hintDismissed ? "opacity-0" : "opacity-100"
          }`}
        >
          <Compass className="h-3 w-3 text-[#559CFF]" />
          Drag to explore · Scroll to zoom · Click any node
        </div>

        <div className="pointer-events-auto ml-auto flex items-center gap-1 rounded-full border border-[#53616E]/45 bg-[#121619]/86 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={() => handleZoomBy(0.82)}
            aria-label="Zoom out"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#E1E8EF]/85 transition hover:bg-[#252D35] hover:text-[#559CFF]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[44px] text-center font-mono-math text-[10.5px] text-[#8E9BA8]">
            {Math.round(camera.scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => handleZoomBy(1.22)}
            aria-label="Zoom in"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#E1E8EF]/85 transition hover:bg-[#252D35] hover:text-[#559CFF]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <div className="mx-0.5 h-4 w-px bg-[#53616E]/40" />
          <button
            type="button"
            onClick={handleFitAll}
            aria-label="Fit full constellation"
            title="Fit full constellation"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#E1E8EF]/85 transition hover:bg-[#252D35] hover:text-[#559CFF]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset view"
            className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 font-mono-math text-[10px] uppercase tracking-[0.1em] text-[#E1E8EF]/90 transition hover:bg-[#252D35] hover:text-[#FF5F05]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Slender edge detail shelf */}
      {selectedNode && (
        <aside
          data-hud
          aria-label={`Details for ${selectedNode.title}`}
          className="subtle-scroll fixed right-3 bottom-28 z-40 max-h-[60vh] w-[calc(100vw-24px)] max-w-[340px] overflow-y-auto rounded-[16px] border border-[#53616E]/65 bg-[#161B21]/95 p-4 text-[#E1E8EF] shadow-[0_24px_60px_rgba(0,0,0,0.74)] backdrop-blur-md sm:right-4 sm:bottom-16 sm:max-h-[72vh]"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-mono-math text-[9.5px] uppercase tracking-[0.18em] text-[#559CFF]">
                {THEMES.find((t) => t.id === selectedNode.theme)?.label ??
                  (selectedNode.theme === "center"
                    ? "Centerpiece"
                    : "Core Philosophy")}
              </span>
              <h2 className="mt-1 font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-[#E1E8EF]">
                {selectedNode.title}
              </h2>
              {selectedNode.subtitle && (
                <p className="mt-0.5 text-xs text-[#8E9BA8]">
                  {selectedNode.subtitle}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close detail panel"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#53616E]/45 text-[#E1E8EF]/80 transition hover:border-[#559CFF] hover:text-[#559CFF]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {selectedNode.image && (
            <div className="mt-3 h-36 w-full overflow-hidden rounded-[10px] border border-[#53616E]/40 bg-[#121619]">
              <img
                src={selectedNode.image}
                alt={selectedNode.imageAlt ?? selectedNode.title}
                className="h-full w-full object-cover"
                style={{ objectPosition: selectedNode.imagePosition ?? "50% 45%" }}
              />
            </div>
          )}

          <p className="mt-3 text-[13px] leading-relaxed text-[#E1E8EF]/88">
            {selectedNode.description}
          </p>

          {selectedNode.details && selectedNode.details.length > 0 && (
            <ul className="mt-3 space-y-1.5 border-t border-[#53616E]/30 pt-3 text-xs text-[#E1E8EF]/86">
              {selectedNode.details.map((d, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#FF5F05]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          )}

          {(() => {
            const adj = Array.from(neighbors.get(selectedNode.id) ?? [])
              .map((id) => nodeMap.get(id))
              .filter(Boolean) as VisionNode[];
            if (adj.length === 0) return null;
            return (
              <div className="mt-3.5 border-t border-[#53616E]/30 pt-3">
                <span className="font-mono-math text-[9.5px] uppercase tracking-[0.16em] text-[#8E9BA8]">
                  Connected Nodes
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {adj.slice(0, 6).map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => focusNode(n)}
                      className="rounded-full border border-[#53616E]/45 bg-[#252D35]/60 px-2.5 py-1 text-[11px] text-[#E1E8EF]/90 transition hover:border-[#559CFF] hover:text-[#559CFF]"
                    >
                      {n.label ?? n.title}
                    </button>
                  ))}
                </div>
              </div>
            );
          })()}

          {selectedNode.creditKey && creditMap.get(selectedNode.creditKey) && (
            <p className="mt-3 border-t border-[#53616E]/25 pt-2.5 font-mono-math text-[9.5px] text-[#8E9BA8]">
              Photo: {creditMap.get(selectedNode.creditKey)?.artist} (
              {creditMap.get(selectedNode.creditKey)?.license})
            </p>
          )}
        </aside>
      )}

      <IndexOverlay
        open={indexOpen}
        onClose={() => setIndexOpen(false)}
        onSelectNode={focusNode}
      />
    </div>
  );
}
