import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { MARS_FEATURES } from '../../data/geography';
import { Html } from '@react-three/drei';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  MARS_CRAFT,
  MARS_LANDERS,
  MARS_LANDER_CONTENT,
  MARS_LAYERS,
  type MarsCraftId,
  type MarsLayerId,
  type MarsView,
} from '../../data/mars';
import { useI18n } from '../../i18n';
import { useSceneRegistry } from './registry';
import { GlbModel, preloadGlb } from './SpacecraftStage';

/**
 * Mars Detailed Mode stage at the origin (like Mercury/Venus):
 * William's own Mars GLB (the ONLY Mars model, everywhere) for
 * info/orbit/moons, a wedge cutaway for layers, orbit rings with real
 * downloaded orbiter models + labelled markers where no licence-clean
 * model exists, and a surface-descent scene: realistic rusty terrain
 * (generated 2K PBR textures, displaced ground, boulders, distant
 * mesas, butterscotch sky + dust haze) with the real landed
 * rovers/landers resting on the ground. No procedural spacecraft.
 */

const MARS_MODEL = '/models/mars-william.glb';
preloadGlb(MARS_MODEL);

function LabelPill({
  position,
  text,
  accent = '#fb923c',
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
        className="pointer-events-auto max-w-[42vw] truncate whitespace-nowrap rounded-full border px-1.5 py-0.5 text-[9px] font-semibold leading-[1.6] text-white shadow-lg"
        style={{ borderColor: `${accent}88`, background: 'rgba(6,10,25,0.88)' }}
      >
        {text}
      </button>
    </Html>
  );
}

function MarsGlobe({ scale = 1.25 }: { scale?: number }) {
  const { lang } = useI18n();
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += Math.min(delta, 0.05) * 0.025;
  });
  return (
    <group ref={ref}>
      <group scale={scale}>
        <GlbModel
          url={MARS_MODEL}
          neutralize
          fallback={
            <LabelPill
              position={[0, -1.08, 0]}
              text={lang === 'my' ? 'Mars model လာနေပါတယ်…' : 'Mars model loading…'}
            />
          }
        />
      </group>
    </group>
  );
}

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

