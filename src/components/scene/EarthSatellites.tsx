import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  ORBIT_CRAFT_BY_ID,
  type SatelliteCategoryId,
  type SatelliteLayerState,
} from '../../data/earthExplorer';
import { visualOrbitRate, type SimClock } from '../../sim/simulation';
import { useIssLive } from '../ui/EarthExplorer';
import type { MutableRefObject } from 'react';
import { useI18n } from '../../i18n';
import { useSceneRegistry } from './registry';
import { HubbleModel, TiangongModel } from './stationModels';
import { IssGlbModel } from './IssGlbModel';
import { GlbModel } from './SpacecraftStage';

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
  periodDays: number;
  seed: number;
  /** GEO-style: points evenly spaced on one equatorial ring. */
  ring?: boolean;
}

const SHELLS: ShellConfig[] = [
  // Starlink-like LEO shell (sample of the real thousands)
  { category: 'communications', count: 260, radius: 1.3, color: '#f9a8d4', size: 0.011, inclinationDeg: 53, spreadDeg: 38, speed: 0.05, periodDays: 0.066, seed: 7 },
  // GPS MEO constellation sample
  { category: 'navigation', count: 24, radius: 2.25, color: '#6ee7b7', size: 0.02, inclinationDeg: 55, spreadDeg: 8, speed: 0.016, periodDays: 0.4986, seed: 11 },
  // Weather GEO ring
  { category: 'weather', count: 9, radius: 3.35, color: '#7dd3fc', size: 0.024, inclinationDeg: 0, spreadDeg: 0, speed: 0.004, periodDays: 0.9973, seed: 13, ring: true },
  // Earth-observation LEO sample
  { category: 'observation', count: 42, radius: 1.42, color: '#bef264', size: 0.014, inclinationDeg: 82, spreadDeg: 14, speed: 0.042, periodDays: 0.0688, seed: 17 },
];

