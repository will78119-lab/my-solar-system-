import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { SatelliteCategoryId, SatelliteLayerState } from '../../data/earthExplorer';
import { useI18n } from '../../i18n';
import { useSceneRegistry } from './registry';

const DEG = Math.PI / 180;

/** Deterministic pseudo-random generator so shells look the same every visit. */
function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function OrbitRing({
  radius,
  color,
  opacity = 0.35,
  inclinationDeg = 0,
  nodeDeg = 0,
}: {
  radius: number;
  color: string;
  opacity?: number;
  inclinationDeg?: number;
  nodeDeg?: number;
}) {
  const positions = useMemo(() => {
    const segments = 160;
    const array = new Float32Array(segments * 3);
    for (let i = 0; i < segments; i += 1) {
      const angle = (i / segments) * Math.PI * 2;
      array[i * 3] = Math.cos(angle) * radius;
      array[i * 3 + 1] = 0;
      array[i * 3 + 2] = -Math.sin(angle) * radius;
    }
    return array;
  }, [radius]);

  return (
    <group rotation={[inclinationDeg * DEG, nodeDeg * DEG, 0]}>
      <lineLoop frustumCulled={false} renderOrder={3}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color={color}
          transparent
          opacity={opacity}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineLoop>
    </group>
  );
}

interface ShellConfig {
  category: SatelliteCategoryId;
  count: number;
  radius: number;
  color: string;
  size: number;
  inclinationDeg: number;
  spreadDeg: number;
  speed: number;
  seed: number;
  /** GEO-style: points evenly spaced on one equatorial ring. */
  ring?: boolean;
}

const SHELLS: ShellConfig[] = [
  // Starlink-like LEO shell (sample of the real thousands)
  { category: 'communications', count: 260, radius: 1.3, color: '#f9a8d4', size: 0.011, inclinationDeg: 53, spreadDeg: 38, speed: 0.05, seed: 7 },
  // GPS MEO constellation sample
  { category: 'navigation', count: 24, radius: 2.25, color: '#6ee7b7', size: 0.02, inclinationDeg: 55, spreadDeg: 8, speed: 0.016, seed: 11 },
  // Weather GEO ring
  { category: 'weather', count: 9, radius: 3.35, color: '#7dd3fc', size: 0.024, inclinationDeg: 0, spreadDeg: 0, speed: 0.004, seed: 13, ring: true },
  // Earth-observation LEO sample
  { category: 'observation', count: 42, radius: 1.42, color: '#bef264', size: 0.014, inclinationDeg: 82, spreadDeg: 14, speed: 0.042, seed: 17 },
];

function SatelliteShell({ config }: { config: ShellConfig }) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const points = useMemo(() => {
    const random = seededRandom(config.seed);
    const result: THREE.Vector3[] = [];
    for (let i = 0; i < config.count; i += 1) {
      const angle = config.ring
        ? (i / config.count) * Math.PI * 2
        : random() * Math.PI * 2;
      const inclination = (config.inclinationDeg + (random() - 0.5) * config.spreadDeg) * DEG;
      const node = random() * Math.PI * 2;
      const radius = config.radius * (config.ring ? 1 : 0.985 + random() * 0.03);
      const point = new THREE.Vector3(Math.cos(angle) * radius, 0, -Math.sin(angle) * radius);
      point.applyAxisAngle(new THREE.Vector3(1, 0, 0), inclination);
      point.applyAxisAngle(new THREE.Vector3(0, 1, 0), node);
      result.push(point);
    }
    return result;
  }, [config]);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const matrix = new THREE.Matrix4();
    points.forEach((point, index) => {
      matrix.makeTranslation(point.x, point.y, point.z);
      mesh.setMatrixAt(index, matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [points]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += config.speed * Math.min(delta, 0.1);
    }
  });

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, config.count]}
        frustumCulled={false}
        renderOrder={4}
      >
        <sphereGeometry args={[config.size, 8, 6]} />
        <meshBasicMaterial color={config.color} toneMapped={false} transparent opacity={0.92} />
      </instancedMesh>
    </group>
  );
}

