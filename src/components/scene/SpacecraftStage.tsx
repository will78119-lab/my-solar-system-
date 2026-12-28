import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Html } from '@react-three/drei';
import { useI18n } from '../../i18n';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import type { SpacecraftDef } from '../../data/spacecraft';
import { useSceneRegistry } from './registry';
import { HubbleModel, IssModel, TiangongModel } from './stationModels';

/** Generic meshopt GLB loader with shadows + tuned env intensity. */
function GlbScene({ url, neutralize = false, ground = false, tint, hideDark = false }: { url: string; neutralize?: boolean; ground?: boolean; tint?: string; hideDark?: boolean }) {
  const gltf = useLoader(GLTFLoader, url, (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });
  const scene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    clone.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        // Clone materials per instance: shared cached materials must never
        // leak one planet's tint/settings into another (Mercury/Venus).
        const cloned = (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).map(
          (material) => material.clone(),
        );
        mesh.material = Array.isArray(mesh.material) ? cloned : cloned[0];
        cloned.forEach((material) => {
          const standard = material as THREE.MeshStandardMaterial;
          // Olympus Mons: its black base slab/underside is a separate
          // untextured near-black material — hide it so no slab edge shows.
          if (hideDark && !standard.map && standard.color && standard.color.r < 0.03 && standard.color.g < 0.03 && standard.color.b < 0.03) mesh.visible = false;
          if (tint && standard.color) standard.color.multiply(new THREE.Color(tint));
          if ('envMapIntensity' in standard) standard.envMapIntensity = neutralize ? 0.35 : 0.85;
          if (standard.map) standard.map.anisotropy = 8;
          if (neutralize && 'color' in standard) {
            standard.color.set('#ffffff');
            standard.roughness = Math.max(standard.roughness ?? 0.9, 0.9);
            standard.metalness = 0;
          }
        });
      }
    });
    if (ground) {
      // Exact grounding: shift so the model's lowest point (wheel/leg
      // bottom) sits at local y=0, whatever its authored bbox offset.
      const box = new THREE.Box3().setFromObject(clone);
      if (Number.isFinite(box.min.y)) clone.position.y -= box.min.y;
    }
    return clone;
  }, [gltf, neutralize, ground, tint, hideDark]);
  return <primitive object={scene} />;
}

class GlbErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Lazy GLB with a procedural/placeholder fallback while loading and on
 * error, so the scene never breaks waiting on a model download.
 */
export function preloadGlb(url: string) {
  useLoader.preload(GLTFLoader, url, (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });
}

export function GlbModel({ url, fallback, neutralize = false, ground = false, tint, hideDark = false }: { url: string; fallback: ReactNode; neutralize?: boolean; ground?: boolean; tint?: string; hideDark?: boolean }) {
  return (
    <GlbErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <GlbScene key={url} url={url} neutralize={neutralize} ground={ground} tint={tint} hideDark={hideDark} />
      </Suspense>
    </GlbErrorBoundary>
  );
}

/** Simple gold-bus probe placeholder for craft without a procedural model. */
function ProbePlaceholder() {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.22, 0.22, 0.3]} />
        <meshStandardMaterial color="#c9973f" metalness={0.75} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0.2, 0.05]} rotation={[Math.PI / 2.6, 0, 0]} castShadow>
        <coneGeometry args={[0.24, 0.14, 32, 1, true]} />
        <meshStandardMaterial color="#e8ecf2" metalness={0.35} roughness={0.45} side={THREE.DoubleSide} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.36, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.42, 0.16, 0.012]} />
          <meshStandardMaterial color="#27407c" metalness={0.55} roughness={0.32} />
        </mesh>
      ))}
      <mesh position={[0, -0.24, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.3, 8]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.35} />
      </mesh>
    </group>
  );
}

