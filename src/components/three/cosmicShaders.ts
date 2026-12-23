import * as THREE from 'three';

export function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export const STAR_VERTEX_SHADER = `
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aOpacity;

  uniform float uTime;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = color;
    float twinkle = 0.78 + 0.22 * sin(uTime * aSpeed + aPhase);
    vAlpha = aOpacity * twinkle;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (16.0 / max(-mvPosition.z, 1.0)), 1.0, 26.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const STAR_FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    float core = exp(-dist * 10.0);
    float halo = exp(-dist * 4.5) * 0.26;
    float edgeFade = smoothstep(0.5, 0.16, dist);
    float alpha = (core + halo) * edgeFade * vAlpha;

    gl_FragColor = vec4(vColor, alpha);
  }
`;

export const SHOOTING_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const SHOOTING_FRAGMENT_SHADER = `
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    float tail = pow(clamp(vUv.x, 0.0, 1.0), 3.4);
    float verticalMask = 1.0 - abs(vUv.y - 0.5) * 2.0;
    verticalMask = pow(clamp(verticalMask, 0.0, 1.0), 2.2);
    float alpha = tail * verticalMask * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export const NEBULA_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const NEBULA_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uScroll;
  uniform float uAspect;
  uniform vec2 uPointer;

  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));

    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm4(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      value += amp * noise2(p);
      p = rot * p * 2.05 + vec2(17.1, 31.7);
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 centered = (vUv - 0.5) * vec2(min(uAspect, 2.2), 1.0);
    vec2 travel = vec2(sin(uScroll * 3.14159) * 0.28, -uScroll * 1.45);
    vec2 coord = centered * 1.65 + travel - uPointer * 0.035;
    vec2 slowDrift = vec2(uTime * 0.0055, -uTime * 0.0035);

    // Domain-warped cosmic nebula billows & dark interstellar dust rifts
    float warpA = fbm4(coord + slowDrift);
    float warpB = fbm4(coord * 1.45 - slowDrift * 0.7 + vec2(warpA * 1.65, -warpA * 0.9));
    float cloudDensity = fbm4(coord * 1.9 + vec2(warpB * 1.5, warpA * 1.2));
    float dustRift = fbm4(coord * 3.1 - vec2(warpB * 1.1, warpA * 1.35) + vec2(5.2, 2.8));

    // Carve wide dark spaces (70% deep space) with muted blue clouds (25%) & subtle cyan ridges (5%)
    float emission = smoothstep(0.40, 0.84, cloudDensity) * smoothstep(0.32, 0.76, 1.0 - dustRift * 0.90);
    float filament = pow(smoothstep(0.60, 0.90, warpB) * smoothstep(0.38, 0.82, 1.0 - dustRift), 1.65);

    // Section-aware cosmic progression without abrupt brightness shifts
    float heroWeight = 1.0 - smoothstep(0.0, 0.30, uScroll);
    float projectWeight = exp(-pow((uScroll - 0.52) / 0.22, 2.0));
    float contactWeight = smoothstep(0.74, 1.0, uScroll);
    float sectionBoost = 0.58 + 0.28 * clamp(heroWeight + projectWeight * 0.35 + contactWeight * 0.65, 0.0, 1.0);

    // Darker center pocket for hero typography contrast + soft outer diffusion (no bright side patches)
    float centerDist = length(centered * vec2(0.85, 1.0));
    float centerVignette = 0.42 + 0.58 * smoothstep(0.16, 0.78, centerDist);
    float edgeSoftFalloff = 1.0 - smoothstep(0.75, 1.35, centerDist) * 0.32;

    // Color-graded cosmic palette: #050914 -> #091426 -> #10243B -> #183653 -> #294B6A -> #426784 -> #6B9DB8
    vec3 deepSpace = vec3(0.020, 0.035, 0.078);
    vec3 midnightNavy = vec3(0.035, 0.078, 0.149);
    vec3 darkOcean = vec3(0.063, 0.141, 0.231);
    vec3 mutedCosmic = vec3(0.094, 0.212, 0.325);
    vec3 steelBlue = vec3(0.161, 0.294, 0.416);
    vec3 atmosphericBlue = vec3(0.259, 0.404, 0.518);
    vec3 subtleCyan = vec3(0.420, 0.616, 0.722);

    vec3 color = mix(deepSpace, midnightNavy, smoothstep(0.26, 0.56, cloudDensity));
    color = mix(color, darkOcean, smoothstep(0.42, 0.72, cloudDensity));
    color = mix(color, mutedCosmic, clamp(emission * 0.92, 0.0, 1.0));
    color = mix(color, steelBlue, smoothstep(0.42, 0.85, emission) * 0.72);
    color += atmosphericBlue * smoothstep(0.55, 0.90, emission) * 0.28;
    color += subtleCyan * filament * 0.34;

    float alpha = clamp((emission * 0.50 + filament * 0.26) * sectionBoost * centerVignette * edgeSoftFalloff, 0.0, 0.64);
    gl_FragColor = vec4(color, alpha);
  }
`;

