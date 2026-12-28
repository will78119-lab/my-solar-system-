import * as THREE from 'three';
import { PLANET_ORDER, type PlanetId } from '../../data/solarSystem';
import type { QualityTier } from './quality';

export interface PlanetTextureSet {
  map: THREE.Texture;
  bumpMap: THREE.Texture;
  roughnessMap?: THREE.Texture;
  cloudMap?: THREE.Texture;
  nightMap?: THREE.Texture;
}

export interface SceneTextureAssets {
  planets: Partial<Record<PlanetId, PlanetTextureSet>>;
  moonMap: THREE.Texture;
  moonBump: THREE.Texture;
  saturnRingMap: THREE.Texture;
  failed: string[];
  usedRealTextures: boolean;
}

// Mercury/Venus/Mars intentionally absent: William's GLB models are the only
// rendering of those planets (v2.9), no old texture sphere anywhere.
const TEXTURE_FILES = {
  earth: '2k_earth_daymap.jpg',
  earthClouds: '2k_earth_clouds.jpg',
  earthNight: '2k_earth_nightmap.jpg',
  jupiter: '4k_jupiter.webp',
  saturn: '4k_saturn.webp',
  uranus: '2k_uranus.webp',
  neptune: '2k_neptune.webp',
  saturnRing: '4k_saturn_ring_alpha.webp',
  moon: '4k_moon.webp',
} as const;

const TEXTURE_BASE = `${(import.meta.env.BASE_URL || '/').replace(/\/?$/, '/')}textures/`;

// ---------------------------------------------------------------------------
// Basic helpers
// ---------------------------------------------------------------------------

function createCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function getContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('2D canvas context is unavailable');
  return ctx;
}

function loadImage(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function drawImageToCanvas(
  img: CanvasImageSource,
  width: number,
  height: number,
): HTMLCanvasElement {
  const canvas = createCanvas(width, height);
  const ctx = getContext(canvas);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, width, height);
  return canvas;
}

