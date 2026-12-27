import { useMemo, useRef } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  MERCURY_LAYERS,
  type MercuryCraftId,
  type MercuryLayerId,
  type MercuryView,
} from '../../data/mercury';
import { useI18n } from '../../i18n';
import { useSceneRegistry } from './registry';
import { GlbModel } from './SpacecraftStage';

/**
 * Mercury Detailed Mode stage at the origin (like the spacecraft showcase):
 * William's own 4K Mercury GLB for info/orbit, a wedge cutaway for the
 * layers, orbit rings with MPO/Mio markers + the real NASA MESSENGER model,
 * and a surface-descent scene (terrain, huge Sun, lander model slot).
 * No procedural spacecraft: MPO/Mio/Mariner 10 are labelled markers until
 * William's model link arrives.
 */

const MERCURY_MODEL = '/models/mercury-william.glb';
const MESSENGER_MODEL = '/models/messenger.glb';

function MercuryGlb({ scale = 1.25 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <GlbModel
        url={MERCURY_MODEL}
        fallback={
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[1, 48, 32]} />
            <meshStandardMaterial color="#9a8f85" roughness={0.96} metalness={0} />
          </mesh>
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

/** Slowly rotating Mercury for info / moons / spacecraft-history views. */
function MercuryGlobe({ sodiumTail = false }: { sodiumTail?: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += Math.min(delta, 0.05) * 0.05;
  });
  return (
    <group>
      <group ref={ref}>
        <MercuryGlb scale={1.25} />
      </group>
      {sodiumTail && (
        <mesh position={[2.6, 0.15, -0.4]} rotation={[0, 0, Math.PI / 2 + 0.12]}>
          <coneGeometry args={[0.42, 3.4, 32, 1, true]} />
          <meshBasicMaterial
            color="#f59e0b"
            transparent
            opacity={0.13}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}

/** Wedge cutaway: nested shells, exploded along +x, clickable. */
function MercuryLayers({
  explode,
  selectedLayerId,
  onSelectLayer,
  showLabels,
}: {
  explode: number;
  selectedLayerId: MercuryLayerId;
  onSelectLayer: (id: MercuryLayerId) => void;
  showLabels: boolean;
}) {
  const { lang } = useI18n();
  const wedge = 1.35; // ~77 degrees removed, facing the camera (+z)
  const phiStart = Math.PI / 2 + wedge / 2;
  const phiLength = Math.PI * 2 - wedge;
  const base = 1.22;
  return (
    <group rotation={[0.08, -0.35, 0]}>
      {MERCURY_LAYERS.map((layer, index) => {
        const radius = layer.radiusFrac * base;
        const offsetX = explode * index * 0.34 - explode * 0.68;
        const selected = layer.id === selectedLayerId;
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
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Cut faces on both wedge edges */}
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
                  side={THREE.DoubleSide}
                />
              </mesh>
            ))}
            {showLabels && (
              <LabelPill
                position={[radius * 0.72, radius * 0.62 - index * 0.06, radius * 0.55]}
                text={layer.name[lang]}
                accent={layer.color}
                onClick={() => onSelectLayer(layer.id)}
              />
            )}
          </group>
        );
      })}
    </group>
  );
}

interface OrbitDef {
  id: MercuryCraftId;
  radius: number;
  eccentricity: number;
  inclination: number;
  phase: number;
  speed: number;
  color: string;
  historical?: boolean;
}

const ORBITS: OrbitDef[] = [
  { id: 'mpo', radius: 1.42, eccentricity: 0.18, inclination: 1.35, phase: 0.6, speed: 0.16, color: '#38bdf8' },
  { id: 'mio', radius: 1.95, eccentricity: 0.42, inclination: 1.15, phase: 2.8, speed: 0.09, color: '#f472b6' },
  { id: 'messenger', radius: 1.66, eccentricity: 0.35, inclination: 1.45, phase: 4.4, speed: 0.12, color: '#fbbf24', historical: true },
];