/** JWST-shaped placeholder: gold hexagonal mirror over a kite sunshield. */
function JwstPlaceholder() {
  return (
    <group rotation={[0.5, 0, 0]}>
      {/* Segmented gold primary mirror (hexagonal disc). */}
      <mesh position={[0, 0.16, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.03, 6]} />
        <meshStandardMaterial color="#d4a017" metalness={0.9} roughness={0.25} />
      </mesh>
      {/* Secondary mirror on tripod struts. */}
      <mesh position={[0, 0.16, 0.34]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.02, 24]} />
        <meshStandardMaterial color="#e5c158" metalness={0.9} roughness={0.25} />
      </mesh>
      {/* Kite-shaped sunshield below. */}
      <mesh position={[0, -0.14, -0.05]} rotation={[-Math.PI / 2, 0, Math.PI / 4]} receiveShadow>
        <planeGeometry args={[0.85, 0.6]} />
        <meshStandardMaterial
          color="#c7cedb"
          metalness={0.65}
          roughness={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, -0.05, -0.05]} castShadow>
        <boxGeometry args={[0.16, 0.12, 0.2]} />
        <meshStandardMaterial color="#8a8f98" metalness={0.6} roughness={0.45} />
      </mesh>
    </group>
  );
}


/**
 * Labelled model slot for craft without a real model yet (Mariner 10,
 * BepiColombo MPO/Mio): a glowing ring + name pill only. William's
 * instruction is no procedural fake spacecraft, so nothing here pretends
 * to be the craft — the full history is readable in the panel below.
 */
export function ModelSlotPlaceholder({
  label,
  accent = '#fbbf24',
}: {
  label: string;
  accent?: string;
}) {
  const ringRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  useFrame((_, delta) => {
    timeRef.current += Math.min(delta, 0.1);
    if (ringRef.current) {
      const pulse = 1 + Math.sin(timeRef.current * 1.6) * 0.035;
      ringRef.current.scale.setScalar(pulse);
      ringRef.current.rotation.z = Math.sin(timeRef.current * 0.35) * 0.08;
    }
  });
  return (
    <group position={[0, 0.1, 0]}>
      <group ref={ringRef}>
        <mesh rotation={[Math.PI / 2.35, 0, 0]}>
          <torusGeometry args={[0.42, 0.016, 16, 96]} />
          <meshBasicMaterial color={accent} transparent opacity={0.95} toneMapped={false} />
        </mesh>
        <mesh rotation={[Math.PI / 2.35, 0, 0]}>
          <torusGeometry args={[0.34, 0.008, 12, 96]} />
          <meshBasicMaterial color={accent} transparent opacity={0.45} toneMapped={false} />
        </mesh>
        <mesh rotation={[-Math.PI / 2.35, 0, 0]}>
          <circleGeometry args={[0.4, 64]} />
          <meshBasicMaterial
            color={accent}
            transparent
            opacity={0.07}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.035, 20, 14]} />
          <meshBasicMaterial color={accent} toneMapped={false} />
        </mesh>
      </group>
      <Html position={[0, -0.48, 0]} center zIndexRange={[30, 0]} wrapperClass="pointer-events-none">
        <span
          className="pointer-events-none whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-semibold leading-[1.8] text-white shadow-lg"
          style={{ borderColor: `${accent}99`, background: 'rgba(6,10,25,0.92)' }}
        >
          {label}
        </span>
      </Html>
    </group>
  );
}

export function spacecraftFallback(id: string, def?: SpacecraftDef): ReactNode {
  // Procedural models are authored at station scale; enlarge to roughly
  // match the normalized GLB framing while the real model downloads.
  if (id === 'iss') return <IssModel />;
  if (id === 'tiangong')
    return (
      <group scale={2.1} rotation={[0, 1.45, 0]}>
        <TiangongModel />
      </group>
    );
  if (id === 'hubble')
    return (
      <group scale={3.6} rotation={[0, 1.45, 0]}>
        <HubbleModel />
      </group>
    );
  if (id === 'jwst') return <JwstPlaceholder />;
  if (def?.modelSlot) return <ModelSlotPlaceholder label={def.slotLabel?.en ?? 'Model coming'} accent={def.accent} />;
  return <ProbePlaceholder />;
}

