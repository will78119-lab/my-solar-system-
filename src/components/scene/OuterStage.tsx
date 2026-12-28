import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Html } from '@react-three/drei';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { OUTER_BODIES, MOON_SURFACE, type OuterBodyId, type OuterView } from '../../data/outer';
import { MOON_SURFACES, resolveMoonSurface, type MoonSurfaceDef } from '../../data/moonSurfaces';
import { MOON_TEXTURES } from '../../data/moonTextures';
import { MOON_GEOGRAPHY } from '../../data/geography';
import { SPACECRAFT_BY_ID, SPACECRAFT_DEF_BY_ID } from '../../data/spacecraft';
import { useI18n } from '../../i18n';
import { useSceneRegistry } from './registry';
import { GlbModel } from './SpacecraftStage';

/** v4.0 generic stage for Jupiter/Saturn/Uranus/Neptune/Sun + Titan and
 *  Moon surfaces. HQ real textures (Solar System Scope CC BY 4.0, Titan
 *  NASA PIA22770), real downloaded craft models, labelled slots where no
 *  licence-clean model exists — never procedural spacecraft. */

export const OUTER_TEXTURES: Record<OuterBodyId, string> = {
  jupiter: '/textures/4k_jupiter.webp',
  saturn: '/textures/4k_saturn.webp',
  uranus: '/textures/2k_uranus.webp',
  neptune: '/textures/2k_neptune.webp',
  sun: '/textures/4k_sun.webp',
};

function LabelPill({ position, text, accent = '#7dd3fc', onClick }: {
  position: [number, number, number]; text: string; accent?: string; onClick?: () => void;
}) {
  return (
    <Html position={position} center zIndexRange={[30, 0]} wrapperClass="pointer-events-none">
      <button type="button" onClick={onClick}
        className="pointer-events-auto max-w-[42vw] truncate whitespace-nowrap rounded-full border px-1.5 py-0.5 text-[9px] font-semibold leading-[1.6] text-white shadow-lg"
        style={{ borderColor: `${accent}88`, background: 'rgba(6,10,25,0.88)' }}>
        {text}
      </button>
    </Html>
  );
}

