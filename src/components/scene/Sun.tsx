import { useMemo, useRef, useState, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { SUN_RADIUS, type ScaleMode } from '../../data/solarSystem';
import { useI18n } from '../../i18n';
import { spinAngleAt, visualSpinRate, type SimClock } from '../../sim/simulation';
import { useSceneRegistry } from './registry';
import { FRESNEL_FRAGMENT, FRESNEL_VERTEX, SUN_FRAGMENT, SUN_VERTEX } from './shaders';
import { getGlowTexture } from './textures';
import type { QualitySettings } from './quality';

interface SunProps {
  scaleMode: ScaleMode;
  quality: QualitySettings;
  showLabel: boolean;
  dimmed?: boolean;
  clockRef: MutableRefObject<SimClock>;
  onSelect: (id: 'sun') => void;
}

export function Sun({ scaleMode, quality, showLabel, dimmed = false, clockRef, onSelect }: SunProps) {
  const { t } = useI18n();
  const registry = useSceneRegistry();
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const surfaceRef = useRef<THREE.Mesh>(null);
  // Visual spin angle, dampened at high time speeds (see simulation.ts).
  const spinAngleRef = useRef<number | null>(null);

  const targetRadius: number =
    scaleMode === 'educational' ? SUN_RADIUS.educational : SUN_RADIUS.realistic;
  const targetRadiusRef = useRef<number>(targetRadius);
  targetRadiusRef.current = targetRadius;
  const currentRadius = useRef<number>(targetRadius);

  const glowTexture = useMemo(() => getGlowTexture(), []);

  const surfaceMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: SUN_VERTEX,
        fragmentShader: SUN_FRAGMENT,
      }),
    [],
  );

  const coronaInnerMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color('#ffb03a') },
          uIntensity: { value: 1.5 },
          uPower: { value: 2.4 },
          uLit: { value: 0 },
        },
        vertexShader: FRESNEL_VERTEX,
        fragmentShader: FRESNEL_FRAGMENT,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.FrontSide,
      }),
    [],
  );

  const coronaOuterMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color('#ff7a1f') },
          uIntensity: { value: 0.95 },
          uPower: { value: 2.7 },
          uLit: { value: 0 },
        },
        vertexShader: FRESNEL_VERTEX,
        fragmentShader: FRESNEL_FRAGMENT,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.BackSide,
      }),
    [],
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    currentRadius.current = THREE.MathUtils.damp(
      currentRadius.current,
      targetRadiusRef.current,
      3.1,
      delta,
    );
    const r = currentRadius.current;
    groupRef.current.scale.setScalar(r);
    if (clockRef.current.playing) {
      surfaceMaterial.uniforms.uTime.value += delta;
    }
    if (surfaceRef.current) {
      // Equatorial rotation period is about 25.4 days.
      if (spinAngleRef.current === null) {
        spinAngleRef.current = spinAngleAt(25.4 * 24, clockRef.current.ms);
      } else {
        spinAngleRef.current +=
          visualSpinRate(25.4 * 24, clockRef.current) * Math.min(delta, 0.1);
      }
      surfaceRef.current.rotation.y = spinAngleRef.current;
    }

    registry.current.sun = {
      position: registry.current.sun?.position ?? new THREE.Vector3(),
      radius: r,
    };
    registry.current.sun.position.set(0, 0, 0);
  });

  const high = quality.sphereDetail.high;

  return (
    <group
      ref={groupRef}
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
        onSelect('sun');
      }}
    >
      <mesh ref={surfaceRef} material={surfaceMaterial}>
        <sphereGeometry args={[1, high, Math.round(high * 0.66)]} />
      </mesh>
      <mesh material={coronaInnerMaterial} scale={1.045} renderOrder={1}>
        <sphereGeometry args={[1, 48, 32]} />
      </mesh>
      <mesh material={coronaOuterMaterial} scale={1.24} renderOrder={1}>
        <sphereGeometry args={[1, 48, 32]} />
      </mesh>

      {/* v3.4: glow sprites hidden while a planet is focused — from a
          planet the camera looks back toward the Sun and the huge
          additive sprite bloomed into a white rectangle covering the
          planet (William's desktop photos, Mars + Earth). Corona
          spheres above still give the Sun its rim glow. alphaTest
          cuts the sprite's square edge in overview too. */}
      {!dimmed && (
        <>
          <sprite scale={[5.6, 5.6, 1]} renderOrder={2}>
            <spriteMaterial
              map={glowTexture}
              color="#ffb24a"
              transparent
              opacity={0.72}
              alphaTest={0.02}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </sprite>
          <sprite scale={[12, 12, 1]} renderOrder={1}>
            <spriteMaterial
              map={glowTexture}
              color="#ff7b22"
              transparent
              opacity={0.3}
              alphaTest={0.02}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </sprite>
        </>
      )}

      {(showLabel || hovered) && (
        <Html position={[0, 1.65, 0]} center zIndexRange={[30, 0]} style={{ pointerEvents: 'none' }}>
          <div className="planet-tag">
            <span className="planet-tag-dot" style={{ background: '#ffb347' }} />
            <span className="planet-tag-name">{t('dock.sun')}</span>
          </div>
        </Html>
      )}
    </group>
  );
}