function SatelliteShell({
  config,
  clockRef,
  radiusScale = 1,
}: {
  config: ShellConfig;
  clockRef?: MutableRefObject<SimClock>;
  radiusScale?: number;
}) {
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
      const radius = config.radius * radiusScale * (config.ring ? 1 : 0.985 + random() * 0.03);
      const point = new THREE.Vector3(Math.cos(angle) * radius, 0, -Math.sin(angle) * radius);
      point.applyAxisAngle(new THREE.Vector3(1, 0, 0), inclination);
      point.applyAxisAngle(new THREE.Vector3(0, 1, 0), node);
      result.push(point);
    }
    return result;
  }, [config, radiusScale]);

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
      const dt = Math.min(delta, 0.1);
      // In Earth Orbit view the shell speed follows the simulation clock
      // (pause/speed presets), visually capped; elsewhere the old calm
      // fixed drift is kept.
      groupRef.current.rotation.y += clockRef
        ? visualOrbitRate(config.periodDays, clockRef.current) * dt
        : config.speed * dt;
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
  /** Half-width of the model in model units, for camera framing. */
  extentUnits: number;
  /** Projected half-height in model units (stations are wide, not tall). */
  heightUnits: number;
  /** Model yaw that starts the turntable near-horizontal, truss across frame. */
  initialYaw?: number;
  detailMode: boolean;
  /** Real orbital period (days); with clockRef the rate follows sim speed. */
  periodDays?: number;
  clockRef?: MutableRefObject<SimClock>;
  /** Earth Orbit view: keep orbiting even while the camera follows. */
  keepOrbiting?: boolean;
  /** Live Earth-local target position (ISS lat/lon); overrides the orbit. */
  liveTargetRef?: MutableRefObject<THREE.Vector3 | null>;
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
  heightUnits,
  initialYaw = 1.45,
  detailMode,
  periodDays,
  clockRef,
  keepOrbiting = false,
  liveTargetRef,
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
  const turntableRef = useRef(0);
  const radiusRef = useRef(orbitRadius);
  const [hovered, setHovered] = useState(false);
  // Shift the label inward when the model nears a screen edge so it
  // never clips off-screen on narrow portrait viewports.
  const [labelShift, setLabelShift] = useState(0);
  const [behindEarth, setBehindEarth] = useState(false);
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const projected = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    if (stationary) {
      turntableRef.current = 0;
      if (modelRef.current) modelRef.current.rotation.y = initialYaw;
    }
  }, [stationary, initialYaw]);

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
    if ((!focused || keepOrbiting) && !stationary) {
      angleRef.current +=
        clockRef && periodDays
          ? visualOrbitRate(periodDays, clockRef.current) * dt
          : ((Math.PI * 2) / periodSec) * dt;
    }
    radiusRef.current = THREE.MathUtils.damp(radiusRef.current, orbitRadius, 2.2, dt);
    const angle = angleRef.current;
    const radius = radiusRef.current;
    if (carrierRef.current) {
      if (stationary) {
        carrierRef.current.position.set(0, 0, 0);
        carrierRef.current.rotation.y = 0.35;
      } else if (liveTargetRef?.current) {
        // Live ISS placement: glide toward the reported lat/lon point so
        // 10-second updates read as smooth orbital motion, not jumps.
        carrierRef.current.position.x = THREE.MathUtils.damp(
          carrierRef.current.position.x, liveTargetRef.current.x, 0.55, dt,
        );
        carrierRef.current.position.y = THREE.MathUtils.damp(
          carrierRef.current.position.y, liveTargetRef.current.y, 0.55, dt,
        );
        carrierRef.current.position.z = THREE.MathUtils.damp(
          carrierRef.current.position.z, liveTargetRef.current.z, 0.55, dt,
        );
      } else {
        carrierRef.current.position.set(
          Math.cos(angle) * radius,
          0,
          -Math.sin(angle) * radius,
        );
      }
      if (!stationary) {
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
      entry.heightRadius = heightUnits * modelScale * Math.max(earth?.radius ?? 0.95, 0.001);
      // Hide the HTML label while passing behind Earth's disc, else it
      // floats over the planet and the craft looks embedded in it.
      if (earth && !stationary) {
        const toCraft = worldPos.clone().sub(earth.position);
        const toCamera = state.camera.position.clone().sub(earth.position);
        const behind = toCraft.dot(toCamera) < 0 &&
          toCraft.clone().addScaledVector(toCamera.clone().normalize(), -toCraft.dot(toCamera.clone().normalize())).length() < earth.radius * 1.12;
        setBehindEarth((prev) => (prev === behind ? prev : behind));
      }
      projected.copy(worldPos).project(state.camera);
      const shift = projected.x > 0.6 ? -1 : projected.x < -0.6 ? 1 : 0;
      setLabelShift((prev) => (prev === shift ? prev : shift));
    }
    if (modelRef.current) {
      // Ease to a fixed three-quarter showcase yaw while focused (an
      // endless spin periodically turned the wings edge-on / off-frame),
      // and back to flight attitude when released.
      if (stationary) {
        // Gentle oscillating turntable around the near-horizontal showcase
        // pose: an endless spin periodically turned the truss end-on /
        // diagonal and out of the fitted frame. Starts exactly at
        // initialYaw (truss across the frame) on entry and on switch.
        turntableRef.current += dt;
        modelRef.current.rotation.y =
          initialYaw + Math.sin(turntableRef.current * 0.22) * 0.22;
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
        {(showLabel || hovered) && !focused && !stationary && !behindEarth && (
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

/** Small bus + solar wings marker for representative constellation craft. */
function MarkerSatellite({ color }: { color: string }) {
  return (
    <group>
      <mesh castShadow>
        <boxGeometry args={[0.09, 0.09, 0.16]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.55} roughness={0.35} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.17, 0, 0]} castShadow>
          <boxGeometry args={[0.24, 0.012, 0.11]} />
          <meshStandardMaterial color={color} metalness={0.35} roughness={0.4} emissive={color} emissiveIntensity={0.18} />
        </mesh>
      ))}
      <mesh position={[0, -0.07, 0]}>
        <coneGeometry args={[0.045, 0.07, 16]} />
        <meshStandardMaterial color="#f8fafc" metalness={0.4} roughness={0.4} />
      </mesh>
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
  /** Earth Orbit view: Earth centred, craft orbiting it like planets. */
  orbitMode?: boolean;
  clockRef?: MutableRefObject<SimClock>;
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
  orbitMode = false,
  clockRef,
  focusedStationId,
  onSelectSatellite,
}: EarthSatellitesProps) {
  const registry = useSceneRegistry();
  const rootRef = useRef<THREE.Group>(null);
  // Live ISS lat/lon placement in Earth Orbit view (wheretheiss.at).
  const issLive = useIssLive(orbitMode && visible);
  const issLiveTargetRef = useRef<THREE.Vector3 | null>(null);
  if (orbitMode && issLive.data) {
    const lat = issLive.data.latitude * DEG;
    const lon = issLive.data.longitude * DEG;
    const r = ORBIT_CRAFT_BY_ID.iss.sceneRadius;
    const target = new THREE.Vector3(
      Math.cos(lat) * Math.sin(lon) * r,
      Math.sin(lat) * r,
      Math.cos(lat) * Math.cos(lon) * r,
    );
    // The ISS Orbiter sits inside a group tilted by its inclination;
    // convert the Earth-local point into that group's local frame.
    target.applyAxisAngle(new THREE.Vector3(1, 0, 0), -51.6 * DEG);
    issLiveTargetRef.current = target;
  } else if (!orbitMode) {
    issLiveTargetRef.current = null;
  }
  const orbitRadiusFor = (id: string, normal: number) =>
    orbitMode ? ORBIT_CRAFT_BY_ID[id].sceneRadius : normal;
  const shellRadiusScale = (category: SatelliteCategoryId) => {
    if (!orbitMode) return 1;
    const shell = SHELLS.find((item) => item.category === category);
    const craftId =
      category === 'navigation' ? 'navstar-gps'
      : category === 'weather' ? 'goes'
      : category === 'communications' ? 'starlink'
      : 'landsat-9';
    return shell ? ORBIT_CRAFT_BY_ID[craftId].sceneRadius / shell.radius : 1;
  };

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
            orbitRadius={orbitRadiusFor('iss', detailMode ? 1.34 : 1.26)}
            inclinationDeg={51.6}
            periodSec={55}
            phase={0.6}
            labelColor="#fbbf24"
            showLabel={showLabels}
            modelScale={orbitMode ? 0.6 : 1.65}
            periodDays={ORBIT_CRAFT_BY_ID.iss.periodDays}
            clockRef={orbitMode ? clockRef : undefined}
            keepOrbiting={orbitMode}
            liveTargetRef={orbitMode ? issLiveTargetRef : undefined}
            extentUnits={0.27}
            heightUnits={0.19}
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
            orbitRadius={orbitRadiusFor('tiangong', detailMode ? 1.47 : 1.38)}
            inclinationDeg={41.5}
            periodSec={68}
            phase={3.4}
            labelColor="#f59e0b"
            showLabel={showLabels}
            modelScale={orbitMode ? 0.38 : 0.55}
            periodDays={ORBIT_CRAFT_BY_ID.tiangong.periodDays}
            clockRef={orbitMode ? clockRef : undefined}
            keepOrbiting={orbitMode}
            extentUnits={0.5}
            heightUnits={0.33}
            initialYaw={1.35}
            detailMode={detailMode}
            focused={focusedStationId === 'tiangong'}
            stationary={stationsOnly}
            onSelect={onSelectSatellite}
          >
            <GlbModel url="/models/tiangong.glb" fallback={<group scale={2.9}><TiangongModel /></group>} />
          </Orbiter>
          )}
        </>
      )}

      {(layers.telescopes || stationsOnly) && (!stationsOnly || focusedStationId === 'hubble') && (
        <Orbiter
          id="hubble"
          labelKey="earth.hubbleShort"
          orbitRadius={orbitRadiusFor('hubble', detailMode ? 1.6 : 1.52)}
          inclinationDeg={28.5}
          periodSec={80}
          phase={5.1}
          labelColor="#c4b5fd"
          showLabel={showLabels}
          modelScale={orbitMode ? 0.34 : 0.5}
          periodDays={ORBIT_CRAFT_BY_ID.hubble.periodDays}
          clockRef={orbitMode ? clockRef : undefined}
          keepOrbiting={orbitMode}
          extentUnits={0.5}
          heightUnits={0.62}
          initialYaw={0}
          detailMode={detailMode}
          focused={focusedStationId === 'hubble'}
            stationary={stationsOnly}
          onSelect={onSelectSatellite}
        >
          <group rotation={[0, 0, 1.25]}><GlbModel url="/models/hubble.glb" fallback={<group scale={3.4} rotation={[0, 0, -1.25]}><HubbleModel /></group>} /></group>
        </Orbiter>
      )}

      {!stationsOnly && layers.navigation && <OrbitRing radius={orbitMode ? ORBIT_CRAFT_BY_ID['navstar-gps'].sceneRadius : 2.25} color="#34d399" opacity={0.22} inclinationDeg={55} />}
      {!stationsOnly && layers.weather && <OrbitRing radius={orbitMode ? ORBIT_CRAFT_BY_ID.goes.sceneRadius : 3.35} color="#38bdf8" opacity={0.3} />}
      {!stationsOnly && layers.communications && <OrbitRing radius={orbitMode ? ORBIT_CRAFT_BY_ID.starlink.sceneRadius : 1.3} color="#f472b6" opacity={0.16} inclinationDeg={53} />}
      {!stationsOnly && layers.observation && <OrbitRing radius={orbitMode ? ORBIT_CRAFT_BY_ID['landsat-9'].sceneRadius : 1.42} color="#a3e635" opacity={0.18} inclinationDeg={98.2} />}

      {!stationsOnly && SHELLS.filter((shell) => layers[shell.category]).map((shell) => (
        <SatelliteShell
          key={shell.category}
          config={shell}
          clockRef={orbitMode ? clockRef : undefined}
          radiusScale={shellRadiusScale(shell.category)}
        />
      ))}

      {/* Representative named craft for each shell, Earth Orbit view only */}
      {orbitMode && !stationsOnly && (
        <>
          {layers.communications && (
            <Orbiter id="starlink" labelKey="earth.orbitCraftStarlink" orbitRadius={ORBIT_CRAFT_BY_ID.starlink.sceneRadius} inclinationDeg={53} periodSec={60} periodDays={ORBIT_CRAFT_BY_ID.starlink.periodDays} clockRef={clockRef} keepOrbiting phase={2.2} labelColor="#f472b6" showLabel={showLabels} modelScale={0.55} extentUnits={0.3} heightUnits={0.16} detailMode={detailMode} focused={focusedStationId === 'starlink'} onSelect={onSelectSatellite}>
              <MarkerSatellite color="#2563eb" />
            </Orbiter>
          )}
          {layers.observation && (
            <Orbiter id="landsat-9" labelKey="earth.orbitCraftLandsat" orbitRadius={ORBIT_CRAFT_BY_ID['landsat-9'].sceneRadius} inclinationDeg={98.2} periodSec={66} periodDays={ORBIT_CRAFT_BY_ID['landsat-9'].periodDays} clockRef={clockRef} keepOrbiting phase={4.4} labelColor="#a3e635" showLabel={showLabels} modelScale={0.6} extentUnits={0.3} heightUnits={0.18} detailMode={detailMode} focused={focusedStationId === 'landsat-9'} onSelect={onSelectSatellite}>
              <MarkerSatellite color="#65a30d" />
            </Orbiter>
          )}
          {layers.navigation && (
            <Orbiter id="navstar-gps" labelKey="earth.orbitCraftGps" orbitRadius={ORBIT_CRAFT_BY_ID['navstar-gps'].sceneRadius} inclinationDeg={55} periodSec={150} periodDays={ORBIT_CRAFT_BY_ID['navstar-gps'].periodDays} clockRef={clockRef} keepOrbiting phase={1.1} labelColor="#34d399" showLabel={showLabels} modelScale={0.65} extentUnits={0.3} heightUnits={0.18} detailMode={detailMode} focused={focusedStationId === 'navstar-gps'} onSelect={onSelectSatellite}>
              <MarkerSatellite color="#059669" />
            </Orbiter>
          )}
          {layers.weather && (
            <Orbiter id="goes" labelKey="earth.orbitCraftGoes" orbitRadius={ORBIT_CRAFT_BY_ID.goes.sceneRadius} inclinationDeg={0} periodSec={220} periodDays={ORBIT_CRAFT_BY_ID.goes.periodDays} clockRef={clockRef} keepOrbiting phase={5.6} labelColor="#38bdf8" showLabel={showLabels} modelScale={0.7} extentUnits={0.3} heightUnits={0.2} detailMode={detailMode} focused={focusedStationId === 'goes'} onSelect={onSelectSatellite}>
              <MarkerSatellite color="#0284c7" />
            </Orbiter>
          )}
        </>
      )}
    </group>
  );
}
