import { useEffect, useMemo, useRef, useState } from 'react';
import { Html } from '@react-three/drei';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  VENUS_LAYERS,
  type VenusCraftId,
  type VenusLayerId,
  type VenusView,
} from '../../data/venus';
import { useI18n } from '../../i18n';
import { useSceneRegistry } from './registry';
import { GlbModel } from './SpacecraftStage';

/**
 * Venus Detailed Mode stage at the origin (like Mercury): William's own
 * Venus GLB for info/orbit, a wedge cutaway for the layers, orbit rings
 * with the real NASA Magellan model + labelled markers for the other
 * orbiters, and a surface-descent scene (procedural PBR pancake-rock
 * terrain, yellow haze, mountains, Venera lander model slot).
 * No procedural spacecraft: craft without a real model are labelled
 * markers/slots until William's model link arrives.
 */

const VENUS_MODEL = '/models/venus-william.glb';
const MAGELLAN_MODEL = '/models/magellan.glb';

function VenusGlb({ scale = 1.25 }: { scale?: number }) {
  const { lang } = useI18n();
  // Creamy swirled canvas texture for the loading placeholder, so the
  // transient sphere reads as Venus's cloud deck.
  const fallbackTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#d9a45c';
    ctx.fillRect(0, 0, 512, 256);
    let seed = 987654;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < 90; i += 1) {
      const y = random() * 256;
      const shade = 190 + Math.floor(random() * 55);
      ctx.strokeStyle = `rgba(${shade},${Math.floor(shade * 0.72)},${Math.floor(shade * 0.42)},0.35)`;
      ctx.lineWidth = 4 + random() * 14;
      ctx.beginPath();
      ctx.moveTo(-20, y);
      ctx.bezierCurveTo(140, y + (random() - 0.5) * 46, 360, y + (random() - 0.5) * 46, 532, y + (random() - 0.5) * 30);
      ctx.stroke();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
  return (
    <group scale={scale}>
      <GlbModel
        url={VENUS_MODEL}
        fallback={
          <group>
            <mesh castShadow receiveShadow>
              <sphereGeometry args={[1, 48, 32]} />
              <meshStandardMaterial map={fallbackTexture} roughness={0.9} metalness={0} />
            </mesh>
            <LabelPill
              position={[0, -1.08, 0]}
              text={lang === 'my' ? 'Venus model လာနေပါတယ်…' : 'Venus model loading…'}
            />
          </group>
        }
      />
    </group>
  );
}

function LabelPill({
  position,
  text,
  accent = '#fbbf24',
  onClick,
}: {
  position: [number, number, number];
  text: string;
  accent?: string;
  onClick?: () => void;
}) {
  return (
    <Html position={position} center zIndexRange={[30, 0]} wrapperClass="pointer-events-none">
      <button
        type="button"
        onClick={onClick}
        className="pointer-events-auto whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold leading-[1.7] text-white shadow-lg"
        style={{ borderColor: `${accent}88`, background: 'rgba(6,10,25,0.88)' }}
      >
        {text}
      </button>
    </Html>
  );
}

/**
 * Slowly rotating Venus. The spin is retrograde (negative) and very slow;
 * a translucent cloud shell races around far faster to show the 4-day
 * super-rotation, with a warm atmosphere glow at the limb.
 */