export interface StarLayerConfig {
  count: number;
  zMin: number;
  zMax: number;
  sizeMin: number;
  sizeMax: number;
  opacityMin: number;
  opacityMax: number;
  speedMin: number;
  speedMax: number;
  galaxyBandRatio: number;
  avoidCenter?: boolean;
  milkyWayCore?: boolean;
  seed: number;
}

export function buildStarLayerGeometry(config: StarLayerConfig, isDark: boolean): THREE.BufferGeometry {
  const rand = createSeededRandom(config.seed);
  const positions = new Float32Array(config.count * 3);
  const colors = new Float32Array(config.count * 3);
  const sizes = new Float32Array(config.count);
  const phases = new Float32Array(config.count);
  const speeds = new Float32Array(config.count);
  const opacities = new Float32Array(config.count);

  const darkPalette = [
    new THREE.Color('#f1f5f9'),
    new THREE.Color('#dbe7f3'),
    new THREE.Color('#b8cfe0'),
    new THREE.Color('#6B9DB8'),
    new THREE.Color('#426784'),
    new THREE.Color('#e8dec8'),
  ];

  const lightPalette = [
    new THREE.Color('#506738'),
    new THREE.Color('#658147'),
    new THREE.Color('#7e9b5e'),
  ];

  const spreadX = 25;
  const spreadY = 16;

  for (let i = 0; i < config.count; i += 1) {
    const i3 = i * 3;
    let x = (rand() - 0.5) * spreadX;
    let y = (rand() - 0.5) * spreadY;

    if (config.milkyWayCore || rand() < config.galaxyBandRatio) {
      const bandT = (rand() - 0.5) * 26;
      const waveOffset = Math.sin(bandT * 0.28) * 0.9;
      const scatter = ((rand() + rand() + rand()) / 3 - 0.5) * (config.milkyWayCore ? 3.9 : 5.2);
      x = bandT + scatter * 0.45;
      y = bandT * -0.45 + waveOffset + scatter;
    }

    if (config.avoidCenter && Math.abs(x) < 3.6 && Math.abs(y) < 2.2) {
      x += x >= 0 ? 3.8 : -3.8;
    }

    const z = config.zMin + rand() * (config.zMax - config.zMin);
    positions[i3] = x;
    positions[i3 + 1] = y;
    positions[i3 + 2] = z;

    const palette = isDark ? darkPalette : lightPalette;
    let colorIndex = 0;
    if (isDark) {
      const roll = rand();
      colorIndex =
        roll < 0.34
          ? 0
          : roll < 0.60
            ? 1
            : roll < 0.76
              ? 2
              : roll < 0.86
                ? 3
                : roll < 0.94
                  ? 4
                  : 5;
    } else {
      colorIndex = Math.floor(rand() * palette.length);
    }

    const color = palette[colorIndex];
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;

    const sizeT = Math.pow(rand(), 1.85);
    sizes[i] = config.sizeMin + sizeT * (config.sizeMax - config.sizeMin);
    phases[i] = rand() * Math.PI * 2;
    speeds[i] = config.speedMin + rand() * (config.speedMax - config.speedMin);
    opacities[i] = config.opacityMin + rand() * (config.opacityMax - config.opacityMin);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  geometry.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
  geometry.setAttribute('aOpacity', new THREE.BufferAttribute(opacities, 1));
  return geometry;
}