function canvasTexture(
  canvas: HTMLCanvasElement,
  options: {
    srgb?: boolean;
    repeatX?: boolean;
    repeatY?: boolean;
    mipmaps?: boolean;
  } = {},
): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = options.srgb === false ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  texture.wrapS = options.repeatX === false ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  texture.wrapT = options.repeatY === false ? THREE.ClampToEdgeWrapping : THREE.ClampToEdgeWrapping;
  texture.anisotropy = 8;
  texture.generateMipmaps = options.mipmaps !== false;
  texture.minFilter = options.mipmaps === false ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function hash2(x: number, y: number, seed: number): number {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

function valueNoise(x: number, y: number, px: number, py: number, seed: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const wx0 = ((x0 % px) + px) % px;
  const wy0 = ((y0 % py) + py) % py;
  const wx1 = (wx0 + 1) % px;
  const wy1 = (wy0 + 1) % py;
  const a = hash2(wx0, wy0, seed);
  const b = hash2(wx1, wy0, seed);
  const c = hash2(wx0, wy1, seed);
  const d = hash2(wx1, wy1, seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

function fbm(
  u: number,
  v: number,
  freqX: number,
  freqY: number,
  octaves: number,
  seed: number,
  gain = 0.5,
): number {
  let amplitude = 1;
  let sum = 0;
  let norm = 0;
  let px = Math.max(1, Math.round(freqX));
  let py = Math.max(1, Math.round(freqY));
  for (let i = 0; i < octaves; i += 1) {
    sum += amplitude * valueNoise(u * px, v * py, px, py, seed + i * 37);
    norm += amplitude;
    amplitude *= gain;
    px *= 2;
    py *= 2;
  }
  return sum / norm;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function palette(stops: Array<[number, [number, number, number]]>, t: number): [number, number, number] {
  if (t <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i += 1) {
    const [p0, c0] = stops[i - 1];
    const [p1, c1] = stops[i];
    if (t <= p1) {
      const k = (t - p0) / (p1 - p0);
      return [lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k), lerp(c0[2], c1[2], k)];
    }
  }
  return stops[stops.length - 1][1];
}

// ---------------------------------------------------------------------------
// Texture processing (downscale + derived maps)
// ---------------------------------------------------------------------------

function deriveBumpMap(
  source: HTMLCanvasElement,
  width: number,
  height: number,
  contrast: number,
): HTMLCanvasElement {
  const scaled = drawImageToCanvas(source, width, height);
  const ctx = getContext(scaled);
  const image = ctx.getImageData(0, 0, width, height);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const lum = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
    const value = Math.max(0, Math.min(255, 128 + (lum - 128) * contrast));
    d[i] = value;
    d[i + 1] = value;
    d[i + 2] = value;
    d[i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return scaled;
}

function deriveEarthBump(dayCanvas: HTMLCanvasElement, width: number, height: number): HTMLCanvasElement {
  const scaled = drawImageToCanvas(dayCanvas, width, height);
  const ctx = getContext(scaled);
  const image = ctx.getImageData(0, 0, width, height);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const luminance = r * 0.299 + g * 0.587 + b * 0.114;
    const ocean = b > r * 1.12 && b > g * 1.03;
    const value = ocean ? 110 : Math.max(0, Math.min(255, 128 + (luminance - 120) * 1.15));
    d[i] = value;
    d[i + 1] = value;
    d[i + 2] = value;
  }
  ctx.putImageData(image, 0, 0);
  return scaled;
}

function deriveEarthRoughness(dayCanvas: HTMLCanvasElement, width: number, height: number): HTMLCanvasElement {
  const scaled = drawImageToCanvas(dayCanvas, width, height);
  const ctx = getContext(scaled);
  const image = ctx.getImageData(0, 0, width, height);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const luminance = r * 0.299 + g * 0.587 + b * 0.114;
    const ocean = b > r * 1.12 && b > g * 1.03;
    const ice = luminance > 190 && Math.abs(r - b) < 42;
    const roughness = ocean ? 0.2 : ice ? 0.55 : 0.9;
    const value = Math.round(roughness * 255);
    d[i] = value;
    d[i + 1] = value;
    d[i + 2] = value;
  }
  ctx.putImageData(image, 0, 0);
  return scaled;
}

function processCloudMap(img: HTMLImageElement, width: number, height: number): HTMLCanvasElement {
  const scaled = drawImageToCanvas(img, width, height);
  const ctx = getContext(scaled);
  const image = ctx.getImageData(0, 0, width, height);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const lum = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255;
    // The source cloud map is white clouds on black, with a few grey cloud tops.
    const alpha = smoothstep(0.07, 0.62, lum);
    d[i] = 246;
    d[i + 1] = 250;
    d[i + 2] = 255;
    d[i + 3] = Math.round(alpha * 255);
  }
  ctx.putImageData(image, 0, 0);
  return scaled;
}

function processNightMap(img: HTMLImageElement, width: number, height: number): HTMLCanvasElement {
  const scaled = drawImageToCanvas(img, width, height);
  const ctx = getContext(scaled);
  const image = ctx.getImageData(0, 0, width, height);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const boost = 1.35;
    d[i] = Math.min(255, d[i] * boost + 18);
    d[i + 1] = Math.min(255, d[i + 1] * boost + 12);
    d[i + 2] = Math.min(255, d[i + 2] * boost + 4);
  }
  ctx.putImageData(image, 0, 0);
  return scaled;
}

// ---------------------------------------------------------------------------
// Procedural fallbacks (used if a texture file cannot be loaded)
// ---------------------------------------------------------------------------

const FALLBACK_PALETTES: Record<PlanetId, Array<[number, [number, number, number]]>> = {
  mercury: [
    [0, [52, 48, 45]],
    [0.45, [112, 106, 99]],
    [0.75, [158, 150, 141]],
    [1, [205, 197, 186]],
  ],
  venus: [
    [0, [132, 88, 35]],
    [0.4, [202, 152, 76]],
    [0.7, [235, 197, 124]],
    [1, [252, 233, 188]],
  ],
  earth: [
    [0, [5, 24, 62]],
    [0.46, [10, 56, 112]],
    [0.52, [28, 96, 144]],
    [0.56, [62, 112, 60]],
    [0.72, [128, 112, 76]],
    [0.9, [198, 190, 172]],
    [1, [244, 248, 252]],
  ],
  mars: [
    [0, [82, 34, 20]],
    [0.35, [142, 64, 36]],
    [0.65, [190, 96, 56]],
    [0.85, [224, 136, 88]],
    [1, [242, 202, 170]],
  ],
  jupiter: [
    [0, [96, 54, 30]],
    [0.3, [158, 94, 52]],
    [0.5, [214, 166, 112]],
    [0.68, [244, 228, 198]],
    [0.84, [190, 116, 70]],
    [1, [112, 66, 42]],
  ],
  saturn: [
    [0, [152, 124, 76]],
    [0.35, [208, 178, 120]],
    [0.6, [236, 214, 164]],
    [0.82, [248, 234, 198]],
    [1, [186, 154, 104]],
  ],
  uranus: [
    [0, [104, 168, 178]],
    [0.4, [144, 208, 212]],
    [0.7, [184, 232, 232]],
    [1, [220, 248, 246]],
  ],
  neptune: [
    [0, [16, 38, 112]],
    [0.4, [32, 72, 178]],
    [0.7, [66, 112, 218]],
    [1, [140, 178, 246]],
  ],
};