function orbitPoint(def: OrbitDef, angle: number): THREE.Vector3 {
  const r = (def.radius * (1 - def.eccentricity ** 2)) / (1 + def.eccentricity * Math.cos(angle));
  const x = Math.cos(angle) * r;
  const z = -Math.sin(angle) * r;
  // Incline around the x-axis (near-polar orbits).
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
        opacity={def.historical ? 0.35 : 0.65}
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
  onSelect: (id: MercuryCraftId) => void;
}) {
  const registry = useSceneRegistry();
  const groupRef = useRef<THREE.Group>(null);
  const angleRef = useRef(def.phase);
  useFrame((_, delta) => {
    if (playing) angleRef.current += Math.min(delta, 0.05) * def.speed;
    const pos = orbitPoint(def, angleRef.current);
    if (groupRef.current) groupRef.current.position.copy(pos);
    registry.current.stations[`mercury-${def.id}`] = {
      position: pos.clone(),
      radius: 0.34,
      heightRadius: 0.24,
    };
  });
  return (
    <group ref={groupRef}>
      {def.id === 'messenger' ? (
        <group scale={0.075} rotation={[0.3, 0.8, 0]}>
          <group position={[1.695, -0.068, 0]}>
            <GlbModel
              url={MESSENGER_MODEL}
              fallback={
                <mesh>
                  <sphereGeometry args={[1.6, 16, 12]} />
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
          <sphereGeometry args={[focused ? 0.055 : 0.042, 20, 14]} />
          <meshStandardMaterial
            color={def.color}
            emissive={def.color}
            emissiveIntensity={focused ? 1.6 : 1}
            roughness={0.3}
          />
        </mesh>
      )}
      <LabelPill
        position={[0, 0.16, 0]}
        text={label}
        accent={def.color}
        onClick={() => onSelect(def.id)}
      />
    </group>
  );
}

function MarinerFlyby({ label, onSelect }: { label: string; onSelect: () => void }) {
  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 80; i += 1) {
      const t = i / 80;
      const x = -3.4 + t * 6.8;
      const y = 1.9 - Math.sin(t * Math.PI) * 1.15;
      const z = -1.7 + t * 2.6;
      points.push(new THREE.Vector3(x, y, z));
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);
  const lineObject = useMemo(() => {
    const material = new THREE.LineBasicMaterial({
      color: '#a78bfa', transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false,
    });
    const line = new THREE.Line(geometry, material);
    line.frustumCulled = false;
    return line;
  }, [geometry]);
  return (
    <group>
      <primitive object={lineObject} />
      <mesh
        position={[0.4, 0.78, -0.4]}
        onClick={(event) => {
          event.stopPropagation();
          onSelect();
        }}
      >
        <sphereGeometry args={[0.04, 18, 12]} />
        <meshStandardMaterial color="#a78bfa" emissive="#8b5cf6" emissiveIntensity={1.1} />
      </mesh>
      <LabelPill position={[0.4, 0.95, -0.4]} text={label} accent="#a78bfa" onClick={onSelect} />
    </group>
  );
}

function MercuryOrbit({
  focusCraftId,
  playing,
  onSelectCraft,
}: {
  focusCraftId: MercuryCraftId | null;
  playing: boolean;
  onSelectCraft: (id: MercuryCraftId) => void;
}) {
  const { lang } = useI18n();
  const labels: Record<MercuryCraftId, string> = {
    'mariner-10': 'Mariner 10 · 1974–75',
    messenger: 'MESSENGER · 2011–15',
    mpo: lang === 'my' ? 'MPO (ESA) · အခု ပတ်နေ' : 'MPO (ESA) · orbiting now',
    mio: lang === 'my' ? 'Mio (JAXA) · အခု ပတ်နေ' : 'Mio (JAXA) · orbiting now',
  };
  return (
    <group>
      <MercuryGlobe />
      {ORBITS.map((def) => (
        <OrbitRing key={def.id} def={def} />
      ))}
      {ORBITS.map((def) => (
        <OrbitCraft
          key={def.id}
          def={def}
          label={labels[def.id]}
          focused={focusCraftId === def.id}
          playing={playing}
          onSelect={onSelectCraft}
        />
      ))}
      <MarinerFlyby label={labels['mariner-10']} onSelect={() => onSelectCraft('mariner-10')} />
    </group>
  );
}

/** Deterministic cratered terrain for the surface-descent scene. */
function useTerrainGeometry() {
  return useMemo(() => {
    const size = 46;
    const segments = 140;
    const geometry = new THREE.PlaneGeometry(size, size, segments, segments);
    geometry.rotateX(-Math.PI / 2);
    const position = geometry.attributes.position;
    const colors = new Float32Array(position.count * 3);
    const craters: { x: number; z: number; r: number; depth: number }[] = [];
    let seed = 1234567;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < 90; i += 1) {
      craters.push({
        x: (random() - 0.5) * size * 0.95,
        z: (random() - 0.5) * size * 0.95,
        r: 0.5 + random() * 2.6,
        depth: 0.08 + random() * 0.3,
      });
    }
    const base = new THREE.Color('#8d8178');
    const dark = new THREE.Color('#5d554e');
    const light = new THREE.Color('#b3a696');
    for (let i = 0; i < position.count; i += 1) {
      const x = position.getX(i);
      const z = position.getZ(i);
      let y = Math.sin(x * 0.55) * Math.cos(z * 0.48) * 0.14 + Math.sin(x * 2.1 + z * 1.7) * 0.035;
      // Keep the lander slot area flat.
      const slotDist = Math.hypot(x, z + 1.2);
      const flat = THREE.MathUtils.smoothstep(slotDist, 0.9, 2.6);
      for (const crater of craters) {
        const d = Math.hypot(x - crater.x, z - crater.z);
        if (d < crater.r * 1.35) {
          const t = d / crater.r;
          y += (t < 1 ? -crater.depth * (1 - t * t) : crater.depth * 0.55 * Math.exp(-((t - 1) ** 2) * 9)) * flat;
        }
      }
      y *= flat;
      // Gentle rise toward the horizon hills.
      y += Math.max(0, Math.hypot(x, z) - 13) * 0.045;
      position.setY(i, y);
      const shade = THREE.MathUtils.clamp(0.5 + y * 1.5 + (random() - 0.5) * 0.16, 0, 1);
      const color = dark.clone().lerp(light, shade).lerp(base, 0.35);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    return geometry;
  }, []);
}

