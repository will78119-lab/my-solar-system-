import { useEffect, useMemo, useRef, useState } from 'react';
import { Html } from '@react-three/drei';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { Suspense } from 'react';
import {
  VENUS_LAYERS,
  type VenusCraftId,
  type VenusLayerId,
  type VenusView,
} from '../../data/venus';
import { useI18n } from '../../i18n';
import { useSceneRegistry } from './registry';
import { GlbModel } from './SpacecraftStage';
import { VENUS_LANDERS, VENUS_LANDER_CONTENT } from '../../data/venusLanders';

/**
 * Venus Detailed Mode stage at the origin (like Mercury): William's own
 * Venus GLB for info/orbit, a wedge cutaway for the layers, orbit rings
 * with the real NASA Magellan model + labelled markers for the other
 * orbiters, and a surface-descent scene using William's own Venus
 * surface GLB under a golden haze sky, with a Venera lander slot.
 * No procedural spacecraft: craft without a real model are labelled
 * markers/slots until William's model link arrives.
 */

const VENUS_MODEL = '/models/venus-william.glb';
const MAGELLAN_MODEL = '/models/magellan.glb';
const VENUS_SURFACE_MODEL = '/models/venus-surface.glb';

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
      ctx.strokeStyle = `rgba(255,240,205,${0.16 + random() * 0.20})`;
      ctx.lineWidth = 10 + random() * 26;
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
          color="#f6e3bb"
          transparent
          opacity={0.86}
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

/** Thin leader line from a layer marker toward the DOM label column. */
function LeaderLine({ from, to, color }: { from: [number, number, number]; to: [number, number, number]; color: string }) {
  const geometry = useMemo(
    () => new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...from), new THREE.Vector3(...to)]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [from.join(','), to.join(',')],
  );
  return (
    <lineSegments geometry={geometry} frustumCulled={false}>
      <lineBasicMaterial color={color} transparent opacity={0.75} toneMapped={false} />
    </lineSegments>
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
              <>
                <mesh position={[-radius * 0.82, radius * 0.42, radius * 0.38]}>
                  <sphereGeometry args={[selected ? 0.045 : 0.032, 16, 12]} />
                  <meshBasicMaterial color={layer.color} toneMapped={false} />
                </mesh>
                <LeaderLine
                  from={[-radius * 0.82, radius * 0.42, radius * 0.38]}
                  to={[-radius * 0.82 - 1.05, radius * 0.42 + 0.1, radius * 0.38]}
                  color={layer.color}
                />
              </>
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

// Orbit view uses a smaller Venus (r=0.92) and wide orbits (v2.3,
// like the Mercury v1.9.2 fix) so every periapsis clears the disc by
// ~0.7+ units and no craft reads as entering the planet: Magellan
// periapsis 1.67, Venus Express 1.84, Pioneer 2.03, Akatsuki 2.26.
// Akatsuki's real orbit is near-equatorial and huge; the others are
// near-polar. Apoapsis max ~3.38, fitted by CameraRig's Venus frame.
const ORBITS: OrbitDef[] = [
  { id: 'magellan', radius: 1.78, eccentricity: 0.06, inclination: 1.42, phase: 0.9, speed: 0.13, color: '#fbbf24', labelOffset: [0.24, 0.46, 0] },
  { id: 'venus-express', radius: 2.14, eccentricity: 0.14, inclination: 1.3, phase: 2.7, speed: 0.09, color: '#38bdf8', labelOffset: [-0.2, -0.42, 0] },
  { id: 'pioneer-venus', radius: 2.48, eccentricity: 0.18, inclination: 1.12, phase: 5.6, speed: 0.07, color: '#f472b6', labelOffset: [0.2, 0.42, 0] },
  { id: 'akatsuki', radius: 2.82, eccentricity: 0.2, inclination: 0.32, phase: 4.3, speed: 0.045, color: '#a78bfa', labelOffset: [-0.24, -0.46, 0] },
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
    const behind = pos.z < -0.18 && Math.hypot(pos.x, pos.y) < 0.94;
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
      {(!behindPlanet || focused) && (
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
  const marker = useMemo(() => new THREE.Vector3(2.4, 1.8, 0.55), []);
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
  includeGlobe = true,
}: {
  focusCraftId: VenusCraftId | null;
  playing: boolean;
  onSelectCraft: (id: VenusCraftId) => void;
  includeGlobe?: boolean;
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
      {includeGlobe && <VenusGlobe scale={0.92} />}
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

/** Orbiting craft only (no globe): main-scene selected state, like Earth satellites. */
export function VenusOrbitCrafts(props: {
  playing: boolean;
  onSelectCraft: (id: VenusCraftId) => void;
}) {
  return <VenusOrbit focusCraftId={null} includeGlobe={false} {...props} />;
}

// ------------------------------------------------------------- surface scene
// William's own Venus surface GLB (fractured basalt slabs, gravel, sulfur
// fissure, hills and Maat Mons; vertex-coloured, optimized to ~184k
// triangles / 5 merged meshes with meshopt compression). The GLB has no
// sky, haze or bloom, so the site adds a golden sky dome, linear fog,
// warm sunlight with shadows and acid-cloud puffs for the descent.
// Model units are metres; the authored camera sat at (0, 1.06, 0)
// looking toward -Z, and the terrain runs to z=-2400 (Maat Mons).

/** Golden/amber sky dome — fills the whole frame, no black band. */
function HazeSky() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, '#a86f2e');
    gradient.addColorStop(0.3, '#cf943f');
    gradient.addColorStop(0.52, '#e8b25e');
    gradient.addColorStop(0.62, '#f4c87e');
    gradient.addColorStop(0.72, '#e0a355');
    gradient.addColorStop(1, '#b97c36');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 512);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <sphereGeometry args={[4200, 32, 20]} />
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
    return Array.from({ length: 30 }, () => ({
      position: [
        (random() - 0.5) * 70,
        6 + random() * 15,
        (random() - 0.5) * 80 - 18,
      ] as [number, number, number],
      scale: 16 + random() * 22,
    }));
  }, []);
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.004;
  });
  return (
    <group ref={groupRef}>
      {puffs.map((puff, i) => (
        <sprite key={i} position={puff.position} scale={[puff.scale, puff.scale * 0.4, 1]}>
          <spriteMaterial map={texture} transparent opacity={0.42} depthWrite={false} fog={false} />
        </sprite>
      ))}
    </group>
  );
}

