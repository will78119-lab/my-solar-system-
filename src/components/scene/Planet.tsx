import { useMemo, useRef, useState, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { Detailed, Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  getOrbitForMode,
  getRadiusForMode,
  type BodyData,
  type MoonDef,
  type PlanetId,
  type ScaleMode,
} from '../../data/solarSystem';
import {
  meanAnomalyAt,
  moonAngleAt,
  perihelionRad,
  spinAngleAt,
  visualMoonRate,
  visualSpinRate,
  type SimClock,
} from '../../sim/simulation';
import { useI18n } from '../../i18n';
import { useSceneRegistry } from './registry';
import {
  FRESNEL_FRAGMENT,
  FRESNEL_VERTEX,
  NIGHT_FRAGMENT,
  NIGHT_VERTEX,
} from './shaders';
import { getRingTexture, type PlanetTextureSet, type SceneTextureAssets } from './textures';
import type { QualitySettings } from './quality';
import { EarthCutaway } from './EarthCutaway';
import { GlbModel, preloadGlb } from './SpacecraftStage';
import { MOON_TEXTURES } from '../../data/moonTextures';

// v2.8: Mercury/Venus/Mars use ONE model everywhere — William's supplied
// GLBs — in the solar-system view and the dedicated views alike,
// exactly like Earth uses one Earth. No second texture-sphere model.
const PLANET_GLB: Partial<Record<string, string>> = {
  mercury: '/models/mercury-william.glb',
  venus: '/models/venus-william.glb',
  mars: '/models/mars-william.glb',
};
preloadGlb(PLANET_GLB.mercury!);
preloadGlb(PLANET_GLB.venus!);
preloadGlb(PLANET_GLB.mars!);
import type { EarthLayerId } from '../../data/earthExplorer';

const DEG = Math.PI / 180;
const ORBIT_SEGMENTS = 256;

function solveKepler(meanAnomaly: number, eccentricity: number): number {
  let eccentricAnomaly = meanAnomaly;
  for (let i = 0; i < 4; i += 1) {
    eccentricAnomaly -=
      (eccentricAnomaly - eccentricity * Math.sin(eccentricAnomaly) - meanAnomaly) /
      (1 - eccentricity * Math.cos(eccentricAnomaly));
  }
  return eccentricAnomaly;
}

function makeFresnelMaterial(
  color: string,
  intensity: number,
  power: number,
  side: THREE.Side,
  lit: boolean,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uIntensity: { value: intensity },
      uPower: { value: power },
      uLit: { value: lit ? 1 : 0 },
    },
    vertexShader: FRESNEL_VERTEX,
    fragmentShader: FRESNEL_FRAGMENT,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side,
  });
}

function OrbitPath({
  body,
  radiusRef,
  visible,
  focused,
}: {
  body: BodyData;
  radiusRef: React.MutableRefObject<number>;
  visible: boolean;
  focused: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.LineBasicMaterial>(null);

  const positions = useMemo(() => {
    const e = body.eccentricity;
    const b = Math.sqrt(1 - e * e);
    const array = new Float32Array(ORBIT_SEGMENTS * 3);
    for (let i = 0; i < ORBIT_SEGMENTS; i += 1) {
      const E = (i / ORBIT_SEGMENTS) * Math.PI * 2;
      array[i * 3] = Math.cos(E) - e;
      array[i * 3 + 1] = 0;
      array[i * 3 + 2] = -b * Math.sin(E);
    }
    return array;
  }, [body.eccentricity]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      const r = radiusRef.current;
      groupRef.current.scale.set(r, 1, r);
    }
    if (materialRef.current) {
      const target = focused ? 0.62 : 0.26;
      materialRef.current.opacity = THREE.MathUtils.damp(
        materialRef.current.opacity,
        target,
        5,
        delta,
      );
    }
  });

  return (
    <group ref={groupRef} visible={visible} rotation={[0, perihelionRad(body.id as PlanetId), 0]}>
      <lineLoop frustumCulled={false} renderOrder={-1}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          ref={materialRef}
          color={body.accent}
          transparent
          opacity={0.26}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineLoop>
    </group>
  );
}

