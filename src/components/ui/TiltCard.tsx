'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { MOTION_EASE } from '@/lib/animations';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  hoverScale?: number;
  hoverLift?: number;
}

const SPRING_CONFIG = {
  stiffness: 260,
  damping: 24,
  mass: 0.5,
} as const;

/**
 * GPU-accelerated 3D tilt + subtle pointer highlight wrapper for desktop fine pointers.
 * Uses Framer Motion values to avoid React re-renders during pointer movement.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 3.2,
  hoverScale = 1.008,
  hoverLift = -4,
}: TiltCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const pointerX = useMotionValue(-999);
  const pointerY = useMotionValue(-999);
  const smoothRotateX = useSpring(rotateX, SPRING_CONFIG);
  const smoothRotateY = useSpring(rotateY, SPRING_CONFIG);
  const spotlightBackground = useMotionTemplate`radial-gradient(420px circle at ${pointerX}px ${pointerY}px, var(--color-glow), transparent 72%)`;

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const update = () => setCanTilt(finePointer.matches && !prefersReducedMotion);
    update();
    finePointer.addEventListener('change', update);
    return () => finePointer.removeEventListener('change', update);
  }, [prefersReducedMotion]);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (!canTilt || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = event.clientX - rect.left;
      const relY = event.clientY - rect.top;
      pointerX.set(relX);
      pointerY.set(relY);

      const xPct = relX / rect.width - 0.5;
      const yPct = relY / rect.height - 0.5;

      rotateY.set(xPct * maxTilt * 2);
      rotateX.set(-yPct * maxTilt * 2);
    },
    [canTilt, maxTilt, pointerX, pointerY, rotateX, rotateY]
  );

  const handleMouseLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  if (!canTilt) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: hoverLift, scale: hoverScale }}
      transition={{ duration: 0.28, ease: MOTION_EASE }}
      style={{
        transformPerspective: 1100,
        rotateX: smoothRotateX,
        rotateY: smoothRotateY,
        transformStyle: 'preserve-3d',
      }}
      className={`relative ${className}`}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBackground }}
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
    </motion.div>
  );
}