/**
 * Isolated spacecraft showcase: one craft at the origin on a gentle
 * oscillating turntable (near-horizontal pose, never edge-on), studio
 * lighting, starfield only — no Earth/planets clutter, matching the
 * stations study mode William asked for.
 */
export function SpacecraftStage({ def }: { def: SpacecraftDef }) {
  const { lang } = useI18n();
  const registry = useSceneRegistry();
  const modelRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    timeRef.current = 0;
    if (modelRef.current) modelRef.current.rotation.y = def.yaw;
    registry.current.stations[def.id] = {
      position: new THREE.Vector3(0, 0, 0),
      radius: def.extent,
      heightRadius: def.height,
    };
  }, [def, registry]);

  useFrame((_, delta) => {
    timeRef.current += Math.min(delta, 0.1);
    if (modelRef.current) {
      modelRef.current.rotation.y =
        def.yaw + Math.sin(timeRef.current * 0.22) * (def.lander ? 0.07 : 0.22);
    }
  });

  return (
    <group>
      {/* Studio key/fill so models read realistic against the starfield. */}
      <directionalLight
        position={[6, 7, 9]}
        intensity={3.2}
        color="#fff4e0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
        shadow-normalBias={0.01}
        shadow-camera-left={-2}
        shadow-camera-right={2}
        shadow-camera-top={2}
        shadow-camera-bottom={-2}
        shadow-camera-near={2}
        shadow-camera-far={30}
      />
      <directionalLight position={[-7, -3, 6]} intensity={def.lander ? 1.2 : 1.1} color={def.lander ? '#ffb37f' : '#7fb2ff'} />
      <hemisphereLight intensity={def.lander ? 0.8 : 0.55} color={def.lander ? '#f7cf8a' : '#bcd6ff'} groundColor="#1a1208" />
      {def.lander && (
        // Venus ground the lander rests on: warm rock disc with a darker
        // contact patch, so the craft sits on the surface, never floats.
        <group position={[0, -def.height - 0.005, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[0.95, 64]} />
            <meshStandardMaterial color="#9a5a24" roughness={1} metalness={0} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow>
            <ringGeometry args={[0.55, 0.95, 64]} />
            <meshStandardMaterial color="#7c4416" roughness={1} metalness={0} />
          </mesh>
        </group>
      )}
      <group rotation={[0, 0.35, 0]}>
        <group ref={modelRef} scale={def.modelScale}>
          <group rotation={def.tilt ?? [0, 0, 0]}>
            <group position={def.modelOffset ?? [0, 0, 0]}>
              {def.modelSlot ? (
                <ModelSlotPlaceholder
                  label={def.slotLabel?.[lang] ?? 'Model coming'}
                  accent={def.accent}
                />
              ) : def.model ? (
                <GlbModel
                  url={def.model}
                  fallback={
                    def.id === 'messenger' || def.id === 'magellan' || def.lander ? (
                      // Counteract modelOffset/modelScale so the loading
                      // ring sits centred at showcase size.
                      <group
                        position={
                          def.id === 'messenger'
                            ? [-1.695, 0.068, 0]
                            : def.lander
                              ? [0, def.id === 'venera-7' || def.id === 'venera-8' ? 0.52 : 1.0, 0]
                              : [0, 0.55, 0]
                        }
                        scale={1 / def.modelScale}
                      >
                        <ModelSlotPlaceholder
                          label={
                            def.lander
                              ? lang === 'my' ? 'ဆင်းသက်ယာဉ် model လာနေပါတယ်…' : 'Lander model loading…'
                              : def.id === 'messenger'
                                ? lang === 'my' ? 'MESSENGER model လာနေပါတယ်…' : 'MESSENGER model loading…'
                                : lang === 'my' ? 'Magellan model လာနေပါတယ်…' : 'Magellan model loading…'
                          }
                          accent={def.accent}
                        />
                      </group>
                    ) : (
                      spacecraftFallback(def.id, def)
                    )
                  }
                />
              ) : (
                spacecraftFallback(def.id, def)
              )}
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
