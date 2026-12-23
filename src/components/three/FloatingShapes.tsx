'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';
import { useTheme } from 'next-themes';
import {
  buildStarLayerGeometry,
  createSeededRandom,
  NEBULA_FRAGMENT_SHADER,
  NEBULA_VERTEX_SHADER,
  SHOOTING_FRAGMENT_SHADER,
  SHOOTING_VERTEX_SHADER,
  STAR_FRAGMENT_SHADER,
  STAR_VERTEX_SHADER,
} from './cosmicShaders';

interface ShootingStarState {
  active: boolean;
  progress: number;
  duration: number;
  cooldown: number;
  startX: number;
  startY: number;
  startZ: number;
  dirX: number;
  dirY: number;
  speed: number;
}

export default function FloatingShapes() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { theme, resolvedTheme } = useTheme();
  const isDark = (resolvedTheme ?? theme ?? 'dark') === 'dark';

  const farGroupRef = useRef<THREE.Group>(null);
  const milkyWayGroupRef = useRef<THREE.Group>(null);
  const midGroupRef = useRef<THREE.Group>(null);
  const nearGroupRef = useRef<THREE.Group>(null);
  const nebulaMeshRef = useRef<THREE.Mesh>(null);
  const nebulaMatRef = useRef<THREE.ShaderMaterial>(null);

  const farMatRef = useRef<THREE.ShaderMaterial>(null);
  const milkyMatRef = useRef<THREE.ShaderMaterial>(null);
  const midMatRef = useRef<THREE.ShaderMaterial>(null);
  const nearMatRef = useRef<THREE.ShaderMaterial>(null);

  const shooterARef = useRef<THREE.Mesh>(null);
  const shooterBRef = useRef<THREE.Mesh>(null);
  const shooterMatARef = useRef<THREE.ShaderMaterial>(null);
  const shooterMatBRef = useRef<THREE.ShaderMaterial>(null);

  const smoothScrollRef = useRef(0);
  const randRef = useRef(createSeededRandom(908172));
  const shooterStatesRef = useRef<[ShootingStarState, ShootingStarState]>([
    {
      active: false,
      progress: 0,
      duration: 0.9,
      cooldown: 3.2,
      startX: -6,
      startY: 3.5,
      startZ: -4.5,
      dirX: 1,
      dirY: -0.45,
      speed: 11,
    },
    {
      active: false,
      progress: 0,
      duration: 0.85,
      cooldown: 8.5,
      startX: 4,
      startY: 3.8,
      startZ: -5.2,
      dirX: -0.95,
      dirY: -0.5,
      speed: 12,
    },
  ]);

  const pixelRatio = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;

  const farGeo = useMemo(
    () =>
      buildStarLayerGeometry(
        {
          count: isDark ? 720 : 190,
          zMin: -14,
          zMax: -8,
          sizeMin: 0.6,
          sizeMax: 1.55,
          opacityMin: isDark ? 0.20 : 0.12,
          opacityMax: isDark ? 0.58 : 0.28,
          speedMin: 0.35,
          speedMax: 1.05,
          galaxyBandRatio: 0.25,
          seed: 1011,
        },
        isDark
      ),
    [isDark]
  );

  const milkyWayGeo = useMemo(
    () =>
      buildStarLayerGeometry(
        {
          count: isDark ? 980 : 110,
          zMin: -12,
          zMax: -7.5,
          sizeMin: 0.55,
          sizeMax: 1.8,
          opacityMin: isDark ? 0.18 : 0.08,
          opacityMax: isDark ? 0.56 : 0.22,
          speedMin: 0.4,
          speedMax: 1.25,
          galaxyBandRatio: 1.0,
          milkyWayCore: true,
          seed: 4044,
        },
        isDark
      ),
    [isDark]
  );

  const midGeo = useMemo(
    () =>
      buildStarLayerGeometry(
        {
          count: isDark ? 360 : 95,
          zMin: -7,
          zMax: -3.2,
          sizeMin: 1.2,
          sizeMax: 2.95,
          opacityMin: isDark ? 0.32 : 0.16,
          opacityMax: isDark ? 0.74 : 0.36,
          speedMin: 0.55,
          speedMax: 1.5,
          galaxyBandRatio: 0.32,
          seed: 2022,
        },
        isDark
      ),
    [isDark]
  );

  const nearGeo = useMemo(
    () =>
      buildStarLayerGeometry(
        {
          count: isDark ? 64 : 22,
          zMin: -3.2,
          zMax: -0.9,
          sizeMin: 2.0,
          sizeMax: 4.0,
          opacityMin: isDark ? 0.38 : 0.18,
          opacityMax: isDark ? 0.76 : 0.38,
          speedMin: 0.65,
          speedMax: 1.75,
          galaxyBandRatio: 0.15,
          avoidCenter: true,
          seed: 3033,
        },
        isDark
      ),
    [isDark]
  );

  useEffect(() => {
    return () => {
      farGeo.dispose();
      milkyWayGeo.dispose();
      midGeo.dispose();
      nearGeo.dispose();
    };
  }, [farGeo, milkyWayGeo, midGeo, nearGeo]);

  const starUniformsA = useMemo(() => ({ uTime: { value: 0 }, uPixelRatio: { value: pixelRatio } }), [pixelRatio]);
  const starUniformsMilky = useMemo(() => ({ uTime: { value: 0 }, uPixelRatio: { value: pixelRatio } }), [pixelRatio]);
  const starUniformsB = useMemo(() => ({ uTime: { value: 0 }, uPixelRatio: { value: pixelRatio } }), [pixelRatio]);
  const starUniformsC = useMemo(() => ({ uTime: { value: 0 }, uPixelRatio: { value: pixelRatio } }), [pixelRatio]);

  const nebulaUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uAspect: { value: 1.77 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  const shooterUniformsA = useMemo(
    () => ({
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color('#dbe7f3') },
    }),
    []
  );

  const shooterUniformsB = useMemo(
    () => ({
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color('#6B9DB8') },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    let targetScroll = 0;
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      const scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      targetScroll = THREE.MathUtils.clamp(window.scrollY / scrollable, 0, 1);
    }
    smoothScrollRef.current = prefersReducedMotion
      ? targetScroll
      : THREE.MathUtils.lerp(smoothScrollRef.current, targetScroll, 0.065);
    const s = smoothScrollRef.current;

    if (!prefersReducedMotion) {
      if (farMatRef.current) farMatRef.current.uniforms.uTime.value += dt;
      if (milkyMatRef.current) milkyMatRef.current.uniforms.uTime.value += dt;
      if (midMatRef.current) midMatRef.current.uniforms.uTime.value += dt;
      if (nearMatRef.current) nearMatRef.current.uniforms.uTime.value += dt;
    }

    const ptrX = prefersReducedMotion ? 0 : state.pointer.x;
    const ptrY = prefersReducedMotion ? 0 : state.pointer.y;
    const aspect = state.size.width / Math.max(state.size.height, 1);

    if (nebulaMatRef.current) {
      if (!prefersReducedMotion) nebulaMatRef.current.uniforms.uTime.value += dt;
      nebulaMatRef.current.uniforms.uScroll.value = s;
      nebulaMatRef.current.uniforms.uAspect.value = aspect;
      nebulaMatRef.current.uniforms.uPointer.value.set(
        THREE.MathUtils.lerp(nebulaMatRef.current.uniforms.uPointer.value.x, ptrX, 0.05),
        THREE.MathUtils.lerp(nebulaMatRef.current.uniforms.uPointer.value.y, ptrY, 0.05)
      );
    }
    if (nebulaMeshRef.current) {
      nebulaMeshRef.current.scale.set(Math.max(aspect * 22, 22), 22, 1);
    }

    if (farGroupRef.current) {
      farGroupRef.current.position.x = THREE.MathUtils.lerp(farGroupRef.current.position.x, -ptrX * 0.14, 0.04);
      farGroupRef.current.position.y = THREE.MathUtils.lerp(
        farGroupRef.current.position.y,
        -ptrY * 0.1 + s * 1.6,
        0.04
      );
      if (!prefersReducedMotion) farGroupRef.current.rotation.z += dt * 0.003;
    }

    if (milkyWayGroupRef.current) {
      milkyWayGroupRef.current.position.x = THREE.MathUtils.lerp(
        milkyWayGroupRef.current.position.x,
        -ptrX * 0.2,
        0.04
      );
      milkyWayGroupRef.current.position.y = THREE.MathUtils.lerp(
        milkyWayGroupRef.current.position.y,
        -ptrY * 0.14 + s * 2.2,
        0.04
      );
    }

    if (midGroupRef.current) {
      midGroupRef.current.position.x = THREE.MathUtils.lerp(midGroupRef.current.position.x, -ptrX * 0.34, 0.045);
      midGroupRef.current.position.y = THREE.MathUtils.lerp(
        midGroupRef.current.position.y,
        -ptrY * 0.22 + s * 3.4,
        0.045
      );
      if (!prefersReducedMotion) midGroupRef.current.rotation.z -= dt * 0.005;
    }

    if (nearGroupRef.current) {
      nearGroupRef.current.position.x = THREE.MathUtils.lerp(nearGroupRef.current.position.x, -ptrX * 0.58, 0.05);
      nearGroupRef.current.position.y = THREE.MathUtils.lerp(
        nearGroupRef.current.position.y,
        -ptrY * 0.38 + s * 4.8,
        0.05
      );
    }

    const shooters = [
      { mesh: shooterARef.current, mat: shooterMatARef.current, state: shooterStatesRef.current[0] },
      { mesh: shooterBRef.current, mat: shooterMatBRef.current, state: shooterStatesRef.current[1] },
    ];

    for (const item of shooters) {
      if (!item.mat) continue;
      if (!isDark || prefersReducedMotion) {
        item.mat.uniforms.uOpacity.value = 0;
        continue;
      }

      const sh = item.state;
      if (!sh.active) {
        sh.cooldown -= dt;
        item.mat.uniforms.uOpacity.value = 0;
        if (sh.cooldown <= 0) {
          const r = randRef.current;
          const fromLeft = r() > 0.5;
          sh.active = true;
          sh.progress = 0;
          sh.duration = 0.75 + r() * 0.35;
          sh.startX = fromLeft ? -8 - r() * 4 : 8 + r() * 4;
          sh.startY = 1.6 + r() * 3.2;
          sh.startZ = -4.2 - r() * 2.5;
          const angle = fromLeft ? -0.34 - r() * 0.26 : Math.PI + 0.34 + r() * 0.26;
          sh.dirX = Math.cos(angle);
          sh.dirY = Math.sin(angle);
          sh.speed = 11 + r() * 4;
        }
      } else {
        sh.progress += dt / sh.duration;
        if (sh.progress >= 1) {
          sh.active = false;
          sh.cooldown = 7.5 + randRef.current() * 8.5;
          item.mat.uniforms.uOpacity.value = 0;
        } else if (item.mesh) {
          const dist = sh.progress * sh.speed * sh.duration;
          item.mesh.position.set(sh.startX + sh.dirX * dist, sh.startY + sh.dirY * dist, sh.startZ);
          item.mesh.rotation.z = Math.atan2(sh.dirY, sh.dirX);
          item.mat.uniforms.uOpacity.value = Math.sin(sh.progress * Math.PI) * 0.42;
        }
      }
    }
  });

  const blendingMode = isDark ? THREE.AdditiveBlending : THREE.NormalBlending;

  return (
    <>
      {/* Procedural Deep-Space Blue/Cyan Nebula Sky with Dark Dust Rifts (Dark Mode) */}
      {isDark && (
        <mesh ref={nebulaMeshRef} position={[0, 0, -16]}>
          <planeGeometry args={[1, 1]} />
          <shaderMaterial
            ref={nebulaMatRef}
            vertexShader={NEBULA_VERTEX_SHADER}
            fragmentShader={NEBULA_FRAGMENT_SHADER}
            uniforms={nebulaUniforms}
            transparent
            depthWrite={false}
          />
        </mesh>
      )}

      <group ref={farGroupRef}>
        <points geometry={farGeo}>
          <shaderMaterial
            ref={farMatRef}
            key={isDark ? 'far-dark' : 'far-light'}
            vertexShader={STAR_VERTEX_SHADER}
            fragmentShader={STAR_FRAGMENT_SHADER}
            uniforms={starUniformsA}
            transparent
            depthWrite={false}
            blending={blendingMode}
            vertexColors
          />
        </points>
      </group>

      {/* Cosmic Dust River */}
      <group ref={milkyWayGroupRef}>
        <points geometry={milkyWayGeo}>
          <shaderMaterial
            ref={milkyMatRef}
            key={isDark ? 'milky-dark' : 'milky-light'}
            vertexShader={STAR_VERTEX_SHADER}
            fragmentShader={STAR_FRAGMENT_SHADER}
            uniforms={starUniformsMilky}
            transparent
            depthWrite={false}
            blending={blendingMode}
            vertexColors
          />
        </points>
      </group>

      <group ref={midGroupRef}>
        <points geometry={midGeo}>
          <shaderMaterial
            ref={midMatRef}
            key={isDark ? 'mid-dark' : 'mid-light'}
            vertexShader={STAR_VERTEX_SHADER}
            fragmentShader={STAR_FRAGMENT_SHADER}
            uniforms={starUniformsB}
            transparent
            depthWrite={false}
            blending={blendingMode}
            vertexColors
          />
        </points>
      </group>

      <group ref={nearGroupRef}>
        <points geometry={nearGeo}>
          <shaderMaterial
            ref={nearMatRef}
            key={isDark ? 'near-dark' : 'near-light'}
            vertexShader={STAR_VERTEX_SHADER}
            fragmentShader={STAR_FRAGMENT_SHADER}
            uniforms={starUniformsC}
            transparent
            depthWrite={false}
            blending={blendingMode}
            vertexColors
          />
        </points>
      </group>

      {/* Occasional Subtle Shooting Stars */}
      <mesh ref={shooterARef} position={[0, 10, -5]}>
        <planeGeometry args={[2.1, 0.045]} />
        <shaderMaterial
          ref={shooterMatARef}
          vertexShader={SHOOTING_VERTEX_SHADER}
          fragmentShader={SHOOTING_FRAGMENT_SHADER}
          uniforms={shooterUniformsA}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={shooterBRef} position={[0, 10, -5.5]}>
        <planeGeometry args={[1.8, 0.04]} />
        <shaderMaterial
          ref={shooterMatBRef}
          vertexShader={SHOOTING_VERTEX_SHADER}
          fragmentShader={SHOOTING_FRAGMENT_SHADER}
          uniforms={shooterUniformsB}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  );
}