function VenusGlobe({ scale = 1.25 }: { scale?: number }) {
  const ref = useRef<THREE.Group>(null);
  const cloudRef = useRef<THREE.Mesh>(null);
  const cloudTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, 512, 256);
    let seed = 13579;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < 130; i += 1) {
      const y = random() * 256;
      ctx.strokeStyle = `rgba(255,232,190,${0.10 + random() * 0.22})`;
      ctx.lineWidth = 2 + random() * 9;
      ctx.beginPath();
      ctx.moveTo(-20, y);
      ctx.bezierCurveTo(150, y + (random() - 0.5) * 60, 350, y + (random() - 0.5) * 60, 532, y + (random() - 0.5) * 36);
      ctx.stroke();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (ref.current) ref.current.rotation.y -= dt * 0.02; // retrograde, slow
    if (cloudRef.current) cloudRef.current.rotation.y -= dt * 0.16; // super-rotation
  });
  return (
    <group>
      <group ref={ref}>
        <VenusGlb scale={scale} />
      </group>
      <mesh ref={cloudRef} scale={scale * 1.015}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshStandardMaterial
          map={cloudTexture}
          transparent
          opacity={0.55}
          roughness={1}
          metalness={0}
          depthWrite={false}
        />
      </mesh>
      {/* Warm limb glow for the thick atmosphere. */}
      <mesh scale={scale * 1.09}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshBasicMaterial
          color="#f2b04a"
          transparent
          opacity={0.10}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

/** Wedge cutaway: nested shells, exploded along +x, clickable. */
function VenusLayers({
  explode,
  selectedLayerId,
  onSelectLayer,
  showLabels,
}: {
  explode: number;
  selectedLayerId: VenusLayerId;
  onSelectLayer: (id: VenusLayerId) => void;
  showLabels: boolean;
}) {
  const wedge = 1.35; // ~77 degrees removed, facing the camera (+z)
  const phiStart = Math.PI / 2 + wedge / 2;
  const phiLength = Math.PI * 2 - wedge;
  const base = 1.15;
  return (
    <group rotation={[0.08, -0.35, 0]}>
      {VENUS_LAYERS.map((layer, index) => {
        const radius = layer.radiusFrac * base;
        const offsetX = explode * index * 0.27 - explode * 0.54;
        const selected = layer.id === selectedLayerId;
        const isCloud = layer.id === 'clouds';
        return (
          <group key={layer.id} position={[offsetX, 0, 0]}>
            <mesh
              castShadow
              receiveShadow
              onClick={(event) => {
                event.stopPropagation();
                onSelectLayer(layer.id);
              }}
            >
              <sphereGeometry args={[radius, 64, 40, phiStart, phiLength]} />
              <meshStandardMaterial
                color={layer.color}
                roughness={index >= 3 ? 0.42 : 0.92}
                metalness={index >= 3 ? 0.55 : 0.02}
                emissive={selected ? layer.color : '#000000'}
                emissiveIntensity={selected ? 0.22 : 0}
                transparent={isCloud}
                opacity={isCloud ? 0.55 : 1}
                side={THREE.DoubleSide}
              />
            </mesh>
            {[wedge / 2, -wedge / 2].map((angle) => (
              <mesh
                key={angle}
                position={[0, 0, 0]}
                rotation={[0, Math.PI / 2 - angle, 0]}
                onClick={(event) => {
                  event.stopPropagation();
                  onSelectLayer(layer.id);
                }}
              >
                <circleGeometry args={[radius, 48, -Math.PI / 2, Math.PI]} />
                <meshStandardMaterial
                  color={layer.color}
                  roughness={0.85}
                  metalness={index >= 3 ? 0.4 : 0}
                  emissive={selected ? layer.color : '#000000'}
                  emissiveIntensity={selected ? 0.3 : 0.06}
                  transparent={isCloud}
                  opacity={isCloud ? 0.5 : 1}
                  side={THREE.DoubleSide}
                />
              </mesh>
            ))}
            {showLabels && (
              <mesh position={[-radius * 0.82, radius * 0.42, radius * 0.38]}>
                <sphereGeometry args={[selected ? 0.045 : 0.032, 16, 12]} />
                <meshBasicMaterial color={layer.color} toneMapped={false} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

interface OrbitDef {
  id: VenusCraftId;
  radius: number;
  eccentricity: number;
  inclination: number;
  phase: number;
  speed: number;
  color: string;
  labelOffset: [number, number, number];
}

// Orbit view uses a smaller Venus (r=1.02) and wide orbits so every
// periapsis clears the disc. Akatsuki's real orbit is near-equatorial
// and huge; the others are near-polar. Apoapsis max ~3.25, fitted by
// CameraRig's Venus orbit frame.
const ORBITS: OrbitDef[] = [
  { id: 'magellan', radius: 1.52, eccentricity: 0.07, inclination: 1.42, phase: 0.9, speed: 0.13, color: '#fbbf24', labelOffset: [0, 0.3, 0] },
  { id: 'venus-express', radius: 1.92, eccentricity: 0.18, inclination: 1.3, phase: 3.4, speed: 0.09, color: '#38bdf8', labelOffset: [0, -0.3, 0] },
  { id: 'pioneer-venus', radius: 2.28, eccentricity: 0.22, inclination: 1.12, phase: 5.3, speed: 0.07, color: '#f472b6', labelOffset: [0, 0.3, 0] },
  { id: 'akatsuki', radius: 2.62, eccentricity: 0.24, inclination: 0.32, phase: 2.1, speed: 0.045, color: '#a78bfa', labelOffset: [0, -0.3, 0] },
];

function orbitPoint(def: OrbitDef, angle: number): THREE.Vector3 {
  const r = (def.radius * (1 - def.eccentricity ** 2)) / (1 + def.eccentricity * Math.cos(angle));
  const x = Math.cos(angle) * r;
  const z = -Math.sin(angle) * r;
  return new THREE.Vector3(x, -z * Math.sin(def.inclination) * 0.72, z * Math.cos(def.inclination));
}

function OrbitRing({ def }: { def: OrbitDef }) {
  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 160; i += 1) {
      points.push(orbitPoint(def, (i / 160) * Math.PI * 2));
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [def]);
  return (
    <lineLoop geometry={geometry} frustumCulled={false}>
      <lineBasicMaterial
        color={def.color}
        transparent
        opacity={0.55}
        depthWrite={false}
        toneMapped={false}
      />
    </lineLoop>
  );
}

function OrbitCraft({
  def,
  label,
  focused,
  playing,
  onSelect,
}: {
  def: OrbitDef;
  label: string;
  focused: boolean;
  playing: boolean;
  onSelect: (id: VenusCraftId) => void;
}) {
  const registry = useSceneRegistry();
  const groupRef = useRef<THREE.Group>(null);
  const angleRef = useRef(def.phase);
  const [behindPlanet, setBehindPlanet] = useState(false);
  const behindRef = useRef(false);
  useFrame((_, delta) => {
    if (playing) angleRef.current += Math.min(delta, 0.05) * def.speed;
    const pos = orbitPoint(def, angleRef.current);
    // Hide the HTML label while the craft passes behind Venus's disc
    // (v1.9.2 occlusion fix, same as Mercury).
    const behind = pos.z < 0.1 && Math.hypot(pos.x, pos.y) < 1.18;
    if (behind !== behindRef.current) { behindRef.current = behind; setBehindPlanet(behind); }
    if (groupRef.current) groupRef.current.position.copy(pos);
    registry.current.stations[`venus-${def.id}`] = {
      position: pos.clone(),
      radius: def.id === 'magellan' ? 0.46 : 0.3,
      heightRadius: def.id === 'magellan' ? 0.3 : 0.22,
    };
  });
  return (
    <group ref={groupRef}>
      {def.id === 'magellan' ? (
        <group
          scale={focused ? 0.062 : 0.054}
          rotation={[0.25, 0.7, 0]}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(def.id);
          }}
        >
          <group position={[0, -0.55, 0]}>
            <GlbModel
              url={MAGELLAN_MODEL}
              fallback={
                <mesh>
                  <sphereGeometry args={[2.2, 16, 12]} />
                  <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.7} />
                </mesh>
              }
            />
          </group>
        </group>
      ) : (
        <mesh
          onClick={(event) => {
            event.stopPropagation();
            onSelect(def.id);
          }}
        >
          <sphereGeometry args={[focused ? 0.078 : 0.06, 20, 14]} />
          <meshStandardMaterial
            color={def.color}
            emissive={def.color}
            emissiveIntensity={focused ? 1.6 : 1}
            roughness={0.3}
          />
        </mesh>
      )}
      {focused && (
        <mesh>
          <torusGeometry args={[0.17, 0.012, 12, 48]} />
          <meshBasicMaterial color={def.color} transparent opacity={0.9} toneMapped={false} />
        </mesh>
      )}
      {!behindPlanet && (
        <LabelPill
          position={def.labelOffset}
          text={label}
          accent={def.color}
          onClick={() => onSelect(def.id)}
        />
      )}
    </group>
  );
}

function MarinerFlyby({ label, focused, onSelect }: { label: string; focused: boolean; onSelect: () => void }) {
  const registry = useSceneRegistry();
  const marker = useMemo(() => new THREE.Vector3(2.05, 1.55, 0.55), []);
  useEffect(() => {
    registry.current.stations['venus-mariner-2'] = {
      position: marker.clone(),
      radius: 0.3,
      heightRadius: 0.22,
    };
  }, [registry, marker]);
  const lineObject = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 80; i += 1) {
      const t = i / 80;
      points.push(new THREE.Vector3(
        -3.1 + t * 6.2,
        2.15 - Math.sin(t * Math.PI) * 1.05,
        -1.4 + t * 2.2,
      ));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: '#7dd3fc', transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false,
    });
    const line = new THREE.Line(geometry, material);
    line.frustumCulled = false;
    return line;
  }, []);
  return (
    <group>
      <primitive object={lineObject} />
      <mesh
        position={marker}
        onClick={(event) => {
          event.stopPropagation();
          onSelect();
        }}
      >
        <sphereGeometry args={[focused ? 0.078 : 0.06, 18, 12]} />
        <meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={1.1} />
      </mesh>
      {focused && (
        <mesh position={marker}>
          <torusGeometry args={[0.17, 0.012, 12, 48]} />
          <meshBasicMaterial color="#7dd3fc" transparent opacity={0.9} toneMapped={false} />
        </mesh>
      )}
      <LabelPill
        position={[marker.x, marker.y - 0.3, marker.z]}
        text={label}
        accent="#7dd3fc"
        onClick={onSelect}
      />
    </group>
  );
}

function VenusOrbit({
  focusCraftId,
  playing,
  onSelectCraft,
}: {
  focusCraftId: VenusCraftId | null;
  playing: boolean;
  onSelectCraft: (id: VenusCraftId) => void;
}) {
  const labels: Record<string, string> = {
    magellan: 'Magellan · 1990–94',
    'venus-express': 'Venus Express · 2006–14',
    'pioneer-venus': 'Pioneer Venus · 1978–92',
    akatsuki: 'Akatsuki · 2015–2025',
    'mariner-2': 'Mariner 2 · 1962',
  };
  return (
    <group>
      <VenusGlobe scale={1.02} />
      {ORBITS.map((def) => (
        <OrbitRing key={def.id} def={def} />
      ))}
      {ORBITS.map((def) => (
        <OrbitCraft
          key={def.id}
          def={def}
          label={labels[def.id]}
          focused={focusCraftId === def.id}
          playing={playing && !focusCraftId}
          onSelect={onSelectCraft}
        />
      ))}
      <MarinerFlyby
        label={labels['mariner-2']}
        focused={focusCraftId === 'mariner-2'}
        onSelect={() => onSelectCraft('mariner-2')}
      />
    </group>
  );
}

// ------------------------------------------------------------- surface scene

/** Deterministic displaced terrain; flat pad where the lander slot sits. */
function useTerrainGeometry() {
  return useMemo(() => {
    const size = 64;
    const segments = 230;
    const geometry = new THREE.PlaneGeometry(size, size, segments, segments);
    geometry.rotateX(-Math.PI / 2);
    const position = geometry.attributes.position;
    let seed = 24681357;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const bumps: { x: number; z: number; r: number; h: number }[] = [];
    for (let i = 0; i < 130; i += 1) {
      bumps.push({
        x: (random() - 0.5) * size * 0.95,
        z: (random() - 0.5) * size * 0.95,
        r: 0.7 + random() * 3.2,
        h: (random() - 0.42) * 0.5,
      });
    }
    for (let i = 0; i < position.count; i += 1) {
      const x = position.getX(i);
      const z = position.getZ(i);
      let y = Math.sin(x * 0.42) * Math.cos(z * 0.38) * 0.22
        + Math.sin(x * 1.7 + z * 1.3) * 0.06
        + Math.sin(x * 4.3 - z * 3.1) * 0.02;
      const slotDist = Math.hypot(x + 0.3, z + 3.6);
      const flat = THREE.MathUtils.smoothstep(slotDist, 1.0, 3.0);
      for (const bump of bumps) {
        const d = Math.hypot(x - bump.x, z - bump.z);
        if (d < bump.r) y += bump.h * Math.cos((d / bump.r) * Math.PI * 0.5) ** 2 * flat;
      }
      y *= flat;
      // Rise toward the hazy mountain horizon.
      y += Math.max(0, Math.hypot(x, z) - 15) * 0.06;
      position.setY(i, y);
    }
    geometry.computeVertexNormals();
    return geometry;
  }, []);
}

/** Irregular displaced-icosahedron boulders + tilted slabs, varied
 *  scale/rotation/tint — no flat discs. */
function jitteredRock(seedStart: number, detail: number, flatness: number) {
  const geometry = new THREE.IcosahedronGeometry(1, detail);
  const pos = geometry.attributes.position;
  let seed = seedStart;
  const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const v = new THREE.Vector3();
  const seen = new Map<string, number>();
  for (let i = 0; i < pos.count; i += 1) {
    v.fromBufferAttribute(pos, i);
    const key = `${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`;
    if (!seen.has(key)) seen.set(key, 0.72 + random() * 0.55);
    v.multiplyScalar(seen.get(key)!);
    pos.setXYZ(i, v.x, v.y * flatness, v.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function PancakeRocks() {
  const variants = useMemo(() => [
    { geometry: jitteredRock(112233, 2, 0.55), count: 150, seed: 9911 },
    { geometry: jitteredRock(445577, 2, 0.38), count: 130, seed: 7733 },
    { geometry: jitteredRock(889900, 1, 0.8), count: 90, seed: 5511 },
  ], []);
  return (
    <group>
      {variants.map((variant, vi) => {
        let seed = variant.seed;
        const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
        const dummy = new THREE.Object3D();
        const color = new THREE.Color();
        const matrices: THREE.Matrix4[] = [];
        const colors: THREE.Color[] = [];
        for (let i = 0; i < variant.count; i += 1) {
          const x = (random() - 0.5) * 42;
          const z = (random() - 0.5) * 42 - 3;
          if (Math.hypot(x + 0.3, z + 3.6) < 2.0) continue;
          const sc = 0.1 + random() * random() * 0.75;
          dummy.position.set(x, sc * 0.16, z);
          dummy.rotation.set(random() * 0.9, random() * Math.PI * 2, random() * 0.9);
          dummy.scale.set(sc * (0.8 + random() * 0.7), sc * (0.55 + random() * 0.6), sc * (0.8 + random() * 0.7));
          dummy.updateMatrix();
          matrices.push(dummy.matrix.clone());
          color.setHSL(0.065 + random() * 0.02, 0.52 + random() * 0.2, 0.24 + random() * 0.16);
          colors.push(color.clone());
        }
        return (
          <instancedMesh
            key={vi}
            ref={(mesh) => {
              if (mesh) {
                matrices.forEach((m, i) => { mesh.setMatrixAt(i, m); mesh.setColorAt(i, colors[i]); });
                mesh.instanceMatrix.needsUpdate = true;
                if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
              }
            }}
            args={[variant.geometry, undefined, matrices.length]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial roughness={0.98} metalness={0} flatShading />
          </instancedMesh>
        );
      })}
    </group>
  );
}

/** Natural mountain ridges: two noise-displaced ring meshes with
 *  irregular silhouettes (no cones/pyramids), hazed by fog. */
function RidgeRing({ radius, baseHeight, seedStart, color }: { radius: number; baseHeight: number; seedStart: number; color: string }) {
  const geometry = useMemo(() => {
    const seg = 360;
    const rows = 7;
    let seed = seedStart;
    const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const peaks = Array.from({ length: 48 }, () => random());
    const peakAt = (t: number) => {
      const x = t * 48; const i = Math.floor(x) % 48; const f = x - Math.floor(x);
      const a = peaks[i]; const b = peaks[(i + 1) % 48];
      return a + (b - a) * (f * f * (3 - 2 * f));
    };
    const positions: number[] = []; const indices: number[] = [];
    for (let r = 0; r <= rows; r += 1) {
      const fr = r / rows; // 0 base front -> 1 crest -> back slope via height curve
      for (let i = 0; i <= seg; i += 1) {
        const t = i / seg; const angle = t * Math.PI * 2;
        const h = baseHeight * (0.35 + peakAt(t) * 1.15 + peakAt((t * 3.7) % 1) * 0.35);
        const profile = Math.sin(Math.min(1, fr * 1.15) * Math.PI * 0.62);
        const rad = radius + (fr - 0.35) * 9 + Math.sin(angle * 23 + seedStart) * 0.8;
        positions.push(Math.cos(angle) * rad, -0.6 + h * profile, Math.sin(angle) * rad - 4);
      }
    }
    for (let r = 0; r < rows; r += 1) for (let i = 0; i < seg; i += 1) {
      const a = r * (seg + 1) + i; const b = a + 1; const c = a + seg + 1; const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices); geo.computeVertexNormals();
    return geo;
  }, [radius, baseHeight, seedStart]);
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={color} roughness={1} metalness={0} flatShading side={THREE.DoubleSide} />
    </mesh>
  );
}

function Mountains() {
  return (
    <group>
      <RidgeRing radius={30} baseHeight={4.6} seedStart={445566} color="#8a4d22" />
      <RidgeRing radius={42} baseHeight={7.5} seedStart={998877} color="#9c5c2a" />
    </group>
  );
}

/** Yellow hazy sky dome (gradient) — no Sun disc: Venus's sky is a
 *  uniform orange glow under the acid clouds. */
function HazeSky() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createLinearGradient(0, 0, 0, 256);
    gradient.addColorStop(0, '#c98d3e');
    gradient.addColorStop(0.38, '#e0a44e');
    gradient.addColorStop(0.62, '#f0bc6c');
    gradient.addColorStop(1, '#e2a355');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 256);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
  return (
    <mesh scale={[1, 1, 1]}>
      <sphereGeometry args={[120, 32, 20]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} fog={false} depthWrite={false} />
    </mesh>
  );
}

/** Soft acid-cloud puffs the camera descends through. */
function CloudPuffs() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
    gradient.addColorStop(0, 'rgba(255,226,170,0.75)');
    gradient.addColorStop(0.55, 'rgba(240,190,110,0.32)');
    gradient.addColorStop(1, 'rgba(230,170,90,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
  const groupRef = useRef<THREE.Group>(null);
  const puffs = useMemo(() => {
    let seed = 778899;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    return Array.from({ length: 26 }, () => ({
      position: [
        (random() - 0.5) * 34,
        4.5 + random() * 6.5,
        (random() - 0.5) * 34 - 4,
      ] as [number, number, number],
      scale: 7 + random() * 10,
    }));
  }, []);
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.008;
  });
  return (
    <group ref={groupRef}>
      {puffs.map((puff, i) => (
        <sprite key={i} position={puff.position} scale={[puff.scale, puff.scale * 0.42, 1]}>
          <spriteMaterial map={texture} transparent opacity={0.5} depthWrite={false} />
        </sprite>
      ))}
    </group>
  );
}

