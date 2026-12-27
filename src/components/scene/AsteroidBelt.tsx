import { useLayoutEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ScaleMode } from '../../data/solarSystem';
import { daysSinceJ2000, visualPeriodRate, type SimClock } from '../../sim/simulation';
import type { QualitySettings } from './quality';

const ORBIT_EDU = 23.5;
// Matches the Realistic orbit formula: offset 2.5 + 2.5 AU × 2.62.
const ORBIT_REALISTIC = 2.5 + 2.5 * 2.62;
/** Typical belt asteroid orbital period, in days (~4.6 years). */
const BELT_PERIOD_DAYS = 1680;

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ROCK_TINTS = ['#9e9183', '#80756c', '#b3a28f', '#6d645e', '#a8998d', '#8d7b6d'];

export function AsteroidBelt({
  scaleMode,
  quality,
  clockRef,
}: {
  scaleMode: ScaleMode;
  quality: QualitySettings;
  clockRef: MutableRefObject<SimClock>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  // Visual belt angle, dampened at high time speeds (see simulation.ts).
  const angleRef = useRef<number | null>(null);
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const currentOrbit = useRef(scaleMode === 'educational' ? ORBIT_EDU : ORBIT_REALISTIC);
  const targetOrbit = scaleMode === 'educational' ? ORBIT_EDU : ORBIT_REALISTIC;
  const targetOrbitRef = useRef(targetOrbit);
  targetOrbitRef.current = targetOrbit;

  const count = quality.tier === 'high' ? 820 : quality.tier === 'medium' ? 540 : 300;

  const geometry = useMemo(() => new THREE.DodecahedronGeometry(1, 0), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ffffff',
        roughness: 1,
        metalness: 0,
        flatShading: true,
      }),
    [],
  );

  const rocks = useMemo(() => {
    const rng = mulberry32(4801);
    return Array.from({ length: count }, () => ({
      radius: 0.93 + rng() * 0.14,
      angle: rng() * Math.PI * 2,
      y: (rng() + rng() - 1) * 0.038,
      size: 0.0012 + Math.pow(rng(), 2.4) * 0.0034,
      sx: 0.7 + rng() * 0.75,
      sy: 0.55 + rng() * 0.7,
      sz: 0.7 + rng() * 0.7,
      rx: rng() * Math.PI * 2,
      ry: rng() * Math.PI * 2,
      rz: rng() * Math.PI * 2,
      tint: ROCK_TINTS[Math.floor(rng() * ROCK_TINTS.length)],
    }));
  }, [count]);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    rocks.forEach((rock, index) => {
      dummy.position.set(
        Math.cos(rock.angle) * rock.radius,
        rock.y,
        -Math.sin(rock.angle) * rock.radius,
      );
      dummy.rotation.set(rock.rx, rock.ry, rock.rz);
      dummy.scale.set(rock.size * rock.sx, rock.size * rock.sy, rock.size * rock.sz);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(index, color.set(rock.tint));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [rocks]);

  useFrame((_, delta) => {
    currentOrbit.current = THREE.MathUtils.damp(
      currentOrbit.current,
      targetOrbitRef.current,
      2.7,
      delta,
    );
    if (groupRef.current) {
      groupRef.current.scale.setScalar(currentOrbit.current);
      if (angleRef.current === null) {
        angleRef.current =
          (-2 * Math.PI * daysSinceJ2000(clockRef.current.ms)) / BELT_PERIOD_DAYS;
      } else {
        angleRef.current -=
          visualPeriodRate(BELT_PERIOD_DAYS, clockRef.current) * Math.min(delta, 0.1);
      }
      groupRef.current.rotation.y = angleRef.current;
    }
  });

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={meshRef}
        args={[geometry, material, count]}
        frustumCulled={false}
        receiveShadow
      />
    </group>
  );
}
