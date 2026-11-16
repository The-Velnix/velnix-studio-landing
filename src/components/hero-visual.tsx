import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

export function HeroVisual() {
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 120, damping: 24 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const layerShiftX = useTransform(springX, [-0.5, 0.5], [-18, 18]);
  const layerShiftY = useTransform(springY, [-0.5, 0.5], [-14, 14]);
  const deepShiftX = useTransform(springX, [-0.5, 0.5], [14, -14]);
  const deepShiftY = useTransform(springY, [-0.5, 0.5], [12, -12]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
      className="relative mx-auto flex h-[380px] w-full max-w-[540px] items-center justify-center sm:h-[440px] lg:h-[520px] [perspective:1200px]"
    >
      {/* Ambient Brand Lighting Field */}
      <div className="pointer-events-none absolute -left-8 top-6 h-64 w-64 rounded-full bg-[#1A0285]/65 blur-[90px]" />
      <div className="pointer-events-none absolute -right-4 bottom-6 h-64 w-64 rounded-full bg-[#1F727E]/45 blur-[90px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#359CBB]/25 blur-[70px]" />

      {/* 3D Tilt Stage */}
      <motion.div
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative flex h-full w-full items-center justify-center"
      >
        {/* Back Isometric Orbital Ring */}
        <motion.div
          style={reduce ? undefined : { x: deepShiftX, y: deepShiftY }}
          className="absolute flex h-[310px] w-[310px] items-center justify-center rounded-full border border-white/[0.08] sm:h-[380px] sm:w-[380px] lg:h-[430px] lg:w-[430px]"
        >
          <div
            className="absolute inset-0 rounded-full border border-dashed border-[#359CBB]/30"
            style={{ animation: reduce ? "none" : "hero-orbit 70s linear infinite" }}
          >
            <span className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#00FFC6] shadow-[0_0_16px_#00FFC6]" />
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#359CBB]" />
          </div>

          <div
            className="absolute inset-8 rounded-full border border-[#1A0285]/70 sm:inset-11"
            style={{ animation: reduce ? "none" : "hero-orbit-reverse 95s linear infinite" }}
          >
            <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#46D1BF] shadow-[0_0_12px_#46D1BF]" />
          </div>
        </motion.div>

        {/* Connected Systems Vector Matrix */}
        <svg
          viewBox="0 0 400 400"
          className="pointer-events-none absolute h-[320px] w-[320px] sm:h-[400px] sm:w-[400px]"
          fill="none"
        >
          <defs>
            <linearGradient id="velnixEdgeA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1A0285" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#359CBB" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00FFC6" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="velnixEdgeB" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#46D1BF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#1A0285" stopOpacity="0.7" />
            </linearGradient>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00FFC6" stopOpacity="0.35" />
              <stop offset="55%" stopColor="#1F727E" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#1A0285" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="200" cy="200" r="140" fill="url(#coreGlow)" />

          {/* Architectural Grid Spokes */}
          <path
            d="M200 40 L338 120 L338 280 L200 360 L62 280 L62 120 Z"
            stroke="url(#velnixEdgeA)"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
          <path
            d="M200 84 L300 142 L300 258 L200 316 L100 258 L100 142 Z"
            stroke="url(#velnixEdgeB)"
            strokeWidth="1"
            strokeOpacity="0.45"
          />

          {/* Flowing Signal Paths */}
          <path
            d="M62 120 C 130 140, 150 180, 200 200 C 250 220, 270 260, 338 280"
            stroke="#46D1BF"
            strokeWidth="1.2"
            strokeDasharray="5 7"
            style={{ animation: reduce ? "none" : "flow-dash 2.8s linear infinite" }}
          />
          <path
            d="M338 120 C 270 140, 250 180, 200 200 C 150 220, 130 260, 62 280"
            stroke="#359CBB"
            strokeWidth="1.2"
            strokeDasharray="4 8"
            style={{ animation: reduce ? "none" : "flow-dash 3.4s linear infinite reverse" }}
          />

          {/* Vertices */}
          {[
            [200, 40],
            [338, 120],
            [338, 280],
            [200, 360],
            [62, 280],
            [62, 120],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="5" fill="#080B12" stroke="#46D1BF" strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r="2" fill="#00FFC6" />
            </g>
          ))}
        </svg>

        {/* Central Glassmorphic Brand Prism */}
        <motion.div
          style={reduce ? undefined : { x: layerShiftX, y: layerShiftY }}
          className="relative z-10 flex h-44 w-44 flex-col items-center justify-center rounded-3xl border border-white/15 bg-gradient-to-br from-[#1A0285]/80 via-[#101722]/90 to-[#1F727E]/75 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:h-52 sm:w-52"
        >
          <div className="absolute inset-0 rounded-3xl border border-white/[0.06] bg-[radial-gradient(circle_at_25%_20%,rgba(0,255,198,0.16),transparent_60%)]" />
          <div className="relative flex flex-col items-center gap-3 text-center">
            <img
              src="/velnix-mark-light.png"
              alt=""
              className="h-12 w-auto opacity-95 drop-shadow-[0_6px_18px_rgba(0,255,198,0.25)] sm:h-14"
            />
            <div className="space-y-1">
              <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#00FFC6]">
                Core Engine
              </p>
              <p className="font-display text-xs font-semibold tracking-wider text-[#F5F7FA]">
                STRATEGY &rarr; PROD
              </p>
            </div>
          </div>
        </motion.div>

        {/* Floating Depth Nodes */}
        <motion.div
          style={reduce ? undefined : { x: layerShiftX, y: layerShiftY }}
          className="absolute left-2 top-8 z-20 rounded-2xl border border-white/12 bg-[#101722]/85 px-3.5 py-2.5 shadow-xl backdrop-blur-xl sm:left-4 sm:top-10"
        >
          <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-[#46D1BF]">
            01 // Architecture
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#F5F7FA]">Web, Mobile &amp; Cloud</p>
        </motion.div>

        <motion.div
          style={reduce ? undefined : { x: deepShiftX, y: deepShiftY }}
          className="absolute bottom-10 right-2 z-20 rounded-2xl border border-white/12 bg-[#101722]/85 px-3.5 py-2.5 shadow-xl backdrop-blur-xl sm:bottom-12 sm:right-4"
        >
          <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-[#00FFC6]">
            02 // Intelligence
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#F5F7FA]">Grounded AI &amp; Automation</p>
        </motion.div>

        <motion.div
          style={reduce ? undefined : { x: layerShiftX, y: deepShiftY }}
          className="hidden sm:flex absolute right-4 top-14 z-20 items-center gap-2 rounded-full border border-white/12 bg-[#080B12]/90 px-3 py-1.5 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#00FFC6] animate-pulse" />
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A6B0BD]">
            Systems Ready
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
