import { useMemo } from 'react';
import * as THREE from 'three';

/**
 * Procedural, realistic-leaning spacecraft models built from primitives with
 * canvas-generated PBR textures (photovoltaic cells, panel lines, MLI foil,
 * radiator pipes). No external model downloads: everything is generated in
 * code so it works offline and has no licensing issues.
 */

type TextureKind = 'solarBlue' | 'solarGold' | 'solarViolet' | 'hull' | 'hullWarm' | 'foil' | 'radiator';

const textureCache = new Map<TextureKind, THREE.CanvasTexture>();

function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return { canvas, ctx: canvas.getContext('2d')! };
}

function solarTexture(base: string, cell: string, line: string): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 512);
  ctx.scale(2, 2);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  const cols = 8;
  const rows = 16;
  const cw = 256 / cols;
  const ch = 256 / rows;
  const random = seededRandom(42);
  for (let x = 0; x < cols; x += 1) {
    for (let y = 0; y < rows; y += 1) {
      const shade = 0.82 + random() * 0.36;
      ctx.fillStyle = cell;
      ctx.globalAlpha = shade;
      ctx.fillRect(x * cw + 1, y * ch + 1, cw - 2, ch - 2);
      // Cell busbar lines
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = line;
      ctx.fillRect(x * cw + cw / 2 - 0.5, y * ch + 1, 1, ch - 2);
    }
  }
  ctx.globalAlpha = 1;
  // Blanket seams + frame
  ctx.strokeStyle = 'rgba(220,228,240,0.85)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, 253, 253);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(128, 256);
  ctx.stroke();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  return texture;
}

function hullTexture(base: string, panel: string, seed: number): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 256);
  ctx.scale(2, 2);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 128);
  const random = seededRandom(seed);
  // Subtle tonal patches (thermal blanket segments)
  for (let i = 0; i < 90; i += 1) {
    ctx.globalAlpha = 0.05 + random() * 0.09;
    ctx.fillStyle = random() > 0.5 ? '#ffffff' : '#5b6472';
    ctx.fillRect(random() * 256, random() * 128, 12 + random() * 42, 8 + random() * 26);
  }
  ctx.globalAlpha = 1;
  // Panel lines
  ctx.strokeStyle = panel;
  ctx.lineWidth = 1.4;
  for (let x = 0; x <= 256; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 128);
    ctx.stroke();
  }
  for (let y = 0; y <= 128; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  // Rivets along seams
  ctx.fillStyle = 'rgba(70,80,95,0.8)';
  for (let x = 16; x < 256; x += 32) {
    for (let y = 6; y < 128; y += 12) {
      ctx.beginPath();
      ctx.arc(x, y, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // A few equipment markings / stripes
  ctx.fillStyle = 'rgba(185,60,50,0.75)';
  ctx.fillRect(0, 58, 256, 3);
  ctx.fillStyle = 'rgba(40,70,140,0.7)';
  ctx.fillRect(24, 18, 34, 10);
  ctx.fillRect(196, 96, 28, 9);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

function foilTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 512);
  ctx.scale(2, 2);
  ctx.fillStyle = '#9a6a1e';
  ctx.fillRect(0, 0, 256, 256);
  const random = seededRandom(7);
  const tones = ['#c98f2e', '#e3b356', '#8a5c17', '#f0cd82', '#b57f26', '#6f4a12'];
  // Crinkled MLI facets
  for (let i = 0; i < 420; i += 1) {
    const x = random() * 256;
    const y = random() * 256;
    const s = 8 + random() * 30;
    ctx.globalAlpha = 0.35 + random() * 0.6;
    ctx.fillStyle = tones[Math.floor(random() * tones.length)];
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + s, y + (random() - 0.5) * s);
    ctx.lineTo(x + s * (0.3 + random() * 0.5), y + s * (0.5 + random() * 0.7));
    ctx.closePath();
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function radiatorTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 512);
  ctx.scale(2, 2);
  ctx.fillStyle = '#e9edf2';
  ctx.fillRect(0, 0, 256, 256);
  const random = seededRandom(11);
  for (let i = 0; i < 60; i += 1) {
    ctx.globalAlpha = 0.04 + random() * 0.07;
    ctx.fillStyle = random() > 0.5 ? '#ffffff' : '#8b95a5';
    ctx.fillRect(random() * 256, random() * 256, 20 + random() * 50, 14 + random() * 40);
  }
  ctx.globalAlpha = 1;
  // Coolant pipe runs
  ctx.strokeStyle = 'rgba(120,132,150,0.85)';
  ctx.lineWidth = 2;
  for (let x = 12; x < 256; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 4);
    ctx.lineTo(x, 252);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(90,100,118,0.9)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 252, 252);
  ctx.beginPath();
  ctx.moveTo(0, 128);
  ctx.lineTo(256, 128);
  ctx.stroke();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  return texture;
}

