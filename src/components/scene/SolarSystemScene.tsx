import { useCallback, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { Bloom, EffectComposer, ToneMapping, Vignette } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';
import * as THREE from 'three';
import { BODIES, PLANET_ORDER, type BodyId, type ScaleMode } from '../../data/solarSystem';
import type { SimClock } from '../../sim/simulation';
import { AsteroidBelt } from './AsteroidBelt';
import { Background } from './Background';
import { CameraRig, type CameraCommand } from './CameraRig';
import { EarthSatellites } from './EarthSatellites';
import type { SatelliteLayerState } from '../../data/earthExplorer';
import { Planet } from './Planet';
import { SceneRegistryContext, type BodyRegistry } from './registry';
import { Sun } from './Sun';
import type { QualitySettings } from './quality';
import type { SceneTextureAssets } from './textures';

interface SolarSystemSceneProps {
  assets: SceneTextureAssets;
  quality: QualitySettings;
  command: CameraCommand;
  scaleMode: ScaleMode;
  showOrbits: boolean;
  showMoons: boolean;
  showLabels: boolean;
  clockRef: MutableRefObject<SimClock>;
  dpr: number;
  onSelectBody: (id: BodyId) => void;
  satelliteLayers: SatelliteLayerState;
  onSelectSatellite: (id: string) => void;
  onFlightStart: (duration: number, target: BodyId | null) => void;
  onFlightEnd: () => void;
  onReady: () => void;
  onPerformanceDecline: () => void;
  onPerformanceIncline: () => void;
}

/** Advances the shared simulation clock once per frame. */
function SimDriver({ clockRef }: { clockRef: MutableRefObject<SimClock> }) {
  useFrame((_, delta) => {
    const clock = clockRef.current;
    if (clock.playing) {
      clock.ms += Math.min(delta, 0.1) * clock.speedDaysPerSec * 86_400_000;
    }
  });
  return null;
}

function Effects({ quality }: { quality: QualitySettings }) {
  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      {quality.bloom ? (
        <Bloom
          mipmapBlur
          luminanceThreshold={1.02}
          luminanceSmoothing={0.28}
          intensity={1.12}
          radius={0.72}
        />
      ) : (
        <></>
      )}
      <Vignette eskil={false} offset={0.32} darkness={0.5} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}

export function SolarSystemScene({
  assets,
  quality,
  command,
  scaleMode,
  showOrbits,
  showMoons,
  showLabels,
  clockRef,
  dpr,
  onSelectBody,
  satelliteLayers,
  onSelectSatellite,
  onFlightStart,
  onFlightEnd,
  onReady,
  onPerformanceDecline,
  onPerformanceIncline,
}: SolarSystemSceneProps) {
  const registry = useRef<BodyRegistry['current']>({});

  const handleCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      gl.toneMapping = THREE.ACESFilmicToneMapping;
      gl.toneMappingExposure = 1.02;
      gl.shadowMap.enabled = true;
      gl.shadowMap.type = THREE.PCFSoftShadowMap;
      gl.setClearColor('#02030a', 1);
      onReady();
    },
    [onReady],
  );

  const handleDecline = useCallback(() => onPerformanceDecline(), [onPerformanceDecline]);
  const handleIncline = useCallback(() => onPerformanceIncline(), [onPerformanceIncline]);

  return (
    <Canvas
      shadows="soft"
      dpr={dpr}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        stencil: false,
        // Allows the screenshot button to read the canvas back.
        preserveDrawingBuffer: true,
      }}
      camera={{ fov: 44, near: 0.05, far: 6000, position: [0, 35, 70] }}
      onCreated={handleCreated}
      onPointerMissed={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      <color attach="background" args={['#02030a']} />
      <SceneRegistryContext.Provider value={registry}>
        <SimDriver clockRef={clockRef} />
        <Background quality={quality} />

        <ambientLight intensity={0.08} color="#a7bdff" />
        <pointLight
          position={[0, 0, 0]}
          intensity={3.5}
          decay={0.18}
          distance={0}
          color="#fff2de"
          castShadow
          shadow-mapSize-width={quality.shadowMapSize}
          shadow-mapSize-height={quality.shadowMapSize}
          shadow-bias={-0.0008}
          shadow-normalBias={0.014}
          shadow-camera-near={0.15}
          shadow-camera-far={170}
        />

        <Sun
          scaleMode={scaleMode}
          quality={quality}
          showLabel={showLabels && command.focusId === null}
          clockRef={clockRef}
          onSelect={onSelectBody}
        />

        {PLANET_ORDER.map((id) => (
          <Planet
            key={id}
            body={BODIES[id]}
            scaleMode={scaleMode}
            showOrbits={showOrbits}
            showMoons={showMoons}
            showLabel={showLabels && (command.focusId === null || command.focusId === id)}
            clockRef={clockRef}
            focused={command.focusId === id}
            assets={assets}
            quality={quality}
            onSelect={onSelectBody}
          />
        ))}

        <EarthSatellites
          visible={command.focusId === 'earth'}
          layers={satelliteLayers}
          showLabels={showLabels}
          onSelectSatellite={onSelectSatellite}
        />

        <AsteroidBelt scaleMode={scaleMode} quality={quality} clockRef={clockRef} />

        <CameraRig
          command={command}
          scaleMode={scaleMode}
          onFlightStart={onFlightStart}
          onFlightEnd={onFlightEnd}
        />

        <PerformanceMonitor
          ms={250}
          iterations={6}
          threshold={0.82}
          flipflops={2}
          onDecline={handleDecline}
          onIncline={handleIncline}
        />

        <Effects quality={quality} />
      </SceneRegistryContext.Provider>
    </Canvas>
  );
}

