import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { STAR_FRAGMENT, STAR_VERTEX } from './shaders';
import { getNebulaTexture } from './textures';
import type { QualitySettings } from './quality';

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STAR_COLORS = [
  '#ffffff',
  '#dbe9ff',
  '#bcd4ff',
  '#fff1d6',
  '#ffe0b8',
  '#c9ecff',
  '#ffd1c2',
  '#f5f7ff',
];

function buildStars(count: number, quality: QualitySettings) {
  const rng = mulberry32(20261227);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const color = new THREE.Color();
  const galacticNormal = new THREE.Vector3(0.32, 0.9, -0.28).normalize();
  const axis = new THREE.Vector3(0.85, 0.1, 0.46).normalize();

  for (let i = 0; i < count; i += 1) {
    const inBand = rng() < 0.46;
    const direction = new THREE.Vector3();
    if (inBand) {
      const angle = rng() * Math.PI * 2;
      const spread = (rng() + rng() - 1) * 0.24;
      direction.set(Math.cos(angle), spread, Math.sin(angle)).normalize();
      direction.applyAxisAngle(axis, 0.86);
    } else {
      const z = rng() * 2 - 1;
      const angle = rng() * Math.PI * 2;
      const r = Math.sqrt(Math.max(0, 1 - z * z));
      direction.set(r * Math.cos(angle), z, r * Math.sin(angle));
    }
    // Keep stars away from the galactic poles.
    direction.addScaledVector(galacticNormal, 0);
    const radius = 640 + rng() * 260;
    positions[i * 3] = direction.x * radius;
    positions[i * 3 + 1] = direction.y * radius;
    positions[i * 3 + 2] = direction.z * radius;

    const roll = rng();
    const hex =
      roll < 0.48
        ? STAR_COLORS[Math.floor(rng() * 4)]
        : roll < 0.8
          ? STAR_COLORS[Math.floor(rng() * STAR_COLORS.length)]
          : roll < 0.92
            ? '#a9ceff'
            : '#ffc38f';
    color.set(hex);
    const brightness = 0.7 + rng() * 0.45;
    colors[i * 3] = color.r * brightness;
    colors[i * 3 + 1] = color.g * brightness;
    colors[i * 3 + 2] = color.b * brightness;

    const magnitude = rng();
    sizes[i] = 1.1 + Math.pow(magnitude, 5.5) * (quality.tier === 'low' ? 5.5 : 8.2);
    phases[i] = rng();
  }

  return { positions, colors, sizes, phases };
}

export function Background({ quality }: { quality: QualitySettings }) {
  const { camera } = useThree();
  const rigRef = useRef<THREE.Group>(null);
  const skyRef = useRef<THREE.Mesh>(null);

  const nebulaTexture = useMemo(() => {
    const size = quality.tier === 'high' ? 1024 : quality.tier === 'medium' ? 768 : 512;
    return getNebulaTexture(size);
  }, [quality.tier]);

  const starCount = quality.starCount;
  const stars = useMemo(() => buildStars(starCount, quality), [quality, starCount]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
    }),
    [],
  );

  useFrame((state, delta) => {
    if (rigRef.current) rigRef.current.position.copy(camera.position);
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uPixelRatio.value = state.gl.getPixelRatio();
    if (skyRef.current) skyRef.current.rotation.y += delta * 0.0012;
  });

  return (
    <group ref={rigRef}>
      {/* Deep-space nebula dome */}
      <mesh ref={skyRef} scale={1700} renderOrder={-100} frustumCulled={false}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshBasicMaterial
          map={nebulaTexture}
          side={THREE.BackSide}
          depthWrite={false}
          depthTest={false}
          toneMapped={false}
          fog={false}
        />
      </mesh>

      {/* Twinkling starfield */}
      <points renderOrder={-90} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[stars.positions, 3]} />
          <bufferAttribute attach="attributes-aColor" args={[stars.colors, 3]} />
          <bufferAttribute attach="attributes-aSize" args={[stars.sizes, 1]} />
          <bufferAttribute attach="attributes-aPhase" args={[stars.phases, 1]} />
        </bufferGeometry>
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={STAR_VERTEX}
          fragmentShader={STAR_FRAGMENT}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
    </group>
  );
}