function getTexture(kind: TextureKind): THREE.CanvasTexture {
  let texture = textureCache.get(kind);
  if (!texture) {
    switch (kind) {
      case 'solarBlue':
        texture = solarTexture('#0a1e4a', '#17459e', '#9fc2ff');
        break;
      case 'solarGold':
        texture = solarTexture('#3d2408', '#8a5410', '#ffd9a0');
        break;
      case 'solarViolet':
        texture = solarTexture('#1c1440', '#3d2f8f', '#c4b5fd');
        break;
      case 'hull':
        texture = hullTexture('#dde3ea', 'rgba(105,118,135,0.65)', 5);
        break;
      case 'hullWarm':
        texture = hullTexture('#e6ddc9', 'rgba(130,118,92,0.65)', 9);
        break;
      case 'foil':
        texture = foilTexture();
        break;
      case 'radiator':
        texture = radiatorTexture();
        break;
    }
    textureCache.set(kind, texture);
  }
  return texture;
}

interface Materials {
  solarBlue: THREE.MeshStandardMaterial;
  solarGold: THREE.MeshStandardMaterial;
  solarViolet: THREE.MeshStandardMaterial;
  hull: THREE.MeshStandardMaterial;
  hullWarm: THREE.MeshStandardMaterial;
  foil: THREE.MeshStandardMaterial;
  radiator: THREE.MeshStandardMaterial;
  truss: THREE.MeshStandardMaterial;
  darkMetal: THREE.MeshStandardMaterial;
  white: THREE.MeshStandardMaterial;
  windowGlow: THREE.MeshStandardMaterial;
}

function useMaterials(): Materials {
  return useMemo(
    () => ({
      solarBlue: new THREE.MeshStandardMaterial({
        map: getTexture('solarBlue'),
        roughness: 0.32,
        metalness: 0.65,
        envMapIntensity: 1.1,
      }),
      solarGold: new THREE.MeshStandardMaterial({
        map: getTexture('solarGold'),
        roughness: 0.38,
        metalness: 0.6,
        envMapIntensity: 1.0,
      }),
      solarViolet: new THREE.MeshStandardMaterial({
        map: getTexture('solarViolet'),
        roughness: 0.34,
        metalness: 0.62,
        envMapIntensity: 1.05,
      }),
      hull: new THREE.MeshStandardMaterial({
        map: getTexture('hull'),
        roughness: 0.46,
        metalness: 0.38,
        envMapIntensity: 0.85,
      }),
      hullWarm: new THREE.MeshStandardMaterial({
        map: getTexture('hullWarm'),
        roughness: 0.52,
        metalness: 0.3,
        envMapIntensity: 0.8,
      }),
      foil: new THREE.MeshStandardMaterial({
        map: getTexture('foil'),
        roughness: 0.42,
        metalness: 0.85,
        envMapIntensity: 1.25,
      }),
      radiator: new THREE.MeshStandardMaterial({
        map: getTexture('radiator'),
        roughness: 0.55,
        metalness: 0.18,
        envMapIntensity: 0.7,
        side: THREE.DoubleSide,
      }),
      truss: new THREE.MeshStandardMaterial({
        color: '#b9c2cf',
        roughness: 0.38,
        metalness: 0.82,
        envMapIntensity: 1.0,
      }),
      darkMetal: new THREE.MeshStandardMaterial({
        color: '#4b5563',
        roughness: 0.45,
        metalness: 0.8,
        envMapIntensity: 0.9,
      }),
      white: new THREE.MeshStandardMaterial({
        color: '#eef1f5',
        roughness: 0.42,
        metalness: 0.25,
        envMapIntensity: 0.8,
      }),
      windowGlow: new THREE.MeshStandardMaterial({
        color: '#ffe9b0',
        emissive: '#ffca66',
        emissiveIntensity: 2.4,
        roughness: 0.3,
        metalness: 0,
      }),
    }),
    [],
  );
}