function MarsLayers({
  explode,
  selectedLayerId,
  onSelectLayer,
  showLabels,
}: {
  explode: number;
  selectedLayerId: MarsLayerId;
  onSelectLayer: (id: MarsLayerId) => void;
  showLabels: boolean;
}) {
  const wedge = 1.35;
  const phiStart = Math.PI / 2 + wedge / 2;
  const phiLength = Math.PI * 2 - wedge;
  const base = 1.15;
  return (
    <group rotation={[0.08, -0.35, 0]}>
      {MARS_LAYERS.map((layer, index) => {
        const radius = layer.radiusFrac * base;
        const offsetX = explode * index * 0.27 - explode * 0.54;
        const selected = layer.id === selectedLayerId;
        const isAtmo = index === 0;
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
                transparent={isAtmo}
                opacity={isAtmo ? 0.4 : 1}
                side={THREE.DoubleSide}
              />
            </mesh>
            {[wedge / 2, -wedge / 2].map((angle) => (
              <mesh
                key={angle}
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
                  transparent={isAtmo}
                  opacity={isAtmo ? 0.35 : 1}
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

// --------------------------------------------------------------- orbit view
interface OrbitDef {
  id: MarsCraftId;
  radius: number;
  eccentricity: number;
  inclination: number;
  phase: number;
  speed: number;
  color: string;
  labelOffset: [number, number, number];
}

// Wide orbits around a smaller Mars (r=0.92), Mercury/Venus pattern:
// every periapsis clears the disc by ~0.6+ units.
const ORBITS: OrbitDef[] = [
  { id: 'mro', radius: 1.66, eccentricity: 0.04, inclination: 1.45, phase: 0.7, speed: 0.14, color: '#fb923c', labelOffset: [0.24, 0.44, 0] },
  { id: 'mars-odyssey', radius: 1.9, eccentricity: 0.05, inclination: 1.38, phase: 2.6, speed: 0.115, color: '#38bdf8', labelOffset: [-0.22, -0.42, 0] },
  { id: 'mars-express', radius: 2.16, eccentricity: 0.22, inclination: 1.25, phase: 4.4, speed: 0.085, color: '#a78bfa', labelOffset: [0.22, 0.44, 0] },
  { id: 'maven', radius: 2.44, eccentricity: 0.28, inclination: 1.1, phase: 1.5, speed: 0.07, color: '#f472b6', labelOffset: [-0.24, -0.44, 0] },
  { id: 'tgo', radius: 2.72, eccentricity: 0.06, inclination: 1.32, phase: 5.5, speed: 0.06, color: '#34d399', labelOffset: [0.22, 0.44, 0] },
  { id: 'hope', radius: 3.02, eccentricity: 0.3, inclination: 0.45, phase: 3.4, speed: 0.04, color: '#facc15', labelOffset: [-0.22, -0.46, 0] },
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
    for (let i = 0; i <= 160; i += 1) points.push(orbitPoint(def, (i / 160) * Math.PI * 2));
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [def]);
  return (
    <lineLoop geometry={geometry} frustumCulled={false}>
      <lineBasicMaterial color={def.color} transparent opacity={0.5} depthWrite={false} toneMapped={false} />
    </lineLoop>
  );
}

const CRAFT_BY_ID = Object.fromEntries(MARS_CRAFT.map((c) => [c.id, c]));

function OrbitCraft({
  def,
  focused,
  playing,
  onSelect,
}: {
  def: OrbitDef;
  focused: boolean;
  playing: boolean;
  onSelect: (id: MarsCraftId) => void;
}) {
  const registry = useSceneRegistry();
  const groupRef = useRef<THREE.Group>(null);
  const angleRef = useRef(def.phase);
  const [behindPlanet, setBehindPlanet] = useState(false);
  const behindRef = useRef(false);
  const craft = CRAFT_BY_ID[def.id];
  const model = craft?.model ?? null;
  useFrame((_, delta) => {
    if (playing) angleRef.current += Math.min(delta, 0.05) * def.speed;
    const pos = orbitPoint(def, angleRef.current);
    const behind = pos.z < -0.18 && Math.hypot(pos.x, pos.y) < 0.94;
    if (behind !== behindRef.current) { behindRef.current = behind; setBehindPlanet(behind); }
    if (groupRef.current) groupRef.current.position.copy(pos);
    registry.current.stations[`mars-${def.id}`] = {
      position: pos.clone(),
      radius: 0.42,
      heightRadius: 0.28,
    };
  });
  const marker = (
    <mesh
      onClick={(event) => {
        event.stopPropagation();
        onSelect(def.id);
      }}
    >
      <sphereGeometry args={[focused ? 0.078 : 0.06, 20, 14]} />
      <meshStandardMaterial color={def.color} emissive={def.color} emissiveIntensity={focused ? 1.6 : 1} roughness={0.3} />
    </mesh>
  );
  return (
    <group ref={groupRef}>
      {model ? (
        <group
          scale={focused ? 0.34 : 0.29}
          rotation={[0.25, 0.7, 0]}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(def.id);
          }}
        >
          <GlbModel url={model} fallback={marker} />
        </group>
      ) : (
        marker
      )}
      {focused && (
        <mesh>
          <torusGeometry args={[0.2, 0.012, 12, 48]} />
          <meshBasicMaterial color={def.color} transparent opacity={0.9} toneMapped={false} />
        </mesh>
      )}
      {(!behindPlanet || focused) && (
        <LabelPill
          position={def.labelOffset}
          text={craft ? craft.name.en.split('(')[0].trim() : def.id}
          accent={def.color}
          onClick={() => onSelect(def.id)}
        />
      )}
    </group>
  );
}

function MarsOrbit({
  focusCraftId,
  playing,
  onSelectCraft,
  includeGlobe = true,
}: {
  focusCraftId: MarsCraftId | null;
  playing: boolean;
  onSelectCraft: (id: MarsCraftId) => void;
  includeGlobe?: boolean;
}) {
  return (
    <group>
      {includeGlobe && <MarsGlobe scale={0.92} />}
      {ORBITS.map((def) => (
        <OrbitRing key={def.id} def={def} />
      ))}
      {ORBITS.map((def) => (
        <OrbitCraft
          key={def.id}
          def={def}
          focused={focusCraftId === def.id}
          playing={playing && !focusCraftId}
          onSelect={onSelectCraft}
        />
      ))}
    </group>
  );
}

export function MarsOrbitCrafts(props: {
  playing: boolean;
  onSelectCraft: (id: MarsCraftId) => void;
}) {
  return <MarsOrbit focusCraftId={null} includeGlobe={false} {...props} />;
}

// ------------------------------------------------------------- moons view
function MoonRock({ position, radius, label, speed, phase }: {
  position: [number, number, number];
  radius: number;
  label: string;
  speed: number;
  phase: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const angleRef = useRef(phase);
  useFrame((_, delta) => {
    angleRef.current += Math.min(delta, 0.05) * speed;
    if (ref.current) {
      const r = Math.hypot(position[0], position[2]);
      ref.current.position.set(Math.cos(angleRef.current) * r, position[1], Math.sin(angleRef.current) * r * 0.55);
      ref.current.rotation.y += Math.min(delta, 0.05) * 0.05;
    }
  });
  return (
    <group ref={ref} position={position}>
      {/* William's own Phobos/Deimos models from his Mars file. */}
      <group scale={radius}>
        <GlbModel url={label === 'Phobos' ? '/models/phobos-william.glb' : '/models/deimos-william.glb'} fallback={null} />
      </group>
      <LabelPill position={[0, radius + 0.32, 0]} text={label} accent="#d6a05a" />
    </group>
  );
}

function MarsMoons() {
  return (
    <group>
      <MarsGlobe scale={0.92} />
      <MoonRock position={[1.85, 0.35, 0]} radius={0.21} label="Phobos" speed={0.11} phase={0.4} />
      <MoonRock position={[-2.55, -0.3, 0]} radius={0.13} label="Deimos" speed={0.045} phase={2.8} />
    </group>
  );
}

// ------------------------------------------------------------- surface scene
// Real Mars terrain shape: gol3ms '16K Seamless Mars Landscape
// Terrain - Smooth Erosion' (CGTrader, royalty-free, credit in Data
// Sources and the surface panel). William supplied heightmap-1k.obj
// (105MB, 1024x1024 grid); it is baked to a 60KB 512px heightmap
// (flattened only at the lander field) that displaces the ground
// plane. Surface maps are gol3ms's own textures.zip maps supplied
// by William (colormap/normalmap/roughnessmap 8K, downscaled to
// 4K/2K/2K WebP, seamless-tiled for near-ground detail).
// Rovers/landers rest ON the ground.

function DustSky() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, '#8a5a3c');
    gradient.addColorStop(0.32, '#b57a4e');
    gradient.addColorStop(0.52, '#d9a06b');
    gradient.addColorStop(0.62, '#eec493');
    gradient.addColorStop(0.72, '#d99e66');
    gradient.addColorStop(1, '#a96f42');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 512);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <sphereGeometry args={[900, 32, 20]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} fog={false} depthWrite={false} />
    </mesh>
  );
}

function useTerrainTextures() {
  const [color, normal, rough, height] = useLoader(THREE.TextureLoader, [
    '/textures/mars-terrain-gol3ms-color.webp',
    '/textures/mars-terrain-gol3ms-normal.webp',
    '/textures/mars-terrain-gol3ms-roughness.webp',
    '/textures/mars-heightmap-gol3ms.png',
  ]);
  useMemo(() => {
    [color, normal, rough].forEach((tex) => {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(6, 5);
      tex.anisotropy = 8;
    });
    color.colorSpace = THREE.SRGBColorSpace;
  }, [color, normal, rough, height]);
  return { color, normal, rough, height };
}

// Heightmap encoding: world y = pixel / 255 * 20 - 2, covering
// x -170..170, z -170..90 (the ground plane extent).
function makeHeightSampler(image: HTMLImageElement) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(image, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;
  const at = (ix: number, iz: number) =>
    data[(Math.min(size - 1, Math.max(0, iz)) * size + Math.min(size - 1, Math.max(0, ix))) * 4] / 255 * 20 - 2;
  return (x: number, z: number): number => {
    const fx = ((x + 170) / 340) * (size - 1);
    const fz = ((z + 170) / 260) * (size - 1);
    const ix = Math.floor(fx);
    const iz = Math.floor(fz);
    const tx = fx - ix;
    const tz = fz - iz;
    return (
      at(ix, iz) * (1 - tx) * (1 - tz) + at(ix + 1, iz) * tx * (1 - tz)
      + at(ix, iz + 1) * (1 - tx) * tz + at(ix + 1, iz + 1) * tx * tz
    );
  };
}

function MarsTerrain() {
  const { color, normal, rough, height } = useTerrainTextures();
  const terrainHeight = useMemo(() => makeHeightSampler(height.image as HTMLImageElement), [height]);
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(340, 260, 160, 122);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const z = pos.getZ(i) - 40;
      pos.setY(i, terrainHeight(x, z));
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, [terrainHeight]);
  const rocks = useMemo(() => {
    let seed = 424242;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    return Array.from({ length: 260 }, () => {
      const x = (random() - 0.5) * 150;
      const z = -random() * 95 + 14;
      const s = 0.08 + Math.pow(random(), 2.2) * 0.85;
      return {
        position: [x, terrainHeight(x, z) + s * 0.25, z] as [number, number, number],
        scale: s,
        rotation: [random() * 3, random() * 3, random() * 3] as [number, number, number],
        tint: 0.75 + random() * 0.5,
      };
    });
  }, [terrainHeight]);
  const rockGeometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1, 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i += 1) {
      v.fromBufferAttribute(pos, i);
      const n = Math.sin(v.x * 12.3) * Math.cos(v.y * 9.7) * Math.sin(v.z * 14.1);
      v.multiplyScalar(1 + n * 0.28);
      v.y *= 0.72;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, [terrainHeight]);
  return (
    <group>
      <mesh geometry={geometry} receiveShadow frustumCulled={false}>
        <meshStandardMaterial
          map={color}
          normalMap={normal}
          normalScale={new THREE.Vector2(1.0, 1.0)}
          roughnessMap={rough}
          roughness={1}
          metalness={0}
        />
      </mesh>
      <MarsRocks rocks={rocks} geometry={rockGeometry} />
    </group>
  );
}