function VenusSurface({ onOpenVenera }: { onOpenVenera: () => void }) {
  const { lang } = useI18n();
  const terrain = useTerrainGeometry();
  const ringRef = useRef<THREE.Mesh>(null);
  const scene = useThree((state) => state.scene);
  const [colorMap, normalMap, roughnessMap, heightMap] = useLoader(THREE.TextureLoader, [
    '/textures/venus-terrain-color.webp',
    '/textures/venus-terrain-normal.webp',
    '/textures/venus-terrain-roughness.webp',
    '/textures/venus-terrain-height.webp',
  ]);
  useMemo(() => {
    for (const [map, srgb] of [
      [colorMap, true],
      [normalMap, false],
      [roughnessMap, false],
      [heightMap, false],
    ] as const) {
      map.wrapS = THREE.RepeatWrapping;
      map.wrapT = THREE.RepeatWrapping;
      map.repeat.set(9, 9);
      map.anisotropy = 16;
      if (srgb) map.colorSpace = THREE.SRGBColorSpace;
      map.needsUpdate = true;
    }
  }, [colorMap, normalMap, roughnessMap, heightMap]);
  // Thick yellow haze: fog swallows the horizon like the reference style.
  useEffect(() => {
    const previous = scene.fog;
    scene.fog = new THREE.FogExp2(new THREE.Color('#dda050'), 0.021);
    return () => {
      scene.fog = previous;
    };
  }, [scene]);
  useFrame(({ clock }) => {
    if (ringRef.current) {
      const material = ringRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.55 + Math.sin(clock.elapsedTime * 1.6) * 0.25;
    }
  });
  return (
    <group position={[0, -0.08, 0]}>
      <HazeSky />
      <mesh geometry={terrain} receiveShadow>
        <meshStandardMaterial
          map={colorMap}
          normalMap={normalMap}
          normalScale={new THREE.Vector2(1.25, 1.25)}
          bumpMap={heightMap}
          bumpScale={0.6}
          roughnessMap={roughnessMap}
          roughness={1}
          metalness={0}
        />
      </mesh>
      <PancakeRocks />
      <Mountains />
      <CloudPuffs />
      {/* Venera lander model slot: clickable, opens the Venera history.
          Placed near the horizon so ring + label sit in the visible band
          above the bottom panel on portrait phones. */}
      <mesh
        ref={ringRef}
        position={[-0.3, 0.04, -3.6]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={(event) => {
          event.stopPropagation();
          onOpenVenera();
        }}
      >
        <ringGeometry args={[0.82, 1.0, 64]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.85} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh
        position={[-0.3, 0.03, -3.6]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={(event) => {
          event.stopPropagation();
          onOpenVenera();
        }}
      >
        <circleGeometry args={[0.82, 64]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.1} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[-0.3, 0.45, -3.6]}>
        <cylinderGeometry args={[0.02, 0.05, 0.9, 12, 1, true]} />
        <meshBasicMaterial color="#fcd34d" transparent opacity={0.4} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <LabelPill
        position={[-0.3, 1.0, -3.6]}
        text={
          lang === 'my'
            ? 'Venera ဆင်းသက်ယာဉ် နေရာ — model လာမည် (နှိပ်ပါ)'
            : 'Venera lander slot — model coming (tap)'
        }
        accent="#fbbf24"
        onClick={onOpenVenera}
      />
      {/* Harsh diffuse yellow light through the acid clouds. */}
      <directionalLight
        position={[-7, 14, -10]}
        intensity={2.7}
        color="#ffdfae"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0004}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-camera-near={4}
        shadow-camera-far={60}
      />
      <hemisphereLight intensity={1.15} color="#f7cf8a" groundColor="#6a3814" />
      <ambientLight intensity={0.32} color="#e8a558" />
    </group>
  );
}