const UP = new THREE.Vector3(0, 1, 0);

/** Thin cylinder between two points (truss braces, masts, robotic arm). */
function Beam({
  from,
  to,
  radius,
  material,
}: {
  from: [number, number, number];
  to: [number, number, number];
  radius: number;
  material: THREE.Material;
}) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const direction = b.clone().sub(a);
    const len = direction.length();
    return {
      position: a.add(b).multiplyScalar(0.5),
      quaternion: new THREE.Quaternion().setFromUnitVectors(UP, direction.normalize()),
      length: len,
    };
  }, [from, to]);
  return (
    <mesh position={position} quaternion={quaternion} material={material} castShadow>
      <cylinderGeometry args={[radius, radius, length, 6]} />
    </mesh>
  );
}

/** Solar array wing: textured blanket on a thin frame with a mast. */
function SolarWing({
  position,
  size,
  material,
  frameMaterial,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  size: [number, number, number];
  material: THREE.Material;
  frameMaterial: THREE.Material;
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh material={material} castShadow receiveShadow>
        <boxGeometry args={size} />
      </mesh>
      {/* Frame rails */}
      <mesh position={[0, 0, size[2] / 2]} material={frameMaterial}>
        <boxGeometry args={[size[0] + 0.004, size[1] + 0.002, 0.004]} />
      </mesh>
      <mesh position={[0, 0, -size[2] / 2]} material={frameMaterial}>
        <boxGeometry args={[size[0] + 0.004, size[1] + 0.002, 0.004]} />
      </mesh>
      <mesh position={[size[0] / 2, 0, 0]} material={frameMaterial}>
        <boxGeometry args={[0.004, size[1] + 0.002, size[2]]} />
      </mesh>
      <mesh position={[-size[0] / 2, 0, 0]} material={frameMaterial}>
        <boxGeometry args={[0.004, size[1] + 0.002, size[2]]} />
      </mesh>
    </group>
  );
}

/** Pressurised module: cylinder with end cones, docking rings and windows. */
function Module({
  position,
  radius,
  length,
  material,
  ringMaterial,
  windowMaterial,
  axis = 'z',
  windows = 0,
}: {
  position: [number, number, number];
  radius: number;
  length: number;
  material: THREE.Material;
  ringMaterial: THREE.Material;
  windowMaterial?: THREE.Material;
  axis?: 'x' | 'z';
  windows?: number;
}) {
  const rotation: [number, number, number] =
    axis === 'z' ? [Math.PI / 2, 0, 0] : [0, 0, Math.PI / 2];
  const cone = Math.min(0.016, length * 0.22);
  return (
    <group position={position}>
      <mesh rotation={rotation} material={material} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, length - cone * 2, 28]} />
      </mesh>
      {[1, -1].map((side) => {
        const offset = side * (length / 2 - cone / 2);
        const pos: [number, number, number] =
          axis === 'z' ? [0, 0, offset] : [offset, 0, 0];
        const rot: [number, number, number] =
          axis === 'z'
            ? [side > 0 ? Math.PI / 2 : -Math.PI / 2, 0, 0]
            : [0, 0, side > 0 ? -Math.PI / 2 : Math.PI / 2];
        return (
          <group key={side}>
            <mesh position={pos} rotation={rot} material={material} castShadow>
              <cylinderGeometry args={[radius * 0.55, radius, cone, 28]} />
            </mesh>
            {/* Docking ring */}
            <mesh
              position={axis === 'z' ? [0, 0, side * (length / 2 + 0.002)] : [side * (length / 2 + 0.002), 0, 0]}
              rotation={axis === 'z' ? [0, 0, 0] : [0, Math.PI / 2, 0]}
              material={ringMaterial}
            >
              <torusGeometry args={[radius * 0.52, radius * 0.14, 8, 24]} />
            </mesh>
          </group>
        );
      })}
      {/* Circumferential ribs */}
      {[-0.3, 0, 0.3].map((fraction) => (
        <mesh
          key={fraction}
          position={axis === 'z' ? [0, 0, fraction * length] : [fraction * length, 0, 0]}
          rotation={axis === 'z' ? [0, 0, 0] : [0, Math.PI / 2, 0]}
          material={ringMaterial}
        >
          <torusGeometry args={[radius * 1.005, radius * 0.05, 6, 28]} />
        </mesh>
      ))}
      {windowMaterial &&
        Array.from({ length: windows }, (_, i) => {
          const along = (i / Math.max(1, windows - 1) - 0.5) * length * 0.55;
          const pos: [number, number, number] =
            axis === 'z' ? [radius * 0.72, radius * 0.72, along] : [along, radius * 0.72, radius * 0.72];
          return (
            <mesh key={i} position={pos} material={windowMaterial}>
              <sphereGeometry args={[radius * 0.16, 10, 8]} />
            </mesh>
          );
        })}
    </group>
  );
}