function SolarPanel({ position, size, color = '#2f5fd0' }: { position: [number, number, number]; size: [number, number, number]; color?: string }) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.55} emissive={color} emissiveIntensity={0.18} />
    </mesh>
  );
}

function IssModel() {
  return (
    <group>
      {/* Main truss */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.008, 0.008, 0.42, 8]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.4} metalness={0.7} />
      </mesh>
      {/* Solar array wings */}
      <SolarPanel position={[-0.17, 0, 0.045]} size={[0.13, 0.004, 0.07]} />
      <SolarPanel position={[-0.17, 0, -0.045]} size={[0.13, 0.004, 0.07]} />
      <SolarPanel position={[0.17, 0, 0.045]} size={[0.13, 0.004, 0.07]} />
      <SolarPanel position={[0.17, 0, -0.045]} size={[0.13, 0.004, 0.07]} />
      {/* Radiators */}
      <SolarPanel position={[-0.055, 0.028, 0]} size={[0.07, 0.003, 0.035]} color="#e8edf5" />
      <SolarPanel position={[0.055, -0.028, 0]} size={[0.07, 0.003, 0.035]} color="#e8edf5" />
      {/* Pressurised modules */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.16, 14]} />
        <meshStandardMaterial color="#e5e9f0" roughness={0.35} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.06, 12]} />
        <meshStandardMaterial color="#d6c9a8" roughness={0.45} metalness={0.3} />
      </mesh>
      <mesh position={[0.035, 0.01, 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.013, 0.013, 0.07, 12]} />
        <meshStandardMaterial color="#cfd8e3" roughness={0.4} metalness={0.35} />
      </mesh>
      {/* Docked capsule */}
      <mesh position={[0, 0.012, -0.1]}>
        <coneGeometry args={[0.014, 0.035, 12]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.3} metalness={0.25} />
      </mesh>
    </group>
  );
}

function TiangongModel() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.019, 0.019, 0.13, 14]} />
        <meshStandardMaterial color="#e8e2d4" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0.045, 0, 0.03]} rotation={[0, 0.5, Math.PI / 2]}>
        <cylinderGeometry args={[0.014, 0.014, 0.09, 12]} />
        <meshStandardMaterial color="#d9d2c0" roughness={0.45} metalness={0.3} />
      </mesh>
      <mesh position={[-0.045, 0, 0.03]} rotation={[0, -0.5, Math.PI / 2]}>
        <cylinderGeometry args={[0.014, 0.014, 0.09, 12]} />
        <meshStandardMaterial color="#d9d2c0" roughness={0.45} metalness={0.3} />
      </mesh>
      <SolarPanel position={[-0.13, 0, 0]} size={[0.11, 0.004, 0.045]} color="#b45309" />
      <SolarPanel position={[0.13, 0, 0]} size={[0.11, 0.004, 0.045]} color="#b45309" />
    </group>
  );
}

function HubbleModel() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.016, 0.019, 0.11, 14]} />
        <meshStandardMaterial color="#c9cedb" roughness={0.35} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.065]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.025, 14]} />
        <meshStandardMaterial color="#9aa5ba" roughness={0.4} metalness={0.5} />
      </mesh>
      <SolarPanel position={[-0.065, 0, 0]} size={[0.09, 0.003, 0.04]} color="#7c5cd6" />
      <SolarPanel position={[0.065, 0, 0]} size={[0.09, 0.003, 0.04]} color="#7c5cd6" />
    </group>
  );
}

interface OrbiterProps {
  id: string;
  labelKey: string;
  orbitRadius: number;
  inclinationDeg: number;
  periodSec: number;
  phase: number;
  labelColor: string;
  showLabel: boolean;
  onSelect: (id: string) => void;
  children: React.ReactNode;
}