function SaturnRings({scale}:{scale:number}){
 const tex=useLoader(THREE.TextureLoader,'/textures/4k_saturn_ring_hq.webp');
 const geo=useMemo(()=>{const g=new THREE.RingGeometry(1.24,2.3,256,1);const pos=g.attributes.position;const uv=g.attributes.uv;
  for(let i=0;i<pos.count;i++){const r=Math.hypot(pos.getX(i),pos.getY(i));uv.setXY(i,(r-1.24)/1.06,0.5);} return g;},[]);
 useMemo(()=>{tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=16;},[tex]);
 return <mesh geometry={geo} rotation={[-Math.PI/2+0.42,0,0]} scale={scale} castShadow receiveShadow renderOrder={3} frustumCulled={false}>
  <meshStandardMaterial map={tex} emissiveMap={tex} emissive="#ffe9c4" emissiveIntensity={0.55} color="#fff3d6" transparent opacity={1} alphaTest={0.03} side={THREE.DoubleSide} depthWrite={false} roughness={0.85} metalness={0}/></mesh>;
}
function TexturedGlobe({ bodyId, scale = 1.15, tilt = 0 }: { bodyId: OuterBodyId; scale?: number; tilt?: number }) {
  const tex = useLoader(THREE.TextureLoader, OUTER_TEXTURES[bodyId]);
  useMemo(() => { tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16; }, [tex]);
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.y += Math.min(delta, 0.05) * 0.02; });
  const isSun = bodyId === 'sun';
  return (
    <group rotation={[0, 0, tilt]}>
      <group ref={ref}>
        <mesh scale={scale} castShadow receiveShadow>
          <sphereGeometry args={[1, 96, 64]} />
          {isSun ? (
            <meshBasicMaterial map={tex} toneMapped={false} color="#ffd9a0" />
          ) : (
            <meshStandardMaterial map={tex} roughness={0.95} metalness={0} />
          )}
        </mesh>
      </group>
      {isSun && [1.06, 1.18].map((s, i) => (
        <mesh key={s} scale={scale * s}>
          <sphereGeometry args={[1, 48, 32]} />
          <meshBasicMaterial color={i ? '#ff7a1f' : '#ffb03a'} transparent opacity={i ? 0.1 : 0.16}
            blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.BackSide} />
        </mesh>
      ))}
      {bodyId === 'saturn' && <SaturnRings scale={scale} />}
      {(bodyId === 'uranus' || bodyId === 'neptune' || bodyId === 'jupiter') && (
        <mesh rotation={[-Math.PI / 2 + (bodyId === 'uranus' ? 1.35 : 0.25), 0, 0]} scale={scale}>
          <ringGeometry args={[1.55, bodyId === 'uranus' ? 2.0 : 1.8, 96, 1]} />
          <meshBasicMaterial color={bodyId === 'uranus' ? '#bfe8ec' : '#9db8e8'} transparent
            opacity={bodyId === 'uranus' ? 0.35 : 0.14} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
}

function Globe({ bodyId, scale, tilt }: { bodyId: OuterBodyId; scale?: number; tilt?: number }) {
  return (
    <Suspense fallback={
      <mesh scale={scale ?? 1.15}><sphereGeometry args={[1, 48, 32]} />
        <meshStandardMaterial color={OUTER_BODIES[bodyId].accent} roughness={0.9} /></mesh>
    }>
      <TexturedGlobe bodyId={bodyId} scale={scale} tilt={tilt} />
    </Suspense>
  );
}

const TILTS: Record<OuterBodyId, number> = { jupiter: 0.05, saturn: 0.47, uranus: 1.71, neptune: 0.49, sun: 0.13 };

function Layers({ bodyId, explode, selectedLayerId, onSelectLayer }: {
  bodyId: OuterBodyId; explode: number; selectedLayerId: string; onSelectLayer: (id: string) => void;
}) {
  const body = OUTER_BODIES[bodyId];
  const wedge = 1.35;
  const phiStart = Math.PI / 2 + wedge / 2;
  const phiLength = Math.PI * 2 - wedge;
  const base = 1.12;
  const layers = body.layers.filter((l) => l.radiusFrac <= 1.02);
  return (
    <group rotation={[0.08, -0.35, TILTS[bodyId] * 0.4]}>
      {layers.map((layer, index) => {
        const radius = Math.max(layer.radiusFrac, 0.08) * base;
        const offsetX = explode * index * 0.3 - explode * (layers.length - 1) * 0.15;
        const selected = layer.id === selectedLayerId;
        const outer = index === 0;
        return (
          <group key={layer.id} position={[offsetX, 0, 0]}>
            <mesh castShadow receiveShadow onClick={(e) => { e.stopPropagation(); onSelectLayer(layer.id); }}>
              <sphereGeometry args={[radius, 64, 40, phiStart, phiLength]} />
              <meshStandardMaterial color={layer.color} roughness={0.75} metalness={0.08}
                emissive={selected ? layer.color : '#000000'} emissiveIntensity={selected ? 0.25 : 0}
                transparent={outer} opacity={outer ? 0.92 : 1} side={THREE.DoubleSide} />
            </mesh>
            {[wedge / 2, -wedge / 2].map((angle) => (
              <mesh key={angle} rotation={[0, Math.PI / 2 - angle, 0]}
                onClick={(e) => { e.stopPropagation(); onSelectLayer(layer.id); }}>
                <circleGeometry args={[radius, 48, -Math.PI / 2, Math.PI]} />
                <meshStandardMaterial color={layer.color} roughness={0.85}
                  emissive={selected ? layer.color : '#000000'} emissiveIntensity={selected ? 0.32 : 0.07}
                  side={THREE.DoubleSide} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}

interface OrbitDef { id: string; radius: number; incl: number; phase: number; speed: number; color: string }
const ORBIT_COLORS = ['#fbbf24', '#38bdf8', '#a78bfa', '#f472b6', '#34d399', '#fb923c', '#7dd3fc', '#facc15', '#c4b5fd', '#6ee7b7'];

function orbitDefs(bodyId: OuterBodyId): OrbitDef[] {
  return OUTER_BODIES[bodyId].craftIds.map((id, i) => ({
    id, radius: 1.75 + i * 0.24, incl: 0.25 + (i % 5) * 0.24,
    phase: i * 2.4, speed: 0.11 / (1 + i * 0.22), color: ORBIT_COLORS[i % ORBIT_COLORS.length],
  }));
}
function orbitPoint(def: OrbitDef, angle: number): THREE.Vector3 {
  const x = Math.cos(angle) * def.radius;
  const z = -Math.sin(angle) * def.radius;
  return new THREE.Vector3(x, -z * Math.sin(def.incl) * 0.55, z * Math.cos(def.incl));
}

function OrbitCraft({ def, focused, playing, onSelect }: {
  def: OrbitDef; focused: boolean; playing: boolean; onSelect: (id: string) => void;
}) {
  const registry = useSceneRegistry();
  const groupRef = useRef<THREE.Group>(null);
  const angleRef = useRef(def.phase);
  const [behind, setBehind] = useState(false);
  const behindRef = useRef(false);
  const model = SPACECRAFT_DEF_BY_ID[def.id]?.model ?? null;
  const name = SPACECRAFT_BY_ID[def.id]?.name.en.split('(')[0].trim() ?? def.id;
  useFrame((_, delta) => {
    if (playing) angleRef.current += Math.min(delta, 0.05) * def.speed;
    const pos = orbitPoint(def, angleRef.current);
    const b = pos.z < -0.2 && Math.hypot(pos.x, pos.y) < 1.2;
    if (b !== behindRef.current) { behindRef.current = b; setBehind(b); }
    if (groupRef.current) groupRef.current.position.copy(pos);
    registry.current.stations[`outer-${def.id}`] = { position: pos.clone(), radius: 0.45, heightRadius: 0.3 };
  });
  const marker = (
    <mesh onClick={(e) => { e.stopPropagation(); onSelect(def.id); }}>
      <sphereGeometry args={[focused ? 0.08 : 0.06, 20, 14]} />
      <meshStandardMaterial color={def.color} emissive={def.color} emissiveIntensity={focused ? 1.6 : 1} roughness={0.3} />
    </mesh>
  );
  return (
    <group ref={groupRef}>
      {model ? (
        <group scale={focused ? 0.38 : 0.32} rotation={[0.25, 0.7, def.id === 'huygens' ? Math.PI / 2 : 0]}
          onClick={(e) => { e.stopPropagation(); onSelect(def.id); }}>
          <GlbModel url={model} fallback={marker} />
        </group>
      ) : marker}
      {focused && (
        <mesh><torusGeometry args={[0.22, 0.012, 12, 48]} />
          <meshBasicMaterial color={def.color} transparent opacity={0.9} toneMapped={false} /></mesh>
      )}
      {(!behind || focused) && (
        <LabelPill position={[0.2, 0.42, 0]} text={name} accent={def.color} onClick={() => onSelect(def.id)} />
      )}
    </group>
  );
}

export function OuterOrbitCrafts({ bodyId, playing, onSelectCraft }: {
  bodyId: OuterBodyId; playing: boolean; onSelectCraft: (id: string) => void;
}) {
  const defs = useMemo(() => orbitDefs(bodyId), [bodyId]);
  return (
    <group>
      {defs.map((def) => {
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 128; i += 1) pts.push(orbitPoint(def, (i / 128) * Math.PI * 2));
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        return (
          <lineLoop key={`ring-${def.id}`} geometry={geo} frustumCulled={false}>
            <lineBasicMaterial color={def.color} transparent opacity={0.4} depthWrite={false} toneMapped={false} />
          </lineLoop>
        );
      })}
      {defs.map((def) => (
        <OrbitCraft key={def.id} def={def} focused={false} playing={playing} onSelect={onSelectCraft} />
      ))}
    </group>
  );
}

const MAJOR_MOONS: Partial<Record<OuterBodyId, { name: string; r: number; dist: number; color: string; speed: number }[]>> = {
  jupiter: [
    { name: 'Io', r: 0.17, dist: 1.9, color: '#e8d27a', speed: 0.14 },
    { name: 'Europa', r: 0.15, dist: 2.35, color: '#e6ddd2', speed: 0.1 },
    { name: 'Ganymede', r: 0.24, dist: 2.85, color: '#a99f92', speed: 0.07 },
    { name: 'Callisto', r: 0.22, dist: 3.4, color: '#8a7f72', speed: 0.045 },
  ],
  saturn: [
    { name: 'Mimas', r: 0.09, dist: 2.6, color: '#cfc8bd', speed: 0.13 },
    { name: 'Enceladus', r: 0.11, dist: 2.95, color: '#f2f6f8', speed: 0.1 },
    { name: 'Tethys', r: 0.13, dist: 3.25, color: '#ddd6c8', speed: 0.08 },
    { name: 'Dione', r: 0.13, dist: 3.55, color: '#d8d2c4', speed: 0.065 },
    { name: 'Rhea', r: 0.15, dist: 3.9, color: '#e2dccf', speed: 0.05 },
    { name: 'Titan', r: 0.26, dist: 4.35, color: '#e8a34c', speed: 0.035 },
    { name: 'Iapetus', r: 0.15, dist: 4.85, color: '#b8a88e', speed: 0.025 },
  ],
  uranus: [
    { name: 'Miranda', r: 0.1, dist: 1.85, color: '#c9d4d6', speed: 0.12 },
    { name: 'Ariel', r: 0.13, dist: 2.25, color: '#d5dee0', speed: 0.09 },
    { name: 'Umbriel', r: 0.13, dist: 2.65, color: '#9aa5a8', speed: 0.07 },
    { name: 'Titania', r: 0.17, dist: 3.1, color: '#c4b8a8', speed: 0.05 },
    { name: 'Oberon', r: 0.16, dist: 3.55, color: '#b5a894', speed: 0.04 },
  ],
  neptune: [
    { name: 'Proteus', r: 0.11, dist: 1.95, color: '#a8b4c4', speed: 0.1 },
    { name: 'Triton', r: 0.2, dist: 2.6, color: '#e8d8cc', speed: 0.06 },
    { name: 'Nereid', r: 0.09, dist: 3.4, color: '#b8c4d4', speed: 0.03 },
  ],
};

function MoonBall({ moon, phase, onDescend }: { moon: NonNullable<(typeof MAJOR_MOONS)[OuterBodyId]>[number]; phase: number; onDescend?: (id:string)=>void }) {
  const ref = useRef<THREE.Group>(null);
  const texUrl = MOON_TEXTURES[moon.name.toLowerCase()];
  const tex = useMemo(() => {
    if (!texUrl) return null;
    const t = new THREE.TextureLoader().load(texUrl);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }, [texUrl]);
  const shape: [number, number, number] = moon.name === 'Proteus' ? [1.3, 0.82, 0.95]
    : moon.name === 'Nereid' ? [1.18, 0.9, 1] : moon.name === 'Mimas' ? [1.05, 0.95, 1] : [1, 1, 1];
  const angle = useRef(phase);
  useFrame((_, delta) => {
    angle.current += Math.min(delta, 0.05) * moon.speed;
    if (ref.current) ref.current.position.set(Math.cos(angle.current) * moon.dist, Math.sin(angle.current * 0.7) * 0.18, Math.sin(angle.current) * moon.dist * 0.55);
  });
  return (
    <group ref={ref}>
      <mesh castShadow receiveShadow scale={shape} onClick={(e)=>{e.stopPropagation();onDescend?.(moon.name.toLowerCase());}}>
        <sphereGeometry args={[moon.r, 48, 32]} />
        <meshStandardMaterial map={tex ?? undefined} bumpMap={tex ?? undefined} bumpScale={0.6}
          color={tex ? '#ffffff' : moon.color} roughness={0.95} />
      </mesh>
      <LabelPill position={[0, moon.r + 0.3, 0]} text={`⬇ ${moon.name}`} accent="#fbbf24" onClick={()=>onDescend?.(moon.name.toLowerCase())} />
    </group>
  );
}

// ---------------------------------------------------------- Titan / Moon surface
function SurfaceTerrain({ def }: { def: MoonSurfaceDef }) {
  const tex = useLoader(THREE.TextureLoader, def.id === 'moon' ? '/textures/moon_nearside_lroc.webp' : (MOON_TEXTURES[def.id] ?? '/textures/moon-rhea.webp'));
  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.MirroredRepeatWrapping; tex.wrapT = THREE.MirroredRepeatWrapping;
    tex.repeat.set(def.id === 'moon' ? 5 : 10, def.id === 'moon' ? 4 : 7); tex.anisotropy = 16;
  }, [tex]);
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(340, 260, 180, 140);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i); const z = pos.getZ(i) - 40;
      const d = Math.hypot(x, z + 18);
      const flat = THREE.MathUtils.smoothstep(d, 26, 70);
      const h = (Math.sin(x * 0.055) * Math.cos(z * 0.045) * 3.2 + Math.sin(x * 0.16 + z * 0.11) * 1.1) * flat - 1.2;
      pos.setY(i, h); pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);
  return (
    <mesh geometry={geometry} receiveShadow frustumCulled={false}>
      <meshStandardMaterial map={tex} color={def.id === 'moon' || MOON_TEXTURES[def.id] ? (def.id === 'moon' ? def.ground : '#ffffff') : def.ground} roughness={1} metalness={0} />
    </mesh>
  );
}

function SkyDome({ def }: { def: MoonSurfaceDef }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas'); canvas.width = 64; canvas.height = 512;
    const ctx = canvas.getContext('2d')!;
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, def.sky[0]); g.addColorStop(0.72, def.sky[1]); g.addColorStop(1, def.fog);
    ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 512);
    const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; return tex;
  }, [def]);
  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <sphereGeometry args={[900, 32, 20]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} fog={false} depthWrite={false} />
    </mesh>
  );
}