function Dish({
  position,
  radius,
  material,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  radius: number;
  material: THREE.Material;
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh material={material} castShadow>
        <sphereGeometry args={[radius, 24, 10, 0, Math.PI * 2, 0, 0.95]} />
      </mesh>
      <Beam from={[0, radius * 0.25, 0]} to={[0, radius * 1.05, 0]} radius={radius * 0.05} material={material} />
      <mesh position={[0, radius * 1.08, 0]} material={material}>
        <sphereGeometry args={[radius * 0.13, 10, 8]} />
      </mesh>
    </group>
  );
}

/** Lattice truss along X with cross-bracing. */
function Truss({
  length,
  halfWidth,
  material,
  segments = 10,
}: {
  length: number;
  halfWidth: number;
  material: THREE.Material;
  segments?: number;
}) {
  const beams = useMemo(() => {
    const list: { from: [number, number, number]; to: [number, number, number]; r: number }[] = [];
    const corners: [number, number][] = [
      [halfWidth, halfWidth],
      [halfWidth, -halfWidth],
      [-halfWidth, halfWidth],
      [-halfWidth, -halfWidth],
    ];
    // Longerons
    for (const [y, z] of corners) {
      list.push({ from: [-length / 2, y, z], to: [length / 2, y, z], r: 0.0016 });
    }
    const step = length / segments;
    for (let i = 0; i < segments; i += 1) {
      const x0 = -length / 2 + i * step;
      const x1 = x0 + step;
      // Face diagonals (alternating) + battens
      const faces: [[number, number], [number, number]][] = [
        [[halfWidth, halfWidth], [halfWidth, -halfWidth]],
        [[-halfWidth, halfWidth], [-halfWidth, -halfWidth]],
        [[halfWidth, halfWidth], [-halfWidth, halfWidth]],
        [[halfWidth, -halfWidth], [-halfWidth, -halfWidth]],
      ];
      faces.forEach(([a, b], faceIndex) => {
        const flip = (i + faceIndex) % 2 === 0;
        list.push({
          from: [flip ? x0 : x1, a[0], a[1]],
          to: [flip ? x1 : x0, b[0], b[1]],
          r: 0.0009,
        });
      });
      for (const [y, z] of corners) {
        list.push({ from: [x0, y, z], to: [x0, -y, z], r: 0.0008 });
        list.push({ from: [x0, y, z], to: [x0, y, -z], r: 0.0008 });
      }
    }
    return list;
  }, [length, halfWidth, segments]);
  return (
    <group>
      {beams.map((beam, i) => (
        <Beam key={i} from={beam.from} to={beam.to} radius={beam.r} material={material} />
      ))}
    </group>
  );
}