function PlanetRings({
  body,
  radiusRef,
  assets,
}: {
  body: BodyData;
  radiusRef: React.MutableRefObject<number>;
  assets: SceneTextureAssets;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ring = body.ringDef;

  const geometry = useMemo(() => {
    if (!ring) return null;
    const geo = new THREE.RingGeometry(ring.inner, ring.outer, 192, 1);
    const position = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < position.count; i += 1) {
      const x = position.getX(i);
      const y = position.getY(i);
      const radius = Math.sqrt(x * x + y * y);
      uv.setXY(i, (radius - ring.inner) / (ring.outer - ring.inner), i % 2);
    }
    uv.needsUpdate = true;
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, [ring]);

  const map = useMemo(() => {
    if (!ring) return null;
    return ring.kind === 'saturn' ? assets.saturnRingMap : getRingTexture(ring.kind);
  }, [assets.saturnRingMap, ring]);

  useFrame(() => {
    if (meshRef.current && radiusRef.current) {
      meshRef.current.scale.setScalar(radiusRef.current);
    }
  });

  if (!ring || !geometry || !map) return null;

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      receiveShadow
      renderOrder={2}
      frustumCulled={false}
    >
      <meshStandardMaterial
        map={map}
        emissiveMap={ring.kind === 'saturn' ? map : undefined}
        emissive={ring.kind === 'saturn' ? '#ffe9c4' : '#000000'}
        emissiveIntensity={ring.kind === 'saturn' ? 0.55 : 0}
        color={ring.kind === 'saturn' ? '#fff8ea' : ring.color}
        transparent
        opacity={ring.opacity}
        alphaTest={ring.kind === 'saturn' ? 0.015 : 0.008}
        side={THREE.DoubleSide}
        roughness={0.92}
        metalness={0}
        depthWrite={false}
      />
    </mesh>
  );
}

function Moon({
  moon,
  radiusRef,
  assets,
  clockRef,
}: {
  moon: MoonDef;
  radiusRef: React.MutableRefObject<number>;
  assets: SceneTextureAssets;
  clockRef: MutableRefObject<SimClock>;
}) {
  const orbitRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const ownTex = useMemo(() => {
    const url = MOON_TEXTURES[moon.id];
    if (!url) return null;
    const t = new THREE.TextureLoader().load(url);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }, [moon.id]);
  // Visual moon angle: seeded from the date, then advanced at a dampened
  // rate so fast moons (e.g. Phobos) do not blur at high time speeds.
  const angleRef = useRef<number | null>(null);

  useFrame((_, delta) => {
    const r = radiusRef.current;
    if (angleRef.current === null) {
      angleRef.current = moonAngleAt(
        moon.phaseDeg,
        moon.periodDays,
        Boolean(moon.retrograde),
        clockRef.current.ms,
      );
    } else {
      angleRef.current +=
        visualMoonRate(moon.periodDays, Boolean(moon.retrograde), clockRef.current) *
        Math.min(delta, 0.1);
    }
    const angle = angleRef.current;
    const distance = r * moon.orbitFactor;
    if (orbitRef.current) {
      orbitRef.current.position.set(Math.cos(angle) * distance, 0, -Math.sin(angle) * distance);
    }
    if (meshRef.current) {
      const base = Math.max(r * moon.sizeFactor, 0.004);
      if (moon.id === 'phobos') meshRef.current.scale.set(base * 1.35, base * 0.85, base);
      else if (moon.id === 'deimos') meshRef.current.scale.set(base * 1.2, base * 0.9, base);
      else meshRef.current.scale.setScalar(base);
      // Tidally locked look: the same face keeps pointing at the planet.
      meshRef.current.rotation.y = -angle;
    }
  });

  return (
    <group rotation={[moon.inclinationDeg * DEG, 0, 0]}>
      <group ref={orbitRef}>
        <mesh ref={meshRef} castShadow receiveShadow>
          <sphereGeometry args={[1, 24, 16]} />
          <meshStandardMaterial
            map={ownTex ?? assets.moonMap}
            bumpMap={ownTex ?? assets.moonBump}
            bumpScale={0.012}
            color={ownTex ? '#ffffff' : moon.color}
            roughness={0.96}
            metalness={0}
          />
        </mesh>
      </group>
    </group>
  );
}