export const SURFACE_CRAFT_POSITIONS: Record<string, [number, number, number]> = {};
function surfacePositions(ids: string[]): [number, number, number][] {
  return ids.map((id, i) => {
    const col = i % 5; const row = Math.floor(i / 5);
    const pos: [number, number, number] = [(col - 2) * 11, -1.2, -14 - row * 13];
    SURFACE_CRAFT_POSITIONS[id] = pos;
    return pos;
  });
}

function SurfaceCraft({ id, position, onOpen, single }: {
  id: string; position: [number, number, number]; onOpen: (id: string) => void; single?: boolean;
}) {
  const { lang } = useI18n();
  const def = SPACECRAFT_DEF_BY_ID[id];
  const name = SPACECRAFT_BY_ID[id]?.name.en.split('(')[0].trim() ?? id;
  const slot = (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
        <ringGeometry args={[1.1, 1.35, 48]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.85} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.1, 0]}>
        <sphereGeometry args={[0.22, 20, 14]} />
        <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={1.2} roughness={0.3} />
      </mesh>
    </group>
  );
  return (
    <group position={position}>
      <group scale={single ? 3.2 : 2.4} rotation={[0, 0.6, id === 'huygens' ? Math.PI / 2 : 0]}
        position={[0, def?.model ? 1.2 : 0, 0]}
        onClick={(e) => { e.stopPropagation(); onOpen(id); }}>
        {def?.model ? <GlbModel url={def.model} fallback={slot} /> : slot}
      </group>
      <LabelPill position={[0, 3.1, 0]} text={def?.model ? name : `${name} — ${lang === 'my' ? 'model လာမည်' : 'model coming'}`}
        accent="#fbbf24" onClick={() => onOpen(id)} />
    </group>
  );
}

