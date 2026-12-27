import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { EARTH_LAYERS, type EarthLayerId } from '../../data/earthExplorer';
import { useI18n } from '../../i18n';
import type { PlanetTextureSet } from './textures';

/**
 * 3D interior cutaway of Earth for Detailed Mode: nested layer shells with a
 * wedge sector removed, textured cut faces showing the layer bands, and
 * clickable labels with leader lines. The wedge azimuth is frozen toward the
 * camera when Detailed Mode is entered, so the interior faces the viewer and
 * then stays put while they orbit.
 */

function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function noiseTexture(
  base: string,
  tones: string[],
  seed: number,
  streaks = false,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  const random = seededRandom(seed);
  for (let i = 0; i < 900; i += 1) {
    ctx.globalAlpha = 0.12 + random() * 0.4;
    ctx.fillStyle = tones[Math.floor(random() * tones.length)];
    const x = random() * 256;
    const y = random() * 256;
    if (streaks) {
      ctx.fillRect(x, y, 18 + random() * 70, 1 + random() * 2.5);
    } else {
      ctx.beginPath();
      ctx.ellipse(x, y, 3 + random() * 16, 2 + random() * 9, random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Fine speckle
  for (let i = 0; i < 2600; i += 1) {
    ctx.globalAlpha = 0.1 + random() * 0.35;
    ctx.fillStyle = tones[Math.floor(random() * tones.length)];
    ctx.fillRect(random() * 256, random() * 256, 1.4, 1.4);
  }
  ctx.globalAlpha = 1;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

interface LayerStyle {
  shellMap: THREE.Texture | null;
  faceMap: THREE.Texture;
  shellColor: string;
  emissive: string;
  emissiveIntensity: number;
  roughness: number;
  metalness: number;
}

const LABEL_Y: Record<EarthLayerId, number> = {
  atmosphere: 0.82,
  crust: 0.56,
  'upper-mantle': 0.32,
  'lower-mantle': 0.02,
  'outer-core': -0.36,
  'inner-core': -0.66,
};

const ANCHOR_Y: Record<EarthLayerId, number> = {
  atmosphere: 0.5,
  crust: 0.36,
  'upper-mantle': 0.2,
  'lower-mantle': -0.04,
  'outer-core': -0.28,
  'inner-core': -0.04,
};

interface EarthCutawayProps {
  textures: PlanetTextureSet;
  radiusRef: MutableRefObject<number>;
  /** 0 = whole Earth, 1 = full wedge removed. */
  cutaway: number;
  selectedLayerId: EarthLayerId;
  onSelectLayer: (id: EarthLayerId) => void;
  showLabels: boolean;
  /** Changes when Detailed Mode is (re)entered; re-aims the wedge. */
  detailNonce: number;
}

export function EarthCutaway({
  textures,
  radiusRef,
  cutaway,
  selectedLayerId,
  onSelectLayer,
  showLabels,
  detailNonce,
}: EarthCutawayProps) {
  const { t } = useI18n();
  const groupRef = useRef<THREE.Group>(null);
  const aimedNonceRef = useRef(-1);
  const worldPos = useMemo(() => new THREE.Vector3(), []);

  // Quantise so dragging the slider does not rebuild geometry every pixel.
  const amount = Math.round(THREE.MathUtils.clamp(cutaway, 0, 1) / 0.02) * 0.02;
  const wedge = amount * 1.45; // up to ~83 degrees
  const phiStart = Math.PI / 2 + wedge / 2;
  const phiLength = Math.PI * 2 - wedge;

  // Clone surface textures with repeat/offset so the partial sphere keeps
  // the correct part of the Earth map (three.js maps u over the segment).
  const surfaceMaps = useMemo(() => {
    const clone = (source: THREE.Texture) => {
      const copy = source.clone();
      copy.wrapS = THREE.RepeatWrapping;
      copy.needsUpdate = true;
      return copy;
    };
    return {
      map: clone(textures.map),
      bump: clone(textures.bumpMap),
      cloud: textures.cloudMap ? clone(textures.cloudMap) : null,
    };
  }, [textures]);

  useMemo(() => {
    const repeat = phiLength / (Math.PI * 2);
    const offset = phiStart / (Math.PI * 2);
    for (const map of [surfaceMaps.map, surfaceMaps.bump, surfaceMaps.cloud]) {
      if (!map) continue;
      map.repeat.set(repeat, 1);
      map.offset.set(offset, 0);
    }
  }, [surfaceMaps, phiLength, phiStart]);

  const styles = useMemo<Record<EarthLayerId, LayerStyle>>(() => {
    const mantleMap = noiseTexture('#7a2408', ['#a83c0c', '#c8551a', '#5e1a05', '#e07a2e', '#8f2f0a'], 21);
    const lowerMantleMap = noiseTexture('#5e1408', ['#8f2410', '#b03a16', '#420d04', '#d1602a'], 33);
    const outerCoreMap = noiseTexture('#8a4d08', ['#c47c14', '#e8a83a', '#6e3c06', '#ffd27a'], 47, true);
    const innerCoreMap = noiseTexture('#b97e1e', ['#e8bc5e', '#fff0bc', '#96650f', '#f7d98a'], 59, true);
    const crustFace = noiseTexture('#6e4526', ['#8a5c34', '#54331a', '#a87c4c', '#3e2812'], 71);
    return {
      atmosphere: {
        shellMap: null,
        faceMap: crustFace,
        shellColor: '#5aa9ff',
        emissive: '#2b6fd4',
        emissiveIntensity: 0.35,
        roughness: 1,
        metalness: 0,
      },
      crust: {
        shellMap: null, // uses the real Earth surface texture
        faceMap: crustFace,
        shellColor: '#ffffff',
        emissive: '#000000',
        emissiveIntensity: 0,
        roughness: 0.95,
        metalness: 0,
      },
      'upper-mantle': {
        shellMap: mantleMap,
        faceMap: noiseTexture('#93350c', ['#c8551a', '#6e2408', '#e8843a', '#4a1804'], 83),
        shellColor: '#ffffff',
        emissive: '#7a2404',
        emissiveIntensity: 0.5,
        roughness: 0.9,
        metalness: 0,
      },
      'lower-mantle': {
        shellMap: lowerMantleMap,
        faceMap: noiseTexture('#7a1e0c', ['#b03a16', '#521206', '#d1602a', '#380c04'], 97),
        shellColor: '#ffffff',
        emissive: '#8f1e04',
        emissiveIntensity: 0.65,
        roughness: 0.85,
        metalness: 0,
      },
      'outer-core': {
        shellMap: outerCoreMap,
        faceMap: noiseTexture('#a86a10', ['#e8a83a', '#7a4a08', '#ffd27a', '#5e3806'], 103, true),
        shellColor: '#ffffff',
        emissive: '#c47c0a',
        emissiveIntensity: 0.85,
        roughness: 0.35,
        metalness: 0.75,
      },
      'inner-core': {
        shellMap: innerCoreMap,
        faceMap: noiseTexture('#d9a83e', ['#fff0bc', '#b97e1e', '#f7d98a', '#8a5c10'], 113, true),
        shellColor: '#ffffff',
        emissive: '#e8a83a',
        emissiveIntensity: 1.5,
        roughness: 0.3,
        metalness: 0.8,
      },
    };
  }, []);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;
    group.scale.setScalar(Math.max(radiusRef.current, 0.001));
    if (aimedNonceRef.current !== detailNonce) {
      aimedNonceRef.current = detailNonce;
      group.getWorldPosition(worldPos);
      const dx = state.camera.position.x - worldPos.x;
      const dz = state.camera.position.z - worldPos.z;
      if (dx * dx + dz * dz > 1e-8) {
        group.rotation.y = Math.atan2(dx, dz);
      }
    }
  });

  const solidLayers = EARTH_LAYERS.filter((layer) => layer.id !== 'atmosphere');
  const showInterior = amount > 0.03;
  const edgePhi = Math.PI / 2 + wedge / 2;
  const edgeDir = new THREE.Vector3(-Math.cos(edgePhi), 0, Math.sin(edgePhi));

  const selectProps = (id: EarthLayerId) => ({
    onClick: (event: { stopPropagation: () => void }) => {
      event.stopPropagation();
      document.body.style.cursor = 'auto';
      onSelectLayer(id);
    },
    onPointerOver: (event: { stopPropagation: () => void }) => {
      event.stopPropagation();
      document.body.style.cursor = 'pointer';
    },
    onPointerOut: () => {
      document.body.style.cursor = 'auto';
    },
  });

  return (
    <group ref={groupRef}>
      {/* Atmosphere shell */}
      <mesh
        key={`atmo-${amount}`}
        renderOrder={3}
        frustumCulled={false}
      >
        <sphereGeometry args={[1.045, 64, 40, phiStart, phiLength]} />
        <meshStandardMaterial
          color="#5aa9ff"
          transparent
          opacity={selectedLayerId === 'atmosphere' ? 0.3 : 0.16}
          emissive="#2b6fd4"
          emissiveIntensity={selectedLayerId === 'atmosphere' ? 0.8 : 0.35}
          roughness={1}
          metalness={0}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Layer shells, outermost first */}
      {solidLayers.map((layer) => {
        const style = styles[layer.id];
        const selected = layer.id === selectedLayerId;
        const isCrust = layer.id === 'crust';
        if (!isCrust && !showInterior) return null;
        return (
          <mesh
            key={`${layer.id}-${amount}`}
            castShadow={isCrust}
            receiveShadow
            frustumCulled={false}
            {...selectProps(layer.id)}
          >
            <sphereGeometry args={[layer.outerFraction, 72, 48, phiStart, phiLength]} />
            <meshStandardMaterial
              map={isCrust ? surfaceMaps.map : style.shellMap ?? undefined}
              bumpMap={isCrust ? surfaceMaps.bump : undefined}
              bumpScale={isCrust ? 0.028 : 0}
              color={style.shellColor}
              emissive={selected && !isCrust ? '#ffb347' : style.emissive}
              emissiveIntensity={
                isCrust ? 0 : style.emissiveIntensity * (selected ? 1.9 : 1)
              }
              roughness={style.roughness}
              metalness={style.metalness}
              envMapIntensity={0.7}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}

      {/* Clouds on the remaining surface */}
      {surfaceMaps.cloud && (
        <mesh key={`cloud-${amount}`} renderOrder={2} frustumCulled={false}>
          <sphereGeometry args={[1.012, 64, 40, phiStart, phiLength]} />
          <meshStandardMaterial
            map={surfaceMaps.cloud}
            transparent
            opacity={0.85}
            depthWrite={false}
            roughness={1}
            metalness={0}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Cut faces: half-annulus bands on both wedge planes */}
      {showInterior &&
        solidLayers.map((layer) => {
          const style = styles[layer.id];
          const selected = layer.id === selectedLayerId;
          return [Math.PI / 2 - wedge / 2, Math.PI / 2 + wedge / 2].map((phi) => (
            <mesh
              key={`${layer.id}-face-${phi.toFixed(3)}-${amount}`}
              rotation={[0, Math.PI + phi, 0]}
              receiveShadow
              frustumCulled={false}
              {...selectProps(layer.id)}
            >
              {layer.innerFraction > 0 ? (
                <ringGeometry
                  args={[layer.innerFraction, layer.outerFraction, 64, 1, -Math.PI / 2, Math.PI]}
                />
              ) : (
                <circleGeometry args={[layer.outerFraction, 64, -Math.PI / 2, Math.PI]} />
              )}
              <meshStandardMaterial
                map={style.faceMap}
                color={selected ? '#ffe2b0' : '#ffffff'}
                emissive={selected ? '#ff9a3c' : style.emissive}
                emissiveIntensity={style.emissiveIntensity * (selected ? 1.6 : 0.75)}
                roughness={0.8}
                metalness={layer.id.includes('core') ? 0.55 : 0.05}
                envMapIntensity={0.6}
                side={THREE.DoubleSide}
              />
            </mesh>
          ));
        })}

      {/* Labels with leader lines */}
      {showLabels &&
        showInterior &&
        EARTH_LAYERS.map((layer) => {
          const mid = (layer.outerFraction + layer.innerFraction) / 2;
          const anchorY = ANCHOR_Y[layer.id];
          const horiz = Math.sqrt(Math.max(mid * mid - anchorY * anchorY, 0.004));
          const anchor = edgeDir.clone().multiplyScalar(horiz).setY(anchorY);
          const labelPos = edgeDir.clone().multiplyScalar(1.34).setY(LABEL_Y[layer.id]);
          const linePositions = new Float32Array([
            anchor.x, anchor.y, anchor.z,
            labelPos.x, labelPos.y, labelPos.z,
          ]);
          const selected = layer.id === selectedLayerId;
          return (
            <group key={`label-${layer.id}`}>
              <lineLoop renderOrder={9} frustumCulled={false}>
                <bufferGeometry>
                  <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
                </bufferGeometry>
                <lineBasicMaterial
                  color={layer.color}
                  transparent
                  opacity={selected ? 0.95 : 0.55}
                  depthTest={false}
                  toneMapped={false}
                />
              </lineLoop>
              <mesh position={anchor} renderOrder={9}>
                <sphereGeometry args={[0.014, 10, 8]} />
                <meshBasicMaterial color={layer.color} depthTest={false} toneMapped={false} />
              </mesh>
              <Html position={labelPos} center zIndexRange={[40, 0]}>
                <button
                  type="button"
                  onClick={() => onSelectLayer(layer.id)}
                  className="planet-tag"
                  style={{
                    pointerEvents: 'auto',
                    cursor: 'pointer',
                    borderColor: selected ? layer.color : undefined,
                    background: selected ? 'rgba(10,16,36,0.92)' : undefined,
                  }}
                >
                  <span className="planet-tag-dot" style={{ background: layer.color }} />
                  <span className="planet-tag-name">
                    {t(`earth.layerName.${layer.id}`, undefined, { digits: false })}
                  </span>
                </button>
              </Html>
            </group>
          );
        })}
    </group>
  );
}