interface PlanetProps {
  body: BodyData;
  scaleMode: ScaleMode;
  showOrbits: boolean;
  showMoons: boolean;
  showLabel: boolean;
  clockRef: MutableRefObject<SimClock>;
  focused: boolean;
  assets: SceneTextureAssets;
  quality: QualitySettings;
  onSelect: (id: BodyData['id']) => void;
  /** Earth Detailed Mode: swap the surface for the interior cutaway. */
  detailMode?: boolean;
  /** Stations study mode: Earth completely hidden. */
  detailHidden?: boolean;
  explode?: number;
  cutaway?: number;
  selectedLayerId?: EarthLayerId;
  onSelectLayer?: (id: EarthLayerId) => void;
  detailNonce?: number;
  detailStationId?: string | null;
}

export function Planet({
  body,
  scaleMode,
  showOrbits,
  showMoons,
  showLabel,
  clockRef,
  focused,
  assets,
  quality,
  onSelect,
  detailMode = false,
  detailHidden = false,
  explode = 0,
  cutaway = 1,
  selectedLayerId = 'outer-core',
  onSelectLayer,
  detailNonce = 0,
  detailStationId = null,
}: PlanetProps) {
  const { t } = useI18n();
  const registry = useSceneRegistry();
  const textures = body.id === 'sun' ? undefined : assets.planets[body.id];
  const [hovered, setHovered] = useState(false);

  const targetRadius = getRadiusForMode(body.id, scaleMode);
  const targetOrbit = getOrbitForMode(body.id, scaleMode);

  const bodyRootRef = useRef<THREE.Group>(null);
  const tiltRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);
  const cloudRef = useRef<THREE.Mesh>(null);
  const nightRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Group>(null);
  const hitRef = useRef<THREE.Mesh>(null);

  // Visual spin angles: seeded from the date, then advanced at a dampened
  // rate so planets do not blur at high time speeds (see simulation.ts).
  const spinAngleRef = useRef<number | null>(null);
  const cloudAngleRef = useRef<number | null>(null);
  const currentRadius = useRef(targetRadius);
  const currentOrbit = useRef(targetOrbit);
  const targetRadiusRef = useRef(targetRadius);
  const targetOrbitRef = useRef(targetOrbit);
  targetRadiusRef.current = targetRadius;
  targetOrbitRef.current = targetOrbit;

  const flattening = body.polarRadiusKm / body.radiusKm;

  const geometries = useMemo(() => {
    const make = (segments: number) =>
      new THREE.SphereGeometry(1, segments, Math.max(8, Math.round(segments * 0.62)));
    return {
      high: make(quality.sphereDetail.high),
      medium: make(quality.sphereDetail.medium),
      low: make(quality.sphereDetail.low),
    };
  }, [quality.sphereDetail]);

  const surfaceMaterial = useMemo(() => {
    if (!textures) return null;
    const isEarth = body.id === 'earth';
    const isGas = body.id === 'jupiter' || body.id === 'saturn' || body.id === 'uranus' || body.id === 'neptune';
    return new THREE.MeshStandardMaterial({
      map: textures.map,
      bumpMap: textures.bumpMap,
      bumpScale: isEarth ? 0.028 : isGas ? 0.006 : 0.03,
      roughnessMap: textures.roughnessMap ?? null,
      roughness: isEarth ? 1 : isGas ? 0.96 : 0.93,
      metalness: 0,
    });
  }, [body.id, textures]);

  const cloudMaterial = useMemo(() => {
    if (!textures?.cloudMap) return null;
    return new THREE.MeshStandardMaterial({
      map: textures.cloudMap,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      alphaTest: 0.008,
      roughness: 1,
      metalness: 0,
    });
  }, [textures?.cloudMap]);

  const nightMaterial = useMemo(() => {
    if (!textures?.nightMap) return null;
    return new THREE.ShaderMaterial({
      uniforms: { uMap: { value: textures.nightMap } },
      vertexShader: NIGHT_VERTEX,
      fragmentShader: NIGHT_FRAGMENT,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, [textures?.nightMap]);

  const atmosphereMaterials = useMemo(() => {
    if (!body.atmosphereColor) return null;
    const strength = body.atmosphereStrength ?? 0.6;
    return {
      inner: makeFresnelMaterial(body.atmosphereColor, strength * 0.62, 2.7, THREE.FrontSide, true),
      outer: makeFresnelMaterial(body.atmosphereColor, strength * 0.22, 3.1, THREE.FrontSide, true),
    };
  }, [body.atmosphereColor, body.atmosphereStrength]);

  useFrame((_, delta) => {
    if (!bodyRootRef.current || !spinRef.current) return;
    const simMs = clockRef.current.ms;

    currentOrbit.current = THREE.MathUtils.damp(
      currentOrbit.current,
      targetOrbitRef.current,
      2.7,
      delta,
    );
    currentRadius.current = THREE.MathUtils.damp(
      currentRadius.current,
      targetRadiusRef.current,
      3.1,
      delta,
    );
    const r = currentRadius.current;
    const a = currentOrbit.current;

    const eccentricity = body.eccentricity;
    const periodDays = body.orbitalPeriodDays ?? 365.256;
    const meanAnomaly = meanAnomalyAt(body.id as PlanetId, periodDays, simMs);
    const eccentricAnomaly = solveKepler(meanAnomaly, eccentricity);
    const trueAnomaly = Math.atan2(
      Math.sqrt(1 - eccentricity * eccentricity) * Math.sin(eccentricAnomaly),
      Math.cos(eccentricAnomaly) - eccentricity,
    );
    const longitude = perihelionRad(body.id as PlanetId) + trueAnomaly;
    const distance = a * (1 - eccentricity * Math.cos(eccentricAnomaly));
    bodyRootRef.current.position.set(
      distance * Math.cos(longitude),
      0,
      -distance * Math.sin(longitude),
    );

    const frameDelta = Math.min(delta, 0.1);
    if (spinAngleRef.current === null) {
      spinAngleRef.current = spinAngleAt(body.rotationHours, simMs);
    } else {
      spinAngleRef.current +=
        visualSpinRate(body.rotationHours, clockRef.current) * frameDelta;
    }
    spinRef.current.scale.set(r, r * flattening, r);
    spinRef.current.rotation.y = spinAngleRef.current;

    if (cloudRef.current) {
      if (cloudAngleRef.current === null) {
        cloudAngleRef.current = spinAngleAt(body.rotationHours / 1.16, simMs);
      } else {
        cloudAngleRef.current +=
          visualSpinRate(body.rotationHours / 1.16, clockRef.current) * frameDelta;
      }
      cloudRef.current.scale.set(r * 1.012, r * flattening * 1.012, r * 1.012);
      cloudRef.current.rotation.y = cloudAngleRef.current;
    }
    if (nightRef.current) {
      nightRef.current.scale.setScalar(r * 1.0025);
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.scale.setScalar(r);
    }
    if (hitRef.current) {
      hitRef.current.scale.setScalar(Math.max(r * 1.12, 0.24));
    }

    let entry = registry.current[body.id];
    if (!entry) {
      entry = { position: new THREE.Vector3(), radius: r };
      registry.current[body.id] = entry;
    }
    bodyRootRef.current.getWorldPosition(entry.position);
    entry.radius = r;
  });

  // Mercury/Venus/Mars: William's GLB only — no old texture sphere at all.
  if (!PLANET_GLB[body.id] && (!textures || !surfaceMaterial)) return null;

  const labelY = getRadiusForMode(body.id, scaleMode) * 1.4 + (scaleMode === 'realistic' ? 0.04 : 0.16);
  const ring = body.ringDef;

  return (
    <group rotation={[body.inclinationDeg * DEG, 0, 0]}>
      <OrbitPath body={body} radiusRef={currentOrbit} visible={showOrbits && !detailMode && !detailHidden} focused={focused} />

      <group ref={bodyRootRef}>
        <group ref={tiltRef} rotation={[0, 0, body.renderTiltDeg * DEG]}>
          {/* Rotating surface with distance-based LOD */}
          <group ref={spinRef} visible={!detailMode && !detailHidden}>
            {PLANET_GLB[body.id] ? (
              <GlbModel key={body.id} url={PLANET_GLB[body.id]!} fallback={null} neutralize />
            ) : (
            <Detailed distances={[0, 36, 92]}>
              <mesh
                geometry={geometries.high}
                material={surfaceMaterial ?? undefined}
                castShadow
                receiveShadow
              />
              <mesh
                geometry={geometries.medium}
                material={surfaceMaterial ?? undefined}
                castShadow
                receiveShadow
              />
              <mesh
                geometry={geometries.low}
                material={surfaceMaterial ?? undefined}
                castShadow
                receiveShadow
              />
            </Detailed>
            )}
          </group>

          {cloudMaterial && !PLANET_GLB[body.id] && !detailMode && !detailHidden && (
            <mesh
              ref={cloudRef}
              material={cloudMaterial}
              renderOrder={1}
              receiveShadow
              frustumCulled={false}
            >
              <sphereGeometry args={[1, 64, 40]} />
            </mesh>
          )}

          {nightMaterial && textures?.nightMap && !detailMode && !detailHidden && (
            <mesh ref={nightRef} material={nightMaterial} renderOrder={1} frustumCulled={false}>
              <sphereGeometry args={[1, 64, 40]} />
            </mesh>
          )}

          {atmosphereMaterials && !PLANET_GLB[body.id] && !detailMode && !detailHidden && (
            <group ref={atmosphereRef}>
              <mesh
                material={atmosphereMaterials.inner}
                scale={1.028}
                renderOrder={1}
                frustumCulled={false}
              >
                <sphereGeometry args={[1, 48, 32]} />
              </mesh>
              <mesh
                material={atmosphereMaterials.outer}
                scale={1.06}
                renderOrder={1}
                frustumCulled={false}
              >
                <sphereGeometry args={[1, 48, 32]} />
              </mesh>
            </group>
          )}

          {detailMode && body.id === 'earth' && textures && onSelectLayer && (
            <EarthCutaway
              textures={textures}
              radiusRef={currentRadius}
              cutaway={cutaway}
              explode={explode}
              selectedLayerId={selectedLayerId}
              onSelectLayer={onSelectLayer}
              showLabels={showLabel}
              detailNonce={detailNonce}
              focusedStationId={detailStationId}
            />
          )}

          {ring && !detailHidden && <PlanetRings body={body} radiusRef={currentRadius} assets={assets} />}

          {showMoons && !detailMode && !detailHidden &&
            body.moons.map((moon) => (
              <Moon
                key={moon.id}
                moon={moon}
                radiusRef={currentRadius}
                assets={assets}
                clockRef={clockRef}
              />
            ))}
        </group>

        {/* Generous invisible hit target for small planets in Realistic view */}
        {!detailMode && !detailHidden && (
        <mesh
          ref={hitRef}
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
            setHovered(false);
            document.body.style.cursor = 'auto';
            onSelect(body.id);
          }}
        >
          <sphereGeometry args={[1, 16, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        )}

        {(showLabel || hovered) && !detailMode && !detailHidden && (
          <Html position={[0, labelY, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
            <div className="planet-tag">
              <span className="planet-tag-dot" style={{ background: body.accent }} />
              <span className="planet-tag-name">{t(`bodies.${body.id}.shortName`)}</span>
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

export type { PlanetTextureSet };