// v4.5: 260 individual rock meshes (each own material + shadow pass)
// could freeze low-power tabs on Mars surface entry; one InstancedMesh.
function MarsRocks({ rocks, geometry }: { rocks: { position: [number, number, number]; scale: number; rotation: [number, number, number]; tint: number }[]; geometry: THREE.BufferGeometry }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const matrix = new THREE.Matrix4();
    const quaternion = new THREE.Quaternion();
    const euler = new THREE.Euler();
    rocks.forEach((rock, i) => {
      euler.set(rock.rotation[0], rock.rotation[1], rock.rotation[2]);
      quaternion.setFromEuler(euler);
      matrix.compose(
        new THREE.Vector3(...rock.position),
        quaternion,
        new THREE.Vector3(rock.scale, rock.scale, rock.scale),
      );
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, new THREE.Color('#8a4a2c').multiplyScalar(rock.tint));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [rocks]);
  return (
    <instancedMesh ref={ref} args={[geometry, undefined, rocks.length]} castShadow receiveShadow frustumCulled={false}>
      <meshStandardMaterial roughness={1} metalness={0} flatShading />
    </instancedMesh>
  );
}

const LANDER_LABELS: Record<string, string> = Object.fromEntries(
  MARS_LANDER_CONTENT.map((craft) => [
    craft.id,
    `${craft.name.en} · ${craft.launchDate.slice(0, 4)}`,
  ]),
);