/** William's surface model; lazy-loaded only in this view. */
function VenusSurfaceModel({
  position = [0, 0, 0],
  mirror = false,
  shadows = true,
}: {
  position?: [number, number, number];
  mirror?: boolean;
  shadows?: boolean;
}) {
  const gltf = useLoader(GLTFLoader, VENUS_SURFACE_MODEL, (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });
  const scene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    clone.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = shadows;
        mesh.receiveShadow = true;
        // The merged terrain spans kilometres; never frustum-cull it.
        mesh.frustumCulled = false;
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach((material) => {
          const standard = material as THREE.MeshStandardMaterial;
          if ('envMapIntensity' in standard) standard.envMapIntensity = 0.3;
          // A faint warm emissive on the sulfur keeps the fissure
          // glowing through the haze (the GLB has no bloom of its own).
          if (standard.name === 'M_Sulfur' && 'emissive' in standard) {
            standard.emissive = new THREE.Color('#8a5200');
            standard.emissiveIntensity = 0.22;
          }
        });
      }
    });
    return clone;
  }, [gltf, shadows]);
  return (
    <group position={position} scale={mirror ? [-1, 1, 1] : [1, 1, 1]}>
      <primitive object={scene} />
    </group>
  );
}

const LANDER_LABELS: Record<string, string> = Object.fromEntries(
  VENUS_LANDER_CONTENT.map((craft) => [
    craft.id,
    `${craft.name.en} · ${craft.launchDate.slice(0, 4)}`,
  ]),
);