function Rocks() {
  const matrices = useMemo(() => {
    let seed = 987654;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const list: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 240; i += 1) {
      const x = (random() - 0.5) * 34;
      const z = (random() - 0.5) * 34 - 2;
      if (Math.hypot(x, z + 1.2) < 1.5) continue;
      const s = 0.05 + random() * random() * 0.5;
      dummy.position.set(x, s * 0.35, z);
      dummy.rotation.set(random() * 3, random() * 3, random() * 3);
      dummy.scale.set(s, s * (0.6 + random() * 0.7), s);
      dummy.updateMatrix();
      list.push(dummy.matrix.clone());
    }
    return list;
  }, []);
  useMemo(() => {
    // Matrices are applied in the ref callback below via effect-free init.
  }, []);
  return (
    <instancedMesh
      ref={(mesh) => {
        if (mesh) {
          matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
          mesh.instanceMatrix.needsUpdate = true;
        }
      }}
      args={[undefined, undefined, matrices.length]}
      castShadow
      receiveShadow
    >
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#7d7268" roughness={0.98} flatShading />
    </instancedMesh>
  );
}

function SunDisc() {
  const glow = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
    gradient.addColorStop(0, 'rgba(255,244,214,0.95)');
    gradient.addColorStop(0.28, 'rgba(255,205,110,0.55)');
    gradient.addColorStop(1, 'rgba(255,160,60,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
  return (
    <group position={[-3.4, 4.6, -30]}>
      <mesh>
        <circleGeometry args={[3.1, 64]} />
        <meshBasicMaterial color="#fff3d6" toneMapped={false} />
      </mesh>
      <sprite scale={[17, 17, 1]}>
        <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
    </group>
  );
}

function MercurySurface() {
  const { lang } = useI18n();
  const terrain = useTerrainGeometry();
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ringRef.current) {
      const material = ringRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.55 + Math.sin(clock.elapsedTime * 1.6) * 0.25;
    }
  });
  return (
    <group position={[0, -0.85, 0]}>
      <mesh geometry={terrain} receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.98} metalness={0} />
      </mesh>
      <Rocks />
      <SunDisc />
      {/* Lander model slot: William's model link will fill this. */}
      <mesh ref={ringRef} position={[0, 0.03, -1.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.72, 0.86, 64]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.7} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <LabelPill
        position={[0, 0.75, -1.2]}
        text={
          lang === 'my'
            ? 'အနာဂတ် lander စက်ရုပ် နေရာ — model လာမည်'
            : 'Future lander robot slot — model coming'
        }
        accent="#fbbf24"
      />
      {/* Harsh sunlight from the Sun's direction, black sky. */}
      <directionalLight
        position={[-9, 12, -24]}
        intensity={4.2}
        color="#fff1d6"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-camera-near={4}
        shadow-camera-far={60}
      />
      <hemisphereLight intensity={0.22} color="#8ea6c9" groundColor="#241a12" />
    </group>
  );
}

export interface MercuryStageProps {
  view: MercuryView;
  explode: number;
  selectedLayerId: MercuryLayerId;
  onSelectLayer: (id: MercuryLayerId) => void;
  focusCraftId: MercuryCraftId | null;
  onSelectCraft: (id: MercuryCraftId) => void;
  playing: boolean;
  showLabels: boolean;
}

export function MercuryStage({
  view,
  explode,
  selectedLayerId,
  onSelectLayer,
  focusCraftId,
  onSelectCraft,
  playing,
  showLabels,
}: MercuryStageProps) {
  return (
    <group>
      {view !== 'surface' && (
        <>
          <directionalLight
            position={[6, 7, 9]}
            intensity={3.4}
            color="#fff4e0"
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
          <directionalLight position={[-7, -3, 6]} intensity={1.05} color="#7fb2ff" />
          <hemisphereLight intensity={0.5} color="#bcd6ff" groundColor="#1a1208" />
        </>
      )}
      {(view === 'info' || view === 'moons' || view === 'spacecraft') && (
        <MercuryGlobe sodiumTail={view === 'info'} />
      )}
      {view === 'layers' && (
        <MercuryLayers
          explode={explode}
          selectedLayerId={selectedLayerId}
          onSelectLayer={onSelectLayer}
          showLabels={showLabels}
        />
      )}
      {view === 'orbit' && (
        <MercuryOrbit focusCraftId={focusCraftId} playing={playing} onSelectCraft={onSelectCraft} />
      )}
      {view === 'surface' && <MercurySurface />}
    </group>
  );
}