export function createFallbackPlanetCanvas(
  id: PlanetId | 'moon',
  width: number,
  height: number,
): HTMLCanvasElement {
  const canvas = createCanvas(width, height);
  const ctx = getContext(canvas);
  const image = ctx.createImageData(width, height);
  const d = image.data;
  const seed = id === 'moon' ? 7 : 12 + PLANET_ORDER.indexOf(id) * 19;
  const stops =
    id === 'moon'
      ? FALLBACK_PALETTES.mercury
      : FALLBACK_PALETTES[id];
  const gas = id === 'jupiter' || id === 'saturn' || id === 'uranus' || id === 'neptune';
  const earth = id === 'earth';

  for (let y = 0; y < height; y += 1) {
    const v = y / height;
    const lat = (v - 0.5) * 2;
    for (let x = 0; x < width; x += 1) {
      const u = x / width;
      const warp = fbm(u, v, 3, 2, 4, seed + 3) - 0.5;
      let t: number;
      if (gas) {
        const bands = fbm(u + warp * 0.05, v, 2, 16, 5, seed);
        t = clamp01(0.5 + Math.sin(v * 2 * Math.PI * (id === 'jupiter' ? 9 : 6)) * 0.24 + (bands - 0.5) * 0.65);
        if (id === 'jupiter') {
          const du = ((u - 0.64 + 1.5) % 1) - 0.5;
          const dv = v - 0.63;
          const spot = (du * du) / (0.085 * 0.085) + (dv * dv) / (0.055 * 0.055);
          t = lerp(t, 0.88, smoothstep(1.15, 0.45, spot) * 0.85);
        }
      } else if (earth) {
        const continents = fbm(u + warp * 0.16, v + warp * 0.05, 5, 3, 6, seed, 0.52);
        t = clamp01((continents - 0.34) * 1.9);
        const polar = smoothstep(0.82, 0.94, Math.abs(lat) + (fbm(u, v, 6, 4, 3, seed + 5) - 0.5) * 0.12);
        t = lerp(t, 1, polar);
      } else {
        const n = fbm(u + warp * 0.12, v + warp * 0.06, 5, 4, 6, seed, 0.55);
        t = clamp01(n * 1.25 - 0.1);
        const polar = smoothstep(0.86, 0.96, Math.abs(lat) + (fbm(u, v, 5, 4, 3, seed + 9) - 0.5) * 0.1);
        if (id === 'mars' || id === 'mercury') t = lerp(t, id === 'mars' ? 0.94 : 0.86, polar);
      }
      const [r, g, b] = palette(stops, t);
      const i = (y * width + x) * 4;
      const grain = (hash2(x, y, seed + 77) - 0.5) * 10;
      d[i] = clamp01((r + grain) / 255) * 255;
      d[i + 1] = clamp01((g + grain) / 255) * 255;
      d[i + 2] = clamp01((b + grain) / 255) * 255;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);

  if (id === 'mercury' || id === 'moon' || id === 'mars') {
    const rng = mulberry32(seed + 41);
    const craterCount = Math.round((width * height) / 2300);
    for (let i = 0; i < craterCount; i += 1) {
      const cx = rng() * width;
      const cy = (0.08 + rng() * 0.84) * height;
      const lat = (0.5 - cy / height) * Math.PI;
      const stretch = 1 / Math.max(0.25, Math.cos(lat));
      const radius = 1.5 + Math.pow(rng(), 2.4) * (width / 75);
      const gradient = ctx.createRadialGradient(0, 0, radius * 0.1, 0, 0, radius);
      const strength = id === 'mars' ? 0.18 : 0.3;
      gradient.addColorStop(0, `rgba(18,15,13,${strength})`);
      gradient.addColorStop(0.62, `rgba(24,20,17,${strength * 0.72})`);
      gradient.addColorStop(0.82, `rgba(245,236,220,${strength * 0.78})`);
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(stretch, 1);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  return canvas;
}

function createFallbackCloudCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = createCanvas(width, height);
  const ctx = getContext(canvas);
  const image = ctx.createImageData(width, height);
  const d = image.data;
  for (let y = 0; y < height; y += 1) {
    const v = y / height;
    for (let x = 0; x < width; x += 1) {
      const u = x / width;
      const warp = fbm(u, v, 3, 2, 3, 301) - 0.5;
      const cloud = fbm(u + warp * 0.15, v + warp * 0.05, 6, 3, 5, 307, 0.55);
      const alpha = smoothstep(0.55, 0.74, cloud) * 0.85;
      const i = (y * width + x) * 4;
      d[i] = 246;
      d[i + 1] = 250;
      d[i + 2] = 255;
      d[i + 3] = Math.round(alpha * 255);
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

// ---------------------------------------------------------------------------
// Rings and glow textures
// ---------------------------------------------------------------------------

function createProceduralRingTexture(kind: 'saturn' | 'jupiter' | 'uranus' | 'neptune'): HTMLCanvasElement {
  const width = 1024;
  const height = 8;
  const canvas = createCanvas(width, height);
  const ctx = getContext(canvas);
  const image = ctx.createImageData(width, height);
  const d = image.data;

  const narrowRings =
    kind === 'uranus'
      ? [
          [0.05, 0.016, 0.75],
          [0.13, 0.03, 0.42],
          [0.22, 0.018, 0.55],
          [0.3, 0.022, 0.48],
          [0.39, 0.036, 0.7],
          [0.48, 0.028, 0.6],
          [0.58, 0.034, 0.78],
          [0.68, 0.024, 0.5],
          [0.79, 0.036, 0.82],
          [0.93, 0.06, 0.95],
        ]
      : kind === 'neptune'
        ? [
            [0.06, 0.035, 0.35],
            [0.18, 0.03, 0.3],
            [0.33, 0.04, 0.5],
            [0.52, 0.028, 0.35],
            [0.62, 0.04, 0.5],
            [0.88, 0.03, 0.96],
          ]
        : [];

  for (let x = 0; x < width; x += 1) {
    const t = x / (width - 1);
    let r = 0;
    let g = 0;
    let b = 0;
    let a = 0;

    if (kind === 'saturn') {
      const noise = fbm(t, 0.4, 8, 1, 6, 503, 0.62);
      const fine = fbm(t, 0.7, 40, 1, 4, 509);
      const bands = 0.48 + 0.36 * Math.sin(t * 34 + noise * 6) + (noise - 0.5) * 0.75 + (fine - 0.5) * 0.25;
      a = clamp01(bands * 1.3);
      // Cassini division around 70% of the ring radius, plus a thin Encke-like gap.
      const cassini = 1 - (smoothstep(0.675, 0.69, t) * (1 - smoothstep(0.735, 0.75, t)));
      const encke = 1 - (smoothstep(0.9, 0.906, t) * (1 - smoothstep(0.915, 0.922, t)));
      const innerFade = smoothstep(0.0, 0.08, t);
      const outerFade = 1 - smoothstep(0.975, 1.0, t);
      a *= cassini * encke * innerFade * outerFade * 0.92;
      const shade = 0.8 + noise * 0.35;
      r = 226 * shade;
      g = 205 * shade;
      b = 164 * shade;
    } else if (kind === 'jupiter') {
      const noise = fbm(t, 0.2, 6, 1, 4, 521);
      a = (0.08 + 0.3 * smoothstep(0.1, 0.55, t) * (1 - smoothstep(0.75, 1.0, t))) * (0.55 + noise * 0.65);
      r = 176;
      g = 158;
      b = 138;
    } else {
      let shade = 0;
      for (const [center, spread, peak] of narrowRings) {
        const delta = (t - center) / (spread * 0.5);
        const v = Math.exp(-delta * delta * 1.8) * peak;
        a = Math.max(a, v);
        shade += v;
      }
      const base = kind === 'uranus' ? [176, 198, 202] : [126, 158, 232];
      r = base[0];
      g = base[1];
      b = base[2];
      a = Math.min(0.95, a + shade * 0.08);
      if (kind === 'neptune' && t > 0.85) {
        // Bright dust arcs on the Adams ring.
        a *= 0.55 + 0.45 * Math.pow(0.5 + 0.5 * Math.sin(t * 190), 3);
      }
    }

    for (let y = 0; y < height; y += 1) {
      const i = (y * width + x) * 4;
      d[i] = r;
      d[i + 1] = g;
      d[i + 2] = b;
      d[i + 3] = Math.round(clamp01(a) * 255);
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

const ringTextureCache = new Map<string, THREE.CanvasTexture>();

export function getRingTexture(kind: 'saturn' | 'jupiter' | 'uranus' | 'neptune'): THREE.CanvasTexture {
  const cached = ringTextureCache.get(kind);
  if (cached) return cached;
  const texture = canvasTexture(createProceduralRingTexture(kind), {
    repeatX: false,
    repeatY: false,
    mipmaps: true,
  });
  texture.wrapT = THREE.RepeatWrapping;
  ringTextureCache.set(kind, texture);
  return texture;
}

let glowTexture: THREE.CanvasTexture | null = null;

export function getGlowTexture(): THREE.CanvasTexture {
  if (glowTexture) return glowTexture;
  const size = 256;
  const canvas = createCanvas(size, size);
  const ctx = getContext(canvas);
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255, 246, 224, 1)');
  gradient.addColorStop(0.16, 'rgba(255, 222, 150, 0.78)');
  gradient.addColorStop(0.36, 'rgba(255, 160, 64, 0.36)');
  gradient.addColorStop(0.62, 'rgba(255, 104, 28, 0.11)');
  gradient.addColorStop(1, 'rgba(255, 80, 10, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  glowTexture = canvasTexture(canvas, { repeatX: false, repeatY: false, mipmaps: false });
  return glowTexture;
}

// ---------------------------------------------------------------------------
// Sky / nebula
// ---------------------------------------------------------------------------

let nebulaCache: { size: number; texture: THREE.CanvasTexture } | null = null;

export function getNebulaTexture(size = 1024): THREE.CanvasTexture {
  if (nebulaCache && nebulaCache.size === size) return nebulaCache.texture;
  const width = size;
  const height = size / 2;
  const canvas = createCanvas(width, height);
  const ctx = getContext(canvas);
  const image = ctx.createImageData(width, height);
  const d = image.data;

  for (let y = 0; y < height; y += 1) {
    const v = y / height;
    for (let x = 0; x < width; x += 1) {
      const u = x / width;
      // A soft Milky Way band that curves gently across the sky.
      const bandCenter =
        0.5 + 0.115 * Math.sin(u * Math.PI * 2 + 0.65) + 0.035 * Math.sin(u * Math.PI * 4 + 2.0);
      const dist = Math.abs(v - bandCenter);
      const band = Math.exp(-Math.pow(dist / 0.105, 2));
      const broad = Math.exp(-Math.pow(dist / 0.26, 2));

      const n1 = fbm(u, v, 3, 2, 5, 701);
      const n2 = fbm(u + 0.37, v + 0.21, 4, 3, 5, 709);
      const dust = fbm(u, v, 6, 12, 4, 719);
      const swirl = fbm(u + (n1 - 0.5) * 0.12, v + (n2 - 0.5) * 0.1, 5, 4, 5, 727);
      const riftNoise = fbm(u, v, 5, 8, 4, 733);

      let intensity = band * (0.34 + 0.66 * dust) * (0.5 + 0.6 * swirl) + broad * 0.18 * smoothstep(0.48, 0.82, swirl);
      const rift = smoothstep(0.5, 0.72, riftNoise) * band;
      intensity *= 1 - 0.58 * rift;

      const tintA = smoothstep(0.5, 0.84, swirl);
      const tintB = smoothstep(0.48, 0.82, fbm(u + 0.11, v + 0.43, 2, 2, 4, 739));

      const r = 2 + 24 * intensity * (0.5 + 0.85 * n1) + 15 * broad * tintA + 8 * intensity * tintA;
      const g = 3 + 25 * intensity * (0.35 + 0.6 * n2) + 11 * intensity * band + 6 * broad * tintB;
      const b = 11 + 50 * intensity * (0.62 + 0.5 * (1 - n1)) + 28 * tintB * broad + 18 * Math.pow(intensity, 2.1);

      const i = (y * width + x) * 4;
      d[i] = clamp01(r / 255) * 255;
      d[i + 1] = clamp01(g / 255) * 255;
      d[i + 2] = clamp01(b / 255) * 255;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);

  const texture = canvasTexture(canvas, { repeatX: true, repeatY: false });
  nebulaCache = { size, texture };
  return texture;
}

// ---------------------------------------------------------------------------
// Main asset loader
// ---------------------------------------------------------------------------

const assetPromises = new Map<QualityTier, Promise<SceneTextureAssets>>();

export function loadSceneTextures(tier: QualityTier): Promise<SceneTextureAssets> {
  const existing = assetPromises.get(tier);
  if (existing) return existing;
  const promise = buildSceneTextures(tier);
  assetPromises.set(tier, promise);
  return promise;
}

async function buildSceneTextures(tier: QualityTier): Promise<SceneTextureAssets> {
  const mainWidth = tier === 'high' ? 2048 : tier === 'medium' ? 1024 : 512;
  const mainHeight = mainWidth / 2;
  const bumpWidth = tier === 'high' ? 1024 : tier === 'medium' ? 512 : 256;
  const bumpHeight = bumpWidth / 2;
  const detailWidth = tier === 'high' ? 1024 : tier === 'medium' ? 512 : 512;
  const detailHeight = detailWidth / 2;

  const entries = Object.entries(TEXTURE_FILES) as Array<[keyof typeof TEXTURE_FILES, string]>;
  const loaded = await Promise.all(
    entries.map(async ([key, file]) => {
      const url = `${TEXTURE_BASE}${file}`;
      const img = await loadImage(url);
      return [key, img] as const;
    }),
  );
  const images = Object.fromEntries(loaded) as Record<keyof typeof TEXTURE_FILES, HTMLImageElement | null>;
  const failed: string[] = [];

  const planets: Partial<Record<PlanetId, PlanetTextureSet>> = {};

  for (const id of PLANET_ORDER) {
    if (id === 'mercury' || id === 'venus' || id === 'mars') continue;
    const img = images[id as keyof typeof TEXTURE_FILES];
    let dayCanvas: HTMLCanvasElement;
    if (img) {
      dayCanvas = drawImageToCanvas(img, mainWidth, mainHeight);
    } else {
      failed.push(TEXTURE_FILES[id as keyof typeof TEXTURE_FILES]);
      dayCanvas = createFallbackPlanetCanvas(id, mainWidth, mainHeight);
    }

    const map = canvasTexture(dayCanvas);
    const bumpContrast = id === 'jupiter' || id === 'saturn' || id === 'uranus' || id === 'neptune' ? 0.55 : 1.35;
    const bumpCanvas =
      id === 'earth'
        ? deriveEarthBump(dayCanvas, bumpWidth, bumpHeight)
        : deriveBumpMap(dayCanvas, bumpWidth, bumpHeight, bumpContrast);
    const bumpMap = canvasTexture(bumpCanvas, { srgb: false });

    const set: PlanetTextureSet = { map, bumpMap };

    if (id === 'earth') {
      const roughnessCanvas = deriveEarthRoughness(dayCanvas, Math.min(512, bumpWidth), Math.min(512, bumpWidth) / 2);
      set.roughnessMap = canvasTexture(roughnessCanvas, { srgb: false });

      const cloudWidth = detailWidth;
      const cloudHeight = detailHeight;
      const cloudCanvas = images.earthClouds
        ? processCloudMap(images.earthClouds, cloudWidth, cloudHeight)
        : createFallbackCloudCanvas(cloudWidth, cloudHeight);
      set.cloudMap = canvasTexture(cloudCanvas);

      if (images.earthNight) {
        const nightCanvas = processNightMap(images.earthNight, cloudWidth, cloudHeight);
        set.nightMap = canvasTexture(nightCanvas);
      }
    }

    planets[id] = set;
  }

  // Moon surface map, reused and tinted for the other major moons.
  const moonSource = images.moon
    ? drawImageToCanvas(images.moon, detailWidth, detailHeight)
    : createFallbackPlanetCanvas('moon', detailWidth, detailHeight);
  if (!images.moon) failed.push(TEXTURE_FILES.moon);
  const moonMap = canvasTexture(moonSource);
  const moonBump = canvasTexture(
    deriveBumpMap(moonSource, Math.min(512, detailWidth), Math.min(512, detailWidth) / 2, 1.35),
    { srgb: false },
  );

  let saturnRingMap: THREE.CanvasTexture;
  if (images.saturnRing) {
    const ringCanvas = drawImageToCanvas(images.saturnRing, 2048, Math.round((2048 * images.saturnRing.height) / images.saturnRing.width));
    saturnRingMap = canvasTexture(ringCanvas, { repeatX: false, repeatY: false });
    saturnRingMap.wrapT = THREE.RepeatWrapping;
  } else {
    failed.push(TEXTURE_FILES.saturnRing);
    saturnRingMap = getRingTexture('saturn');
  }

  return {
    planets,
    moonMap,
    moonBump,
    saturnRingMap,
    failed,
    usedRealTextures: failed.length < entries.length,
  };
}