function EarthSkyBall(){
 const tex=useLoader(THREE.TextureLoader,'/textures/2k_earth_daymap.jpg');
 useMemo(()=>{tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;},[tex]);
 return <mesh scale={10}><sphereGeometry args={[1,48,32]}/><meshStandardMaterial map={tex} roughness={0.9}/></mesh>;
}
function SurfaceFeatures({def}:{def:MoonSurfaceDef}){
 const items=useMemo(()=>Array.from({length:90},(_,i)=>{const a=i*2.399;const r=18+(i%37)*2.4;return{x:Math.cos(a)*r,z:-20+Math.sin(a)*r*0.55,s:0.5+((i*37)%10)/7};}),[]);
 return <group>{items.map((it,i)=><mesh key={i} position={[it.x,-1.05,it.z]} scale={[it.s,it.s*(def.feature==='cliffs'?2.2:0.7),it.s]} castShadow receiveShadow>
   {def.feature==='volcano'||def.feature==='plumes'?<coneGeometry args={[1.6,3.2,7]}/>:<dodecahedronGeometry args={[1.3,0]}/>}
   <meshStandardMaterial color={i%5?def.ground:def.accent} roughness={1} flatShading/></mesh>)}
  {(def.feature==='ice'||def.feature==='plumes')&&[-28,-8,14,34].map((x,i)=><mesh key={x} position={[x,-0.55,-24-i*7]} rotation={[-Math.PI/2,0,0.5+i*0.35]}>
   <planeGeometry args={[46,0.55]}/><meshBasicMaterial color={def.accent} transparent opacity={0.75}/></mesh>)}
  {def.feature==='plumes'&&[-18,16].map(x=><mesh key={x} position={[x,7,-42]}><coneGeometry args={[3,16,20,1,true]}/>
   <meshBasicMaterial color="#e0f2fe" transparent opacity={0.28} depthWrite={false}/></mesh>)}
  <group position={[-58,42,-135]}>
   {def.parent==='earth'
     ? <EarthSkyBall/>
     : <TexturedGlobe bodyId={def.parent} scale={def.parent==='jupiter'?17:def.parent==='saturn'?14:10} tilt={TILTS[def.parent]}/>}
  </group>
 </group>;
}
function DescentGroup({children}:{children:React.ReactNode}){
 const ref=useRef<THREE.Group>(null);const start=useRef<number|null>(null);
 useFrame(({clock})=>{if(start.current===null)start.current=clock.elapsedTime;const t=Math.min(1,(clock.elapsedTime-start.current)/3);const e=1-Math.pow(1-t,3);
  if(ref.current){ref.current.position.y=-26*(1-e);ref.current.scale.setScalar(0.72+0.28*e);ref.current.rotation.x=0.08*(1-e);}});
 return <group ref={ref}>{children}</group>;
}
export function SurfaceStage({ kind, singleId, onOpenCraft }: {
  kind: string; singleId?: string | null; onOpenCraft: (id: string) => void;
}) {
  const { scene } = useThree();
  const def = MOON_SURFACES[kind] ?? resolveMoonSurface(kind) ?? MOON_SURFACES.moon;
  const ids = def.id === 'moon' ? MOON_SURFACE.craftIds : def.craftIds;
  useEffect(() => {
    scene.fog = new THREE.FogExp2(def.fog, def.id === 'titan' ? 0.0045 : 0.0015);
    return () => { scene.fog = null; };
  }, [scene, def]);
  const positions = surfacePositions(ids);
  const shown = singleId ? ids.filter((id) => id === singleId) : ids;
  return (
    <DescentGroup>
      <SkyDome def={def} />
      <Suspense fallback={null}><SurfaceTerrain def={def} /><SurfaceFeatures def={def} />{(MOON_GEOGRAPHY[def.id]??[]).map(g=><LabelPill key={g.name} position={[Math.max(-30,Math.min(30,g.pos[0])),g.pos[1],g.pos[2]]} text={`📍 ${g.name}`} accent="#fbbf24" />)}</Suspense>
      {/* Earth Moon: William's supplied real surface scan (Apollo 15 & 17
          Moon 15–26°N textured scan, Sketchfab CC-BY-4.0 by -Arthur-),
          lazy-loaded over the LROC apron. Bounds x[-37,22.7] y[-0.56,21.4]
          z[-6.2,9]; scaled/offset so the scan surface sits at craft level. */}
      {def.id === 'moon' && [-179.1, 0, 179.1].flatMap((cx, ix) =>
        [-130.8, -39.6].map((cz, iz) => {
          const sx = ix % 2 ? -3 : 3;
          const sz = iz % 2 ? -6 : 6;
          return (
            <group key={`${ix}-${iz}`}
              position={[cx + (sx > 0 ? 21.6 : -21.45), -4.67, cz + (sz > 0 ? -8.4 : 8.4)]}
              scale={[sx, 0.18, sz]}>
              <GlbModel url="/models/moon-surface-william.glb" fallback={null} />
            </group>
          );
        }),
      )}
      <directionalLight position={[30, 42, 18]} intensity={def.id === 'titan' ? 2.2 : 3.2}
        color={def.id === 'titan' ? '#ffd9a8' : '#ffffff'} castShadow
        shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
      <hemisphereLight intensity={def.id === 'titan' ? 0.85 : 0.5}
        color={def.sky[1]} groundColor="#1a1208" />
      {shown.map((id) => (
        <SurfaceCraft key={id} id={id} single={Boolean(singleId)}
          position={singleId ? [0, -1.2, -16] : positions[ids.indexOf(id)]} onOpen={onOpenCraft} />
      ))}
    </DescentGroup>
  );
}

