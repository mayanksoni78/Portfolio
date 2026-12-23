'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

interface FallingLeaf {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  swayFreq: number;
  swayAmp: number;
  phase: number;
  angle: number;
  spinSpeed: number;
  tumblePhase: number;
  tumbleSpeed: number;
  opacity: number;
  color: string;
}

const LEAF_PALETTE = [
  '#3e572c', // Deep forest green
  '#4f6b3a', // Woodland moss
  '#63804c', // Sage leaf
  '#789660', // Sunlit sage
  '#8ca875', // Pale meadow leaf
  '#8f9b5a', // Warm olive gold
] as const;

interface DistantPineSpec {
  x: number;
  baseY: number;
  height: number;
  width: number;
  opacity: number;
}

const DISTANT_PINES: readonly DistantPineSpec[] = [
  { x: 185, baseY: 765, height: 155, width: 58, opacity: 0.85 },
  { x: 268, baseY: 774, height: 120, width: 46, opacity: 0.7 },
  { x: 405, baseY: 768, height: 132, width: 50, opacity: 0.65 },
  { x: 525, baseY: 746, height: 148, width: 54, opacity: 0.62 },
  { x: 635, baseY: 728, height: 112, width: 44, opacity: 0.52 },
  { x: 740, baseY: 734, height: 126, width: 48, opacity: 0.54 },
  { x: 855, baseY: 750, height: 142, width: 54, opacity: 0.62 },
  { x: 985, baseY: 752, height: 130, width: 48, opacity: 0.68 },
  { x: 1135, baseY: 736, height: 154, width: 58, opacity: 0.76 },
  { x: 1255, baseY: 748, height: 136, width: 50, opacity: 0.84 },
];

function buildOrganicPinePath(x: number, baseY: number, height: number, width: number): string {
  const topY = baseY - height;
  const tiers = [
    { yFrac: 0.25, wFrac: 0.34, dip: 0.06 },
    { yFrac: 0.48, wFrac: 0.58, dip: 0.08 },
    { yFrac: 0.72, wFrac: 0.82, dip: 0.09 },
    { yFrac: 0.96, wFrac: 1.0, dip: 0.05 },
  ];

  let rightSide = `M ${x} ${topY} `;
  let leftSide = '';

  for (const t of tiers) {
    const ty = topY + height * t.yFrac;
    const hw = (width * t.wFrac) / 2;
    const innerX = hw * 0.42;
    const dipY = ty + height * t.dip;

    rightSide += `Q ${x + hw * 0.72} ${ty - height * 0.06}, ${x + hw} ${ty} Q ${x + innerX} ${dipY}, ${x + innerX * 0.55} ${ty + height * 0.03} `;
    leftSide =
      `Q ${x - innerX} ${dipY}, ${x - hw} ${ty} Q ${x - hw * 0.72} ${ty - height * 0.06}, ${x} ${ty - height * 0.16} ` +
      leftSide;
  }

  return `${rightSide} L ${x + 3} ${baseY} L ${x - 3} ${baseY} ${leftSide} Z`;
}

function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function drawNaturalLeaf(
  ctx: CanvasRenderingContext2D,
  size: number,
  color: string,
  opacity: number
) {
  ctx.globalAlpha = opacity;
  ctx.fillStyle = color;

  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(size * 0.52, -size * 0.42, size * 0.48, size * 0.45, 0, size);
  ctx.bezierCurveTo(-size * 0.48, size * 0.45, -size * 0.52, -size * 0.42, 0, -size);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(248, 249, 243, 0.34)';
  ctx.lineWidth = Math.max(0.6, size * 0.065);
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.72);
  ctx.lineTo(0, size * 1.12);
  ctx.stroke();
}