/** One landed craft resting on the terrain (base at terrain height). */
function SurfaceLander({
  lander,
  onOpenLander,
  single = false,
}: {
  lander: (typeof VENUS_LANDERS)[number];
  onOpenLander: (id: string) => void;
  single?: boolean;
}) {
  const { lang } = useI18n();
  const capsule = lander.id === 'venera-7' || lander.id === 'venera-8';
  const scale = capsule ? 1.9 : 1.55;
  const labelY = lander.position[1] + (capsule ? 1.03 : 2.01) * scale + 0.75;
  return (
    <group>
      <group
        position={lander.position}
        rotation={[0, lander.rotationY, 0]}
        scale={scale}
        onClick={(event) => {
          event.stopPropagation();
          onOpenLander(lander.id);
        }}
      >
        <GlbModel
          url={lander.model}
          fallback={
            <mesh position={[0, 0.5, 0]}>
              <sphereGeometry args={[0.28, 16, 12]} />
              <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={0.8} />
            </mesh>
          }
        />
      </group>
      {/* Soft contact patch so the craft reads as resting on the slabs. */}
      <mesh
        position={[lander.position[0], lander.position[1] + 0.015, lander.position[2]]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <circleGeometry args={[capsule ? 1.15 : 1.85, 40]} />
        <meshBasicMaterial color="#3a1c05" transparent opacity={0.28} depthWrite={false} />
      </mesh>
      <LabelPill
        position={[lander.position[0], labelY, lander.position[2]]}
        text={`${LANDER_LABELS[lander.id]}${single ? '' : lang === 'my' ? ' (နှိပ်ပါ)' : ' (tap)'}`}
        accent="#fb923c"
        onClick={() => onOpenLander(lander.id)}
      />
    </group>
  );
}

function VenusSurface({
  onOpenLander,
  singleLanderId = null,
}: {
  onOpenLander: (id: string) => void;
  /** Studying one lander: same terrain/sky/fog, only that craft shown. */
  singleLanderId?: string | null;
}) {
  const { lang } = useI18n();
  const scene = useThree((state) => state.scene);
  // Thick golden haze: near slabs stay crisp, Maat Mons fades to a
  // hazy silhouette instead of disappearing or staying razor sharp.
  useEffect(() => {
    const previous = scene.fog;
    const previousBackground = scene.background;
    scene.fog = new THREE.Fog(new THREE.Color('#dda050'), 25, 3200);
    scene.background = new THREE.Color('#e8b25e');
    return () => {
      scene.fog = previous;
      scene.background = previousBackground;
    };
  }, [scene]);
  return (
    <group>
      <HazeSky />
      <Suspense
        fallback={
          <group>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, -30]}>
              <circleGeometry args={[90, 48]} />
              <meshStandardMaterial color="#a8642c" roughness={1} metalness={0} />
            </mesh>
            <LabelPill
              position={[0, 1.4, -9]}
              text={lang === 'my' ? 'Venus မျက်နှာပြင် model လာနေပါတယ်…' : 'Venus surface model loading…'}
            />
          </group>
        }
      >
        {/* William's terrain duplicated/mirrored sideways (slightly lower,
            no shadow casting on the copies) so the plain runs wide and
            the ten landers can sit well apart on the ground. */}
        <VenusSurfaceModel position={[-58, -0.05, 0]} mirror shadows={false} />
        <VenusSurfaceModel />
        <VenusSurfaceModel position={[58, -0.05, 0]} mirror shadows={false} />
      </Suspense>
      <CloudPuffs />
      {VENUS_LANDERS.filter((lander) => !singleLanderId || lander.id === singleLanderId).map((lander) => (
        <SurfaceLander key={lander.id} lander={lander} onOpenLander={onOpenLander} single={!!singleLanderId} />
      ))}
      {/* Dim amber sun through the acid clouds, from the model's own
          authored sun direction (-300, 330, -500). */}
      <directionalLight
        position={[-36, 40, -60]}
        intensity={3.1}
        color="#ffd9a0"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-camera-near={10}
        shadow-camera-far={220}
      />
      <hemisphereLight intensity={0.95} color="#f7cf8a" groundColor="#6a3814" />
      <ambientLight intensity={0.28} color="#e8a558" />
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
  onOpenLander: (id: string) => void;
  singleLanderId?: string | null;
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
  onOpenLander,
  singleLanderId = null,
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
      {view === 'surface' && <VenusSurface onOpenLander={onOpenLander} singleLanderId={singleLanderId} />}
    </group>
  );
}