export function IssModel() {
  const m = useMaterials();
  const wingXs = [-0.222, -0.166, 0.166, 0.222];
  return (
    <group>
      {/* Integrated truss structure */}
      <Truss length={0.5} halfWidth={0.011} material={m.truss} segments={18} />
      {/* Solar alpha rotary joints */}
      {[-0.128, 0.128].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={m.darkMetal} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.028, 20]} />
        </mesh>
      ))}
      {/* Eight solar array wings */}
      {wingXs.map((x) =>
        [1, -1].map((side) => (
          <group key={`${x}-${side}`}>
            <Beam
              from={[x, 0, side * 0.008]}
              to={[x, 0, side * 0.028]}
              radius={0.0035}
              material={m.truss}
            />
            <SolarWing
              position={[x, 0, side * 0.093]}
              size={[0.05, 0.0026, 0.13]}
              material={m.solarBlue}
              frameMaterial={m.truss}
            />
          </group>
        )),
      )}
      {/* Thermal radiators near the centre */}
      {[-0.082, -0.052, 0.052, 0.082].map((x, i) => (
        <mesh
          key={x}
          position={[x, i % 2 === 0 ? 0.012 : -0.012, 0]}
          rotation={[0, 0, i % 2 === 0 ? 0.1 : -0.1]}
          material={m.radiator}
          castShadow
        >
          <boxGeometry args={[0.026, 0.085, 0.0022]} />
        </mesh>
      ))}
      {/* Pressurised modules along Z (velocity axis) */}
      <Module position={[0, 0, 0.055]} radius={0.021} length={0.1} material={m.hull} ringMaterial={m.darkMetal} windowMaterial={m.windowGlow} windows={3} />
      <Module position={[0, 0, -0.045]} radius={0.022} length={0.085} material={m.hullWarm} ringMaterial={m.darkMetal} windowMaterial={m.windowGlow} windows={2} />
      <Module position={[0, 0, -0.125]} radius={0.023} length={0.085} material={m.foil} ringMaterial={m.darkMetal} />
      <Module position={[0, 0, 0.135]} radius={0.019} length={0.065} material={m.hull} ringMaterial={m.darkMetal} windowMaterial={m.windowGlow} windows={2} />
      {/* Columbus / Kibo side modules */}
      <Module position={[0.052, 0.004, 0.075]} radius={0.016} length={0.07} material={m.hull} ringMaterial={m.darkMetal} axis="x" />
      <Module position={[-0.055, 0.004, 0.075]} radius={0.017} length={0.075} material={m.hullWarm} ringMaterial={m.darkMetal} axis="x" />
      {/* Cupola */}
      <mesh position={[0, -0.026, 0.085]} material={m.darkMetal} castShadow>
        <cylinderGeometry args={[0.013, 0.016, 0.014, 8]} />
      </mesh>
      {Array.from({ length: 6 }, (_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.011, -0.031, 0.085 + Math.sin(angle) * 0.011]}
            material={m.windowGlow}
          >
            <sphereGeometry args={[0.0028, 8, 6]} />
          </mesh>
        );
      })}
      {/* Canadarm2 */}
      <Beam from={[0.03, 0.018, 0.02]} to={[0.075, 0.045, -0.01]} radius={0.0032} material={m.white} />
      <Beam from={[0.075, 0.045, -0.01]} to={[0.11, 0.028, -0.045]} radius={0.0032} material={m.white} />
      <mesh position={[0.075, 0.045, -0.01]} material={m.darkMetal}>
        <sphereGeometry args={[0.0055, 12, 10]} />
      </mesh>
      {/* Docked Crew Dragon */}
      <group position={[0, 0.01, 0.185]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh material={m.white} castShadow>
          <cylinderGeometry args={[0.008, 0.0165, 0.032, 24]} />
        </mesh>
        <mesh position={[0, -0.026, 0]} material={m.darkMetal} castShadow>
          <cylinderGeometry args={[0.0165, 0.0165, 0.02, 24]} />
        </mesh>
        <mesh position={[0, -0.026, 0]} material={m.solarBlue}>
          <cylinderGeometry args={[0.0172, 0.0172, 0.012, 24, 1, true]} />
        </mesh>
      </group>
      {/* Docked Soyuz (small, aft) */}
      <group position={[0, -0.008, -0.185]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh material={m.foil} castShadow>
          <sphereGeometry args={[0.012, 18, 14]} />
        </mesh>
        <mesh position={[0, -0.02, 0]} material={m.hullWarm} castShadow>
          <cylinderGeometry args={[0.011, 0.013, 0.026, 18]} />
        </mesh>
      </group>
      {/* Handrails along the module axis */}
      {[0.024, -0.024].map((x) => (
        <Beam key={`rail-${x}`} from={[x, 0.012, -0.16]} to={[x, 0.012, 0.16]} radius={0.0011} material={m.truss} />
      ))}
      {[-0.12, -0.04, 0.04, 0.12].map((z) => (
        <Beam key={`rail-post-${z}`} from={[-0.024, 0.012, z]} to={[0.024, 0.012, z]} radius={0.0009} material={m.truss} />
      ))}
      {/* Docking adapters / APAS rings */}
      {[0.168, -0.168].map((z) => (
        <mesh key={`dock-${z}`} position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]} material={m.darkMetal} castShadow>
          <torusGeometry args={[0.014, 0.0032, 10, 28]} />
        </mesh>
      ))}
      {/* Radiator coolant pipe runs */}
      {[-0.082, -0.052, 0.052, 0.082].map((x) => (
        <Beam key={`pipe-${x}`} from={[x, -0.045, 0.004]} to={[x, 0.045, 0.004]} radius={0.0012} material={m.darkMetal} />
      ))}
      {/* Antenna masts + GPS domes */}
      <Beam from={[0.03, 0.02, -0.02]} to={[0.03, 0.055, -0.02]} radius={0.0014} material={m.truss} />
      <mesh position={[0.03, 0.058, -0.02]} material={m.white} castShadow>
        <sphereGeometry args={[0.006, 14, 10]} />
      </mesh>
      <Beam from={[-0.035, -0.02, 0.05]} to={[-0.035, -0.05, 0.05]} radius={0.0014} material={m.truss} />
      <mesh position={[-0.035, -0.053, 0.05]} material={m.white} castShadow>
        <sphereGeometry args={[0.005, 14, 10]} />
      </mesh>
      {/* Antennas + equipment boxes (greebles) */}
      <Dish position={[0.02, 0.028, -0.06]} radius={0.016} material={m.white} rotation={[0.5, 0, -0.4]} />
      <Dish position={[-0.025, 0.024, 0.11]} radius={0.011} material={m.white} rotation={[-0.4, 0, 0.5]} />
      {[
        [0.035, -0.016, -0.02],
        [-0.038, -0.014, 0.03],
        [0.028, 0.02, 0.12],
        [-0.03, 0.018, -0.1],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} material={i % 2 ? m.foil : m.darkMetal} castShadow>
          <boxGeometry args={[0.018, 0.012, 0.024]} />
        </mesh>
      ))}
    </group>
  );
}