export default function ForestBackdrop() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerWindRef = useRef(0);
  const scrollDeltaRef = useRef(0);

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
    restDelta: 0.0005,
  });

  const farWoodlandY = useTransform(smoothScroll, [0, 1], [0, -38]);
  const midCanopyY = useTransform(smoothScroll, [0, 1], [0, -84]);
  const foregroundFoliageY = useTransform(smoothScroll, [0, 1], [0, -135]);
  const deepGroveY = useTransform(smoothScroll, [0, 1], [115, -55]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rand = createSeededRandom(202612);
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const leafCount = width < 768 ? 10 : 16;
    const leaves: FallingLeaf[] = Array.from({ length: leafCount }, () => ({
      x: rand() * width,
      y: rand() * height,
      size: 6.5 + rand() * 7.5,
      speedY: 14 + rand() * 18,
      speedX: 4 + rand() * 9,
      swayFreq: 0.7 + rand() * 0.9,
      swayAmp: 14 + rand() * 22,
      phase: rand() * Math.PI * 2,
      angle: rand() * Math.PI * 2,
      spinSpeed: (rand() - 0.5) * 0.7,
      tumblePhase: rand() * Math.PI * 2,
      tumbleSpeed: 0.9 + rand() * 1.1,
      opacity: 0.16 + rand() * 0.28,
      color: LEAF_PALETTE[Math.floor(rand() * LEAF_PALETTE.length)],
    }));

    let lastPointerX = width * 0.5;
    let lastScrollY = window.scrollY;

    const handlePointerMove = (e: PointerEvent) => {
      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      pointerWindRef.current = Math.max(-28, Math.min(28, pointerWindRef.current + dx * 0.08));
    };

    const handleScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollDeltaRef.current = Math.max(-35, Math.min(35, scrollDeltaRef.current + dy * 0.06));
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now * 0.001;

      pointerWindRef.current *= 0.94;
      scrollDeltaRef.current *= 0.9;

      ctx.clearRect(0, 0, width, height);

      for (const leaf of leaves) {
        const breeze = Math.sin(elapsed * leaf.swayFreq + leaf.phase) * leaf.swayAmp * dt;
        leaf.x += (leaf.speedX + pointerWindRef.current * 0.75) * dt + breeze;
        leaf.y += leaf.speedY * dt - scrollDeltaRef.current * 0.35 * dt;
        leaf.angle += leaf.spinSpeed * dt + Math.cos(elapsed * 0.9 + leaf.phase) * 0.22 * dt;
        leaf.tumblePhase += leaf.tumbleSpeed * dt;

        if (leaf.y > height + 24) {
          leaf.y = -24;
          leaf.x = rand() * width;
        } else if (leaf.y < -36) {
          leaf.y = height + 20;
        }

        if (leaf.x > width + 24) leaf.x = -20;
        if (leaf.x < -24) leaf.x = width + 20;

        ctx.save();
        ctx.translate(leaf.x, leaf.y);
        ctx.rotate(leaf.angle);
        const scaleX = 0.42 + 0.58 * Math.abs(Math.cos(leaf.tumblePhase));
        ctx.scale(scaleX, 1);
        drawNaturalLeaf(ctx, leaf.size, leaf.color, leaf.opacity);
        ctx.restore();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden select-none"
    >
      {/* Warm Morning Sunlight Wash & Layered Sage Haze */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 18% 8%, rgba(255, 253, 236, 0.92) 0%, rgba(226, 236, 211, 0.34) 46%, transparent 78%), radial-gradient(ellipse 56% 50% at 86% 24%, rgba(190, 212, 166, 0.28) 0%, transparent 74%), radial-gradient(ellipse 60% 48% at 50% 96%, rgba(176, 198, 152, 0.24) 0%, transparent 75%)',
        }}
      />

      {/* Soft Diagonal Filtered Forest Sunlight Shafts */}
      <div
        className="absolute -top-[18%] left-[8%] w-[48vw] max-w-[740px] h-[120vh] rotate-[24deg] opacity-60"
        style={{
          background:
            'linear-gradient(180deg, rgba(255, 253, 240, 0.72) 0%, rgba(235, 242, 222, 0.26) 48%, transparent 82%)',
          animation: prefersReducedMotion ? 'none' : 'sunlightBreathe 16s ease-in-out infinite',
        }}
      />
      <div
        className="absolute -top-[22%] right-[14%] w-[32vw] max-w-[520px] h-[115vh] -rotate-[18deg] opacity-45"
        style={{
          background:
            'linear-gradient(180deg, rgba(255, 252, 234, 0.62) 0%, rgba(212, 226, 192, 0.2) 50%, transparent 82%)',
          animation: prefersReducedMotion ? 'none' : 'sunlightBreathe 22s ease-in-out infinite reverse',
        }}
      />

      {/* Layer 1: Far Misty Meadow Valley & Multi-Tiered Evergreen Skyline (Spring Smooth Parallax) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: farWoodlandY }}
        className="absolute inset-0 will-change-transform"
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="farMeadowGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6f8c58" stopOpacity="0.11" />
              <stop offset="65%" stopColor="#7f9b67" stopOpacity="0.065" />
              <stop offset="100%" stopColor="#f8f9f3" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="midGroveGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3e592d" stopOpacity="0.115" />
              <stop offset="60%" stopColor="#4f6c3a" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#5f7d47" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Distant rolling horizon mist */}
          <path
            d="M0 900 L0 760 Q180 726 360 758 Q560 792 735 740 Q915 692 1105 746 Q1285 788 1440 742 L1440 900 Z"
            fill="url(#farMeadowGrad)"
          />

          {/* Tiered organic conifers spanning left, middle vista & right */}
          {DISTANT_PINES.map((pine) => (
            <path
              key={`${pine.x}-${pine.height}`}
              d={buildOrganicPinePath(pine.x, pine.baseY, pine.height, pine.width)}
              fill="url(#farMeadowGrad)"
              opacity={pine.opacity}
            />
          ))}
        </svg>
      </motion.div>

      {/* Layer 2: Structured Midground Woodland Birch & Foliage Canopy (Smooth Spring Parallax) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: midCanopyY }}
        className="absolute inset-0 will-change-transform"
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full"
        >
          {/* Left Grove Structured Trees */}
          <g fill="#425d30" opacity="0.105">
            <path d="M46 900 L54 185 Q58 115 88 58 Q70 132 72 215 L80 900 Z" />
            <path d="M62 365 C106 318, 152 288, 206 276 C158 298, 114 334, 68 386 Z" />
            <path d="M58 262 C24 218, -6 196, -24 190 C-2 204, 28 232, 62 280 Z" />
            <path d="M138 900 L144 300 Q148 242 172 192 Q156 258 158 320 L166 900 Z" />
            <path d="M150 432 C192 390, 236 372, 278 368 C236 382, 194 406, 154 452 Z" />
            {/* Organic Leafy Canopy Clusters (Left) */}
            <ellipse cx="96" cy="145" rx="68" ry="44" opacity="0.55" />
            <ellipse cx="164" cy="188" rx="54" ry="36" opacity="0.45" />
            <ellipse cx="212" cy="272" rx="46" ry="28" opacity="0.42" />
            <ellipse cx="258" cy="364" rx="42" ry="24" opacity="0.38" />
          </g>

          {/* Mid-Field Slender Birch Trees (softly bridging center landscape) */}
          <g fill="#53703d" opacity="0.068">
            <path d="M340 900 L345 255 Q348 196 368 148 Q356 212 358 275 L364 900 Z" />
            <path d="M352 392 C386 352, 424 334, 464 328 C426 342, 390 368, 355 410 Z" />
            <ellipse cx="378" cy="196" rx="52" ry="30" opacity="0.52" />
            <ellipse cx="445" cy="324" rx="42" ry="22" opacity="0.42" />

            <path d="M1086 900 L1082 240 Q1080 182 1060 134 Q1072 198 1070 262 L1064 900 Z" />
            <path d="M1072 380 C1038 340, 1002 322, 962 316 C1000 330, 1036 356, 1070 398 Z" />
            <ellipse cx="1050" cy="182" rx="52" ry="30" opacity="0.52" />
            <ellipse cx="982" cy="312" rx="40" ry="22" opacity="0.42" />
          </g>

          {/* Right Grove Structured Trees */}
          <g fill="#425d30" opacity="0.105">
            <path d="M1376 900 L1368 175 Q1364 108 1334 52 Q1352 126 1350 205 L1342 900 Z" />
            <path d="M1356 348 C1310 302, 1264 274, 1210 264 C1258 284, 1304 318, 1352 368 Z" />
            <path d="M1288 900 L1282 320 Q1278 262 1254 210 Q1270 278 1268 342 L1260 900 Z" />
            <path d="M1274 468 C1232 428, 1188 412, 1146 408 C1188 422, 1230 444, 1270 488 Z" />
            {/* Organic Leafy Canopy Clusters (Right) */}
            <ellipse cx="1328" cy="138" rx="68" ry="44" opacity="0.55" />
            <ellipse cx="1256" cy="202" rx="54" ry="36" opacity="0.45" />
            <ellipse cx="1210" cy="266" rx="46" ry="28" opacity="0.42" />
            <ellipse cx="1164" cy="404" rx="42" ry="24" opacity="0.38" />
          </g>
        </svg>

        {/* Top-Left & Top-Right Hanging Botanical Branches */}
        <svg
          viewBox="0 0 420 420"
          className="absolute -top-6 -left-6 w-56 sm:w-72 md:w-96 h-auto text-[#364f27] opacity-[0.13] origin-top-left"
          style={{
            animation: prefersReducedMotion ? 'none' : 'branchSwayA 12s ease-in-out infinite',
          }}
          fill="currentColor"
        >
          <path d="M-10 24 C85 52, 168 104, 248 182 C264 198, 282 212, 296 220 C276 214, 256 202, 238 186 C158 114, 78 66, -10 38 Z" />
          <path d="M98 78 C142 56, 186 46, 228 48 C184 56, 142 68, 106 86 Z" />
          <path d="M148 114 C124 156, 114 202, 118 248 C120 200, 132 156, 156 120 Z" />
          <path d="M174 58 C202 36, 232 34, 246 46 C228 60, 198 66, 174 58 Z" />
          <path d="M214 54 C244 40, 272 44, 284 58 C264 68, 234 68, 214 54 Z" />
          <path d="M146 98 C176 74, 208 72, 224 84 C202 98, 172 104, 146 98 Z" />
          <path d="M204 148 C236 126, 268 126, 284 140 C262 154, 230 158, 204 148 Z" />
          <path d="M254 192 C286 174, 318 178, 332 192 C308 204, 276 204, 254 192 Z" />
          <path d="M120 172 C92 198, 86 228, 98 244 C114 226, 124 196, 120 172 Z" />
          <path d="M128 136 C96 154, 80 182, 86 200 C108 186, 124 162, 128 136 Z" />
          <path d="M58 62 C36 92, 34 124, 48 140 C62 120, 66 88, 58 62 Z" />
          <path d="M196 184 C178 214, 180 246, 194 260 C206 238, 206 206, 196 184 Z" />
        </svg>

        <svg
          viewBox="0 0 420 420"
          className="absolute -top-6 -right-6 w-52 sm:w-68 md:w-88 h-auto text-[#364f27] opacity-[0.12] origin-top-right -scale-x-100"
          style={{
            animation: prefersReducedMotion ? 'none' : 'branchSwayB 14s ease-in-out infinite',
          }}
          fill="currentColor"
        >
          <path d="M-10 30 C76 58, 152 106, 230 176 C248 192, 266 204, 282 212 C262 206, 242 194, 222 178 C144 114, 70 70, -10 42 Z" />
          <path d="M88 76 C132 54, 178 46, 218 50 C176 56, 134 68, 96 84 Z" />
          <path d="M156 122 C134 164, 124 206, 128 248 C130 202, 142 162, 164 128 Z" />
          <path d="M168 58 C196 36, 226 36, 240 48 C222 62, 192 66, 168 58 Z" />
          <path d="M214 60 C244 46, 272 50, 284 64 C264 74, 234 72, 214 60 Z" />
          <path d="M202 146 C234 126, 264 128, 280 142 C258 154, 226 156, 202 146 Z" />
          <path d="M250 188 C282 172, 312 176, 326 190 C302 200, 272 200, 250 188 Z" />
          <path d="M132 178 C106 204, 102 234, 114 248 C128 230, 136 202, 132 178 Z" />
          <path d="M72 72 C48 102, 46 132, 60 146 C74 126, 78 96, 72 72 Z" />
        </svg>

        {/* Subtle Center Sky Botanical Sprigs */}
        <svg
          viewBox="0 0 900 180"
          className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-[560px] md:w-[760px] h-auto text-[#4b6636] opacity-[0.06]"
          fill="currentColor"
        >
          <path d="M120 -6 C230 28, 330 42, 430 34 C330 50, 224 38, 110 4 Z" />
          <path d="M780 -6 C670 28, 570 42, 470 34 C570 50, 676 38, 790 4 Z" />
          <path d="M250 24 C272 10, 298 12, 310 24 C294 34, 268 34, 250 24 Z" />
          <path d="M335 34 C358 20, 384 22, 396 34 C380 44, 354 44, 335 34 Z" />
          <path d="M650 24 C628 10, 602 12, 590 24 C606 34, 632 34, 650 24 Z" />
          <path d="M565 34 C542 20, 516 22, 504 34 C520 44, 546 44, 565 34 Z" />
        </svg>
      </motion.div>

      {/* Layer 3: Foreground Soft Translucent Watermark Leaves (Fast Spring Parallax) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: foregroundFoliageY }}
        className="hidden md:block absolute inset-0 text-[#5d7942] will-change-transform"
      >
        <svg
          viewBox="0 0 220 260"
          className="absolute top-[42%] -left-14 w-44 lg:w-56 h-auto opacity-[0.065] blur-[1px] rotate-[18deg]"
          fill="currentColor"
        >
          <path d="M110 12 C164 68, 174 156, 110 246 C46 156, 56 68, 110 12 Z" />
        </svg>
        <svg
          viewBox="0 0 220 260"
          className="absolute top-[28%] -right-14 w-40 lg:w-52 h-auto opacity-[0.06] blur-[1px] -rotate-[22deg]"
          fill="currentColor"
        >
          <path d="M110 12 C164 68, 174 156, 110 246 C46 156, 56 68, 110 12 Z" />
        </svg>
      </motion.div>

      {/* Layer 4: Lower-Page Deep Grove Fern & Foliage Silhouettes Revealing Smoothly on Scroll */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: deepGroveY }}
        className="hidden sm:block absolute inset-0 text-[#354d26] will-change-transform"
      >
        <svg
          viewBox="0 0 320 340"
          className="absolute bottom-[4%] -left-10 w-64 md:w-80 h-auto opacity-[0.095]"
          fill="currentColor"
        >
          <path d="M18 340 C38 240, 88 158, 172 92 C108 164, 62 246, 34 340 Z" />
          <path d="M92 204 C132 178, 174 174, 202 186 C170 202, 128 210, 92 204 Z" />
          <path d="M126 154 C162 126, 200 120, 226 132 C194 148, 156 158, 126 154 Z" />
          <path d="M158 106 C192 78, 226 74, 248 84 C218 100, 186 108, 158 106 Z" />
          <path d="M72 252 C112 232, 154 234, 178 248 C144 260, 104 262, 72 252 Z" />
        </svg>

        <svg
          viewBox="0 0 320 340"
          className="absolute bottom-[10%] -right-10 w-60 md:w-76 h-auto opacity-[0.09] -scale-x-100"
          fill="currentColor"
        >
          <path d="M18 340 C38 240, 88 158, 172 92 C108 164, 62 246, 34 340 Z" />
          <path d="M92 204 C132 178, 174 174, 202 186 C170 202, 128 210, 92 204 Z" />
          <path d="M126 154 C162 126, 200 120, 226 132 C194 148, 156 158, 126 154 Z" />
          <path d="M158 106 C192 78, 226 74, 248 84 C218 100, 186 108, 158 106 Z" />
        </svg>
      </motion.div>

      {/* Center Sunlit Ivory Clearing for Crisp Text Readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 46% at 50% 40%, rgba(248, 249, 243, 0.44) 0%, rgba(245, 247, 240, 0.16) 58%, transparent 100%)',
        }}
      />

      {/* Animated Breeze-Driven Falling Leaves */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
