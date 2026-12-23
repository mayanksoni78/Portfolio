'use client';

import React, { useSyncExternalStore } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import { useTheme } from 'next-themes';
import FloatingShapes from './FloatingShapes';
import ForestBackdrop from './ForestBackdrop';

const emptySubscribe = () => () => {};

export default function Scene() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { theme, resolvedTheme } = useTheme();
  const isDark = (resolvedTheme ?? theme ?? 'light') === 'dark';

  if (!mounted) return null;

  // Light Mode: Sunlit Nature / Forest backdrop with botanical silhouettes & falling leaves
  if (!isDark) {
    return <ForestBackdrop />;
  }

  // Dark Mode: Deep-space photographic blue-cyan Nebula + Spiral Galaxies + Milky Way
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden select-none"
    >
      {/* Interactive WebGL Nebula, Spiral Galaxies, Milky Way, Stars & Shooting Stars */}
      <Canvas
        camera={{ position: [0, 0, 5], fov: 48 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <FloatingShapes />
        <Preload all />
      </Canvas>
    </div>
  );
}