export function TiangongModel() {
  const m = useMaterials();
  return (
    <group>
      {/* Tianhe core module */}
      <Module position={[0, 0, 0.01]} radius={0.022} length={0.15} material={m.hullWarm} ringMaterial={m.darkMetal} windowMaterial={m.windowGlow} windows={3} />
      <mesh position={[0, 0, 0.095]} material={m.hullWarm} castShadow>
        <sphereGeometry args={[0.019, 22, 16]} />
      </mesh>
      {/* Wentian + Mengtian lab modules (T shape) */}
      <Module position={[0.062, 0, 0.085]} radius={0.019} length={0.105} material={m.hull} ringMaterial={m.darkMetal} axis="x" windowMaterial={m.windowGlow} windows={2} />
      <Module position={[-0.062, 0, 0.085]} radius={0.019} length={0.105} material={m.hull} ringMaterial={m.darkMetal} axis="x" windowMaterial={m.windowGlow} windows={2} />
      {/* Large flexible solar wings on the lab modules */}
      {[1, -1].map((side) => (
        <group key={side}>
          <Beam from={[side * 0.115, 0, 0.085]} to={[side * 0.135, 0, 0.085]} radius={0.003} material={m.truss} />
          <SolarWing
            position={[side * 0.185, 0, 0.085]}
            size={[0.1, 0.0026, 0.042]}
            material={m.solarGold}
            frameMaterial={m.truss}
          />
          {/* Small core-module arrays */}
          <SolarWing
            position={[side * 0.055, 0, -0.045]}
            size={[0.07, 0.0024, 0.03]}
            material={m.solarGold}
            frameMaterial={m.truss}
          />
        </group>
      ))}
      {/* Radiators */}
      {[0.04, -0.04].map((x) => (
        <mesh key={x} position={[x, 0.016, 0.02]} material={m.radiator} castShadow>
          <boxGeometry args={[0.05, 0.0022, 0.07]} />
        </mesh>
      ))}
      {/* Docked Shenzhou + Tianzhou */}
      <group position={[0, 0, 0.135]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh material={m.white} castShadow>
          <cylinderGeometry args={[0.009, 0.014, 0.03, 20]} />
        </mesh>
        <mesh position={[0, -0.024, 0]} material={m.foil} castShadow>
          <cylinderGeometry args={[0.013, 0.013, 0.018, 20]} />
        </mesh>
      </group>
      <Module position={[0, 0, -0.095]} radius={0.018} length={0.07} material={m.foil} ringMaterial={m.darkMetal} />
      {/* Handrails + docking ring + antenna mast */}
      {[0.025, -0.025].map((x) => (
        <Beam key={`tg-rail-${x}`} from={[x, 0.01, -0.12]} to={[x, 0.01, 0.1]} radius={0.0011} material={m.truss} />
      ))}
      <mesh position={[0, 0, 0.112]} rotation={[Math.PI / 2, 0, 0]} material={m.darkMetal} castShadow>
        <torusGeometry args={[0.013, 0.003, 10, 28]} />
      </mesh>
      <Beam from={[-0.02, 0.02, -0.04]} to={[-0.02, 0.052, -0.04]} radius={0.0013} material={m.truss} />
      <mesh position={[-0.02, 0.055, -0.04]} material={m.white} castShadow>
        <sphereGeometry args={[0.0055, 14, 10]} />
      </mesh>
      <Dish position={[0.018, 0.026, 0.05]} radius={0.013} material={m.white} rotation={[0.4, 0, -0.5]} />
      <Beam from={[-0.02, 0.018, 0.06]} to={[-0.07, 0.04, 0.03]} radius={0.0028} material={m.white} />
      <Beam from={[-0.07, 0.04, 0.03]} to={[-0.105, 0.026, 0.06]} radius={0.0028} material={m.white} />
    </group>
  );
}

export function HubbleModel() {
  const m = useMaterials();
  return (
    <group>
      {/* Main tube: aft shroud + light shield */}
      <mesh rotation={[Math.PI / 2, 0, 0]} material={m.foil} castShadow receiveShadow>
        <cylinderGeometry args={[0.021, 0.023, 0.075, 30]} />
      </mesh>
      <mesh position={[0, 0, 0.058]} rotation={[Math.PI / 2, 0, 0]} material={m.hull} castShadow>
        <cylinderGeometry args={[0.024, 0.021, 0.045, 30]} />
      </mesh>
      {/* Aperture door, open */}
      <mesh position={[0, 0.026, 0.088]} rotation={[-0.9, 0, 0]} material={m.hull} castShadow>
        <cylinderGeometry args={[0.024, 0.024, 0.003, 30]} />
      </mesh>
      {/* Dark aperture */}
      <mesh position={[0, 0, 0.081]} material={m.darkMetal}>
        <circleGeometry args={[0.021, 30]} />
      </mesh>
      {/* Aft instrument section */}
      <mesh position={[0, 0, -0.048]} rotation={[Math.PI / 2, 0, 0]} material={m.hull} castShadow>
        <cylinderGeometry args={[0.023, 0.02, 0.028, 30]} />
      </mesh>
      {/* Solar wings */}
      {[1, -1].map((side) => (
        <group key={side}>
          <Beam from={[side * 0.02, 0, -0.005]} to={[side * 0.045, 0, -0.005]} radius={0.0026} material={m.truss} />
          <SolarWing
            position={[side * 0.085, 0, -0.005]}
            size={[0.08, 0.0024, 0.036]}
            material={m.solarViolet}
            frameMaterial={m.truss}
          />
        </group>
      ))}
      {/* High-gain dish antennas */}
      <Dish position={[0.014, 0.026, -0.03]} radius={0.015} material={m.white} rotation={[0.7, 0, -0.6]} />
      <Dish position={[-0.014, -0.026, 0.02]} radius={0.015} material={m.white} rotation={[-2.2, 0, 0.6]} />
      {/* Aft shroud ring + grapple fixture */}
      <mesh position={[0, 0, -0.062]} rotation={[Math.PI / 2, 0, 0]} material={m.darkMetal} castShadow>
        <torusGeometry args={[0.02, 0.0028, 10, 30]} />
      </mesh>
      <Beam from={[0, -0.024, -0.02]} to={[0, -0.04, -0.02]} radius={0.002} material={m.truss} />
      {/* Handrails + equipment boxes */}
      {[0.5, 2.2, 3.9, 5.6].map((angle) => (
        <Beam
          key={angle}
          from={[Math.cos(angle) * 0.0245, Math.sin(angle) * 0.0245, -0.03]}
          to={[Math.cos(angle) * 0.0245, Math.sin(angle) * 0.0245, 0.045]}
          radius={0.0011}
          material={m.truss}
        />
      ))}
      {[
        [0.02, -0.014, -0.055],
        [-0.02, 0.014, -0.055],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} material={m.darkMetal} castShadow>
          <boxGeometry args={[0.016, 0.014, 0.02]} />
        </mesh>
      ))}
    </group>
  );
}