function Orbiter({
  id,
  labelKey,
  orbitRadius,
  inclinationDeg,
  periodSec,
  phase,
  labelColor,
  showLabel,
  onSelect,
  children,
}: OrbiterProps) {
  const { t } = useI18n();
  const carrierRef = useRef<THREE.Group>(null);
  const angleRef = useRef(phase);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    angleRef.current += ((Math.PI * 2) / periodSec) * Math.min(delta, 0.1);
    const angle = angleRef.current;
    if (carrierRef.current) {
      carrierRef.current.position.set(
        Math.cos(angle) * orbitRadius,
        0,
        -Math.sin(angle) * orbitRadius,
      );
      carrierRef.current.rotation.y = angle;
    }
  });

  return (
    <group rotation={[inclinationDeg * DEG, 0, 0]}>
      <OrbitRing radius={orbitRadius} color={labelColor} opacity={0.4} />
      <group ref={carrierRef}>
        {children}
        <mesh
          onPointerOver={(event) => {
            event.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'auto';
          }}
          onClick={(event) => {
            event.stopPropagation();
            document.body.style.cursor = 'auto';
            onSelect(id);
          }}
        >
          <sphereGeometry args={[0.16, 12, 8]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {(showLabel || hovered) && (
          <Html position={[0, 0.14, 0]} center zIndexRange={[30, 0]} style={{ pointerEvents: 'none' }}>
            <div className="planet-tag">
              <span className="planet-tag-dot" style={{ background: labelColor }} />
              <span className="planet-tag-name">{t(labelKey, undefined, { digits: false })}</span>
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

interface EarthSatellitesProps {
  visible: boolean;
  layers: SatelliteLayerState;
  showLabels: boolean;
  onSelectSatellite: (id: string) => void;
}

/**
 * Human-made satellites around Earth. Orbit heights and model sizes are
 * exaggerated for the educational scene scale; the ISS live panel in the
 * Earth Explorer shows the real numbers.
 */
export function EarthSatellites({ visible, layers, showLabels, onSelectSatellite }: EarthSatellitesProps) {
  const registry = useSceneRegistry();
  const rootRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const earth = registry.current.earth;
    if (!rootRef.current || !earth) return;
    rootRef.current.position.copy(earth.position);
    rootRef.current.scale.setScalar(Math.max(earth.radius, 0.001));
  });

  if (!visible) return null;

  return (
    <group ref={rootRef}>
      {layers.stations && (
        <>
          <Orbiter
            id="iss"
            labelKey="earth.issShort"
            orbitRadius={1.24}
            inclinationDeg={51.6}
            periodSec={55}
            phase={0.6}
            labelColor="#fbbf24"
            showLabel={showLabels}
            onSelect={onSelectSatellite}
          >
            <IssModel />
          </Orbiter>
          <Orbiter
            id="tiangong"
            labelKey="earth.tiangongShort"
            orbitRadius={1.34}
            inclinationDeg={41.5}
            periodSec={68}
            phase={3.4}
            labelColor="#f59e0b"
            showLabel={showLabels}
            onSelect={onSelectSatellite}
          >
            <TiangongModel />
          </Orbiter>
        </>
      )}

      {layers.telescopes && (
        <Orbiter
          id="hubble"
          labelKey="earth.hubbleShort"
          orbitRadius={1.48}
          inclinationDeg={28.5}
          periodSec={80}
          phase={5.1}
          labelColor="#c4b5fd"
          showLabel={showLabels}
          onSelect={onSelectSatellite}
        >
          <HubbleModel />
        </Orbiter>
      )}

      {layers.navigation && <OrbitRing radius={2.25} color="#34d399" opacity={0.22} inclinationDeg={55} />}
      {layers.weather && <OrbitRing radius={3.35} color="#38bdf8" opacity={0.3} />}
      {layers.communications && <OrbitRing radius={1.3} color="#f472b6" opacity={0.16} inclinationDeg={53} />}
      {layers.observation && <OrbitRing radius={1.42} color="#a3e635" opacity={0.18} inclinationDeg={82} />}

      {SHELLS.filter((shell) => layers[shell.category]).map((shell) => (
        <SatelliteShell key={shell.category} config={shell} />
      ))}
    </group>
  );
}