export interface VenusStageProps {
  view: VenusView;
  explode: number;
  selectedLayerId: VenusLayerId;
  onSelectLayer: (id: VenusLayerId) => void;
  focusCraftId: VenusCraftId | null;
  onSelectCraft: (id: VenusCraftId) => void;
  playing: boolean;
  showLabels: boolean;
  onOpenVenera: () => void;
}

export function VenusStage({
  view,
  explode,
  selectedLayerId,
  onSelectLayer,
  focusCraftId,
  onSelectCraft,
  playing,
  showLabels,
  onOpenVenera,
}: VenusStageProps) {
  return (
    <group>
      {view !== 'surface' && (
        <>
          <directionalLight
            position={[6, 7, 9]}
            intensity={3.4}
            color="#fff0d6"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-bias={-0.0004}
            shadow-normalBias={0.01}
            shadow-camera-left={-3.5}
            shadow-camera-right={3.5}
            shadow-camera-top={3.5}
            shadow-camera-bottom={-3.5}
            shadow-camera-near={2}
            shadow-camera-far={30}
          />
          <directionalLight position={[-7, -3, 6]} intensity={1.05} color="#ffb37f" />
          <hemisphereLight intensity={0.5} color="#ffe3b3" groundColor="#1a0f06" />
        </>
      )}
      {(view === 'info' || view === 'moons' || view === 'spacecraft') && <VenusGlobe />}
      {view === 'layers' && (
        <VenusLayers
          explode={explode}
          selectedLayerId={selectedLayerId}
          onSelectLayer={onSelectLayer}
          showLabels={showLabels}
        />
      )}
      {view === 'orbit' && (
        <VenusOrbit focusCraftId={focusCraftId} playing={playing} onSelectCraft={onSelectCraft} />
      )}
      {view === 'surface' && <VenusSurface onOpenVenera={onOpenVenera} />}
    </group>
  );
}
