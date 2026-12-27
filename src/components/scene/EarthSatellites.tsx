import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { SatelliteCategoryId, SatelliteLayerState } from '../../data/earthExplorer';
import { useI18n } from '../../i18n';
import { useSceneRegistry } from './registry';
import { HubbleModel, TiangongModel } from './stationModels';
import { IssGlbModel } from './IssGlbModel';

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

interface OrbiterProps {
  id: string;
  labelKey: string;
  orbitRadius: number;
  inclinationDeg: number;
  periodSec: number;
  phase: number;
  labelColor: string;
  showLabel: boolean;
  modelScale?: number;
  /** Half-extent of the model in model units, for camera framing. */
  extentUnits: number;
  detailMode: boolean;
  /** Focused in Detailed Mode: orbit pauses and the model slowly turns. */
  focused: boolean;
  /** Stations study mode: parked at the centre as a turntable subject. */
  stationary?: boolean;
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
  modelScale = 1.6,
  extentUnits,
  detailMode,
  focused,
  stationary = false,
  onSelect,
  children,
}: OrbiterProps) {
  const { t } = useI18n();
  const registry = useSceneRegistry();
  const carrierRef = useRef<THREE.Group>(null);
  const modelRef = useRef<THREE.Group>(null);
  const angleRef = useRef(phase);
  const radiusRef = useRef(orbitRadius);
  const [hovered, setHovered] = useState(false);
  // Shift the label inward when the model nears a screen edge so it
  // never clips off-screen on narrow portrait viewports.
  const [labelShift, setLabelShift] = useState(0);
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const projected = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    modelRef.current?.traverse((object) => {
      if ((object as THREE.Mesh).isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    if (!focused && !stationary) {
      angleRef.current += ((Math.PI * 2) / periodSec) * dt;
    }
    radiusRef.current = THREE.MathUtils.damp(radiusRef.current, orbitRadius, 2.2, dt);
    const angle = angleRef.current;
    const radius = radiusRef.current;
    if (carrierRef.current) {
      if (stationary) {
        carrierRef.current.position.set(0, 0, 0);
        carrierRef.current.rotation.y = 0.35;
      } else {
        carrierRef.current.position.set(
          Math.cos(angle) * radius,
          0,
          -Math.sin(angle) * radius,
        );
        // Truss cross-track, modules along the velocity direction.
        carrierRef.current.rotation.y = angle + Math.PI / 2;
      }
      carrierRef.current.getWorldPosition(worldPos);
      // Publish live position for the camera rig.
      const earth = registry.current.earth;
      let entry = registry.current.stations[id];
      if (!entry) {
        entry = { position: new THREE.Vector3(), radius: 0.1 };
        registry.current.stations[id] = entry;
      }
      entry.position.copy(worldPos);
      entry.radius = extentUnits * modelScale * Math.max(earth?.radius ?? 0.95, 0.001);
      projected.copy(worldPos).project(state.camera);
      const shift = projected.x > 0.6 ? -1 : projected.x < -0.6 ? 1 : 0;
      setLabelShift((prev) => (prev === shift ? prev : shift));
    }
    if (modelRef.current) {
      // Ease to a fixed three-quarter showcase yaw while focused (an
      // endless spin periodically turned the wings edge-on / off-frame),
      // and back to flight attitude when released.
      if (stationary) {
        // Slow turntable so every side can be studied.
        modelRef.current.rotation.y += dt * 0.22;
        return;
      }
      const targetYaw = focused ? 0.55 : 0;
      let deltaYaw = targetYaw - modelRef.current.rotation.y;
      while (deltaYaw > Math.PI) deltaYaw -= Math.PI * 2;
      while (deltaYaw < -Math.PI) deltaYaw += Math.PI * 2;
      modelRef.current.rotation.y += deltaYaw * Math.min(1, dt * 2.4);
    }
  });

  return (
    <group rotation={[stationary ? 0 : inclinationDeg * DEG, 0, 0]}>
      {!stationary && <OrbitRing radius={orbitRadius} color={labelColor} opacity={detailMode ? 0.3 : 0.4} />}
      <group ref={carrierRef}>
        <group ref={modelRef} scale={modelScale}>
          {children}
        </group>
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
          <sphereGeometry args={[detailMode ? 0.34 : 0.2, 12, 8]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {(showLabel || hovered) && !focused && !stationary && (
          <Html
            position={[0, detailMode ? 0.38 : 0.3, 0]}
            center
            zIndexRange={[20, 0]}
            style={{ pointerEvents: 'none' }}
          >
            <div
              className="planet-tag"
              style={{ transform: `translateX(${labelShift * 62}%)` }}
            >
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
  detailMode: boolean;
  /** Stations study mode: only the selected station, parked at centre. */
  stationsOnly?: boolean;
  focusedStationId: string | null;
  onSelectSatellite: (id: string) => void;
}

/**
 * Human-made satellites around Earth. Orbit heights and model sizes are
 * exaggerated for the educational scene scale; the ISS live panel shows the
 * real numbers. In Detailed Mode the named stations fly a little higher so
 * their larger models clear the cutaway Earth.
 */
export function EarthSatellites({
  visible,
  layers,
  showLabels,
  detailMode,
  stationsOnly = false,
  focusedStationId,
  onSelectSatellite,
}: EarthSatellitesProps) {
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
      {(layers.stations || stationsOnly) && (
        <>
          {(!stationsOnly || focusedStationId === 'iss') && (
          <Orbiter
            id="iss"
            labelKey="earth.issShort"
            orbitRadius={detailMode ? 1.34 : 1.26}
            inclinationDeg={51.6}
            periodSec={55}
            phase={0.6}
            labelColor="#fbbf24"
            showLabel={showLabels}
            modelScale={1.65}
            extentUnits={0.32}
            detailMode={detailMode}
            focused={focusedStationId === 'iss'}
            stationary={stationsOnly}
            onSelect={onSelectSatellite}
          >
            <IssGlbModel />
          </Orbiter>
          )}
          {(!stationsOnly || focusedStationId === 'tiangong') && (
          <Orbiter
            id="tiangong"
            labelKey="earth.tiangongShort"
            orbitRadius={detailMode ? 1.47 : 1.38}
            inclinationDeg={41.5}
            periodSec={68}
            phase={3.4}
            labelColor="#f59e0b"
            showLabel={showLabels}
            modelScale={1.6}
            extentUnits={0.25}
            detailMode={detailMode}
            focused={focusedStationId === 'tiangong'}
            stationary={stationsOnly}
            onSelect={onSelectSatellite}
          >
            <TiangongModel />
          </Orbiter>
          )}
        </>
      )}

      {(layers.telescopes || stationsOnly) && (!stationsOnly || focusedStationId === 'hubble') && (
        <Orbiter
          id="hubble"
          labelKey="earth.hubbleShort"
          orbitRadius={detailMode ? 1.6 : 1.52}
          inclinationDeg={28.5}
          periodSec={80}
          phase={5.1}
          labelColor="#c4b5fd"
          showLabel={showLabels}
          modelScale={1.7}
          extentUnits={0.13}
          detailMode={detailMode}
          focused={focusedStationId === 'hubble'}
            stationary={stationsOnly}
          onSelect={onSelectSatellite}
        >
          <HubbleModel />
        </Orbiter>
      )}

      {!stationsOnly && layers.navigation && <OrbitRing radius={2.25} color="#34d399" opacity={0.22} inclinationDeg={55} />}
      {!stationsOnly && layers.weather && <OrbitRing radius={3.35} color="#38bdf8" opacity={0.3} />}
      {!stationsOnly && layers.communications && <OrbitRing radius={1.3} color="#f472b6" opacity={0.16} inclinationDeg={53} />}
      {!stationsOnly && layers.observation && <OrbitRing radius={1.42} color="#a3e635" opacity={0.18} inclinationDeg={82} />}

      {!stationsOnly && SHELLS.filter((shell) => layers[shell.category]).map((shell) => (
        <SatelliteShell key={shell.category} config={shell} />
      ))}
    </group>
  );
}