function SlotRing({ label }: { label: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.05;
      ref.current.scale.setScalar(s);
    }
  });
  return (
    <group ref={ref}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
        <torusGeometry args={[1.05, 0.045, 12, 56]} />
        <meshBasicMaterial color="#fb923c" transparent opacity={0.95} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.75, 0]}>
        <sphereGeometry args={[0.14, 18, 12]} />
        <meshStandardMaterial color="#fb923c" emissive="#ea580c" emissiveIntensity={1.1} />
      </mesh>
      <LabelPill position={[0, 1.55, 0]} text={label} accent="#fb923c" />
    </group>
  );
}

function SurfaceCraft({
  lander,
  onOpenLander,
  single = false,
}: {
  lander: (typeof MARS_LANDERS)[number];
  onOpenLander: (id: string) => void;
  single?: boolean;
}) {
  const { lang } = useI18n();
  const small = lander.id === 'ingenuity' || lander.id === 'sojourner';
  const scale = small ? 1.35 : lander.id === 'spirit' ? 1.45 : 2.3; // Spirit GLB is 2.28m wide vs Opportunity 1.37m
  const groundY = 0.82; // sampled gol3ms heightmap at every lander pad
  const labelY = groundY + scale * 0.72 + 0.85;
  return (
    <group>
      <group
        position={[lander.position[0], groundY, lander.position[2]]}
        rotation={[0, lander.rotationY, 0]}
        onClick={(event) => {
          event.stopPropagation();
          onOpenLander(lander.id);
        }}
      >
        {lander.model ? (
          <group scale={scale}>
            <GlbModel
              ground
              url={lander.model}
              fallback={<SlotRing label={lang === 'my' ? 'model လာမည်' : 'model coming'} />}
            />
          </group>
        ) : (
          <SlotRing label={lang === 'my' ? 'model လာမည်' : 'model coming'} />
        )}
      </group>
      <mesh
        position={[lander.position[0], groundY + 0.02, lander.position[2]]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <circleGeometry args={[small ? 0.95 : 1.6, 40]} />
        <meshBasicMaterial color="#2e1408" transparent opacity={0.3} depthWrite={false} />
      </mesh>
      <LabelPill
        position={[lander.position[0], labelY, lander.position[2]]}
        text={`${LANDER_LABELS[lander.id] ?? lander.id}${single ? '' : lang === 'my' ? ' (နှိပ်ပါ)' : ' (tap)'}`}
        accent="#fb923c"
        onClick={() => onOpenLander(lander.id)}
      />
    </group>
  );
}

function MarsSurface({
  onOpenLander,
  singleLanderId = null,
}: {
  onOpenLander: (id: string) => void;
  singleLanderId?: string | null;
}) {
  const { lang } = useI18n();
  const scene = useThree((state) => state.scene);
  useEffect(() => {
    scene.fog = new THREE.Fog(new THREE.Color('#cf925e'), 45, 420);
    scene.background = new THREE.Color('#dfa96e');
    return () => {
      scene.fog = null;
      scene.background = new THREE.Color('#02030a');
    };
  }, [scene]);
  return (
    <group>
      <DustSky />
      {/* Pale small Sun in the butterscotch sky */}
      <mesh position={[-120, 95, -420]} frustumCulled={false}>
        <circleGeometry args={[17, 40]} />
        <meshBasicMaterial color="#fff3da" fog={false} toneMapped={false} />
      </mesh>
      <Suspense
        fallback={
          <LabelPill
            position={[0, 1.4, -9]}
            text={lang === 'my' ? 'Mars မျက်နှာပြင် လာနေပါတယ်…' : 'Mars surface loading…'}
          />
        }
      >
        <MarsTerrain />
      </Suspense>
      {/* Olympus Mons — William's supplied real model (Sketchfab
          CC-BY-4.0, SebastianSosnowski), lazy-loaded, on the horizon.
          Model disc is ~1.9 wide / 0.31 tall, base at y=-0.19. */}
      <group position={[-30, -4.5, -238]} scale={82}>
        <GlbModel
          ground
          hideDark
          tint="#a34d28"
          url="/models/olympus-mons-william.glb"
          fallback={<LabelPill position={[0, 0.4, 0]} text={lang === 'my' ? 'Olympus Mons model လာနေပါတယ်…' : 'Olympus Mons model loading…'} />}
        />
      </group>
      {MARS_FEATURES.map(g=><LabelPill key={g.name} position={g.pos} text={`📍 ${g.name}`} accent="#fb923c" />)}
      {MARS_LANDERS.filter((lander) => !singleLanderId || lander.id === singleLanderId).map((lander) => (
        <SurfaceCraft key={lander.id} lander={lander} onOpenLander={onOpenLander} single={!!singleLanderId} />
      ))}
      <directionalLight
        position={[-28, 38, -34]}
        intensity={3.0}
        color="#ffe3c2"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-left={-34}
        shadow-camera-right={34}
        shadow-camera-top={34}
        shadow-camera-bottom={-34}
        shadow-camera-near={10}
        shadow-camera-far={220}
      />
      <hemisphereLight intensity={0.85} color="#eec493" groundColor="#5a2e16" />
      <ambientLight intensity={0.22} color="#d99e66" />
    </group>
  );
}

export interface MarsStageProps {
  view: MarsView;
  explode: number;
  selectedLayerId: MarsLayerId;
  onSelectLayer: (id: MarsLayerId) => void;
  focusCraftId: MarsCraftId | null;
  onSelectCraft: (id: MarsCraftId) => void;
  playing: boolean;
  showLabels: boolean;
  onOpenLander: (id: string) => void;
  singleLanderId?: string | null;
}

export function MarsStage({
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
}: MarsStageProps) {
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
      {(view === 'info' || view === 'spacecraft') && <MarsGlobe />}
      {view === 'moons' && <MarsMoons />}
      {view === 'layers' && (
        <MarsLayers
          explode={explode}
          selectedLayerId={selectedLayerId}
          onSelectLayer={onSelectLayer}
          showLabels={showLabels}
        />
      )}
      {view === 'orbit' && (
        <MarsOrbit focusCraftId={focusCraftId} playing={playing} onSelectCraft={onSelectCraft} />
      )}
      {view === 'surface' && <MarsSurface onOpenLander={onOpenLander} singleLanderId={singleLanderId} />}
    </group>
  );
}