export function OuterStage({ bodyId, view, explode, selectedLayerId, onSelectLayer, focusCraftId, onSelectCraft, playing, onOpenCraft, onDescendMoon }: {
  bodyId: OuterBodyId; view: OuterView; explode: number; selectedLayerId: string;
  onSelectLayer: (id: string) => void; focusCraftId: string | null;
  onSelectCraft: (id: string | null) => void; playing: boolean; onOpenCraft: (id: string) => void; onDescendMoon?: (id: string) => void;
}) {
  const defs = useMemo(() => orbitDefs(bodyId), [bodyId]);
  if (view === 'surface') {
    const moonDef = resolveMoonSurface(bodyId, focusCraftId);
    if (moonDef) return <SurfaceStage kind={moonDef.id} onOpenCraft={onOpenCraft} />;
    return <group><directionalLight position={[6, 4, 7]} intensity={3.2} color="#fff4e0" /><TexturedGlobe bodyId={bodyId} scale={1.15} tilt={TILTS[bodyId]} /></group>;
  }
  return (
    <group>
      <directionalLight position={[6, 4, 7]} intensity={3.2} color="#fff4e0" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} />
      <directionalLight position={[-7, -2, 5]} intensity={0.9} color="#7fb2ff" />
      <hemisphereLight intensity={0.55} color="#bcd6ff" groundColor="#1a1208" />
      {view === 'layers' ? (
        <Layers bodyId={bodyId} explode={explode} selectedLayerId={selectedLayerId} onSelectLayer={onSelectLayer} />
      ) : view === 'orbit' ? (
        <>
          <Globe bodyId={bodyId} scale={bodyId === 'saturn' ? 0.6 : 0.92} tilt={TILTS[bodyId]} />
          {defs.map((def) => {
            const pts: THREE.Vector3[] = [];
            for (let i = 0; i <= 128; i += 1) pts.push(orbitPoint(def, (i / 128) * Math.PI * 2));
            const geo = new THREE.BufferGeometry().setFromPoints(pts);
            return (
              <lineLoop key={`ring-${def.id}`} geometry={geo} frustumCulled={false}>
                <lineBasicMaterial color={def.color} transparent opacity={0.45} depthWrite={false} toneMapped={false} />
              </lineLoop>
            );
          })}
          {defs.map((def) => (
            <OrbitCraft key={def.id} def={def} focused={focusCraftId === def.id}
              playing={playing && !focusCraftId} onSelect={(id) => onSelectCraft(id)} />
          ))}
        </>
      ) : view === 'moons' ? (
        <>
          <Globe bodyId={bodyId} scale={bodyId === 'saturn' ? 0.58 : 0.85} tilt={TILTS[bodyId]} />
          {(MAJOR_MOONS[bodyId] ?? []).map((moon, i) => (
            <MoonBall key={moon.name} moon={moon} phase={i * 1.7} onDescend={onDescendMoon} />
          ))}
        </>
      ) : (
        <Globe bodyId={bodyId} scale={bodyId === 'saturn' ? 0.62 : 1.15} tilt={TILTS[bodyId]} />
      )}
    </group>
  );
}
