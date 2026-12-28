import { useCallback, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei';
import { Bloom, EffectComposer, ToneMapping, Vignette } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';
import * as THREE from 'three';
import { BODIES, PLANET_ORDER, type BodyId, type ScaleMode } from '../../data/solarSystem';
import type { SimClock } from '../../sim/simulation';
import { AsteroidBelt } from './AsteroidBelt';
import { Background } from './Background';
import { CameraRig, type CameraCommand } from './CameraRig';
import { EarthSatellites } from './EarthSatellites';
import { SpacecraftStage } from './SpacecraftStage';
import { MercuryStage, MercuryOrbitCrafts } from './MercuryStage';
import { VenusStage, VenusOrbitCrafts } from './VenusStage';
import { MarsStage, MarsOrbitCrafts } from './MarsStage';
import { isMarsLanderId } from '../../data/mars';
import { isVenusLanderId } from '../../data/venusLanders';
import { OuterStage, OuterOrbitCrafts, SurfaceStage } from './OuterStage';
import { isTitanLanderId, isMoonLanderId } from '../../data/spacecraft';
import type { OuterBodyId, OuterView } from '../../data/outer';
import type { MercuryCraftId, MercuryLayerId, MercuryView } from '../../data/mercury';
import type { VenusCraftId, VenusLayerId, VenusView } from '../../data/venus';
import type { MarsCraftId, MarsLayerId, MarsView } from '../../data/mars';
import { SPACECRAFT_DEF_BY_ID } from '../../data/spacecraft';
import type { EarthDetailTab, EarthLayerId, SatelliteLayerState } from '../../data/earthExplorer';
import { Planet } from './Planet';
import { SceneRegistryContext, useSceneRegistry, type BodyRegistry } from './registry';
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
  earthSelected: boolean;
  mercurySelected: boolean;
  venusSelected: boolean;
  marsSelected: boolean;
  detailMode: boolean;
  detailTab: EarthDetailTab;
  /** Earth Orbit view: craft the camera follows (null = whole Earth). */
  orbitFocusId: string | null;
  /** Spacecraft Explorer: isolated craft showcase, planets hidden. */
  spacecraftId: string | null;
  spacecraftNonce: number;
  explode: number;
  detailStationId: string | null;
  detailNonce: number;
  cutaway: number;
  mercuryView: MercuryView | null;
  mercuryNonce: number;
  mercuryExplode: number;
  mercuryLayerId: MercuryLayerId;
  onSelectMercuryLayer: (id: MercuryLayerId) => void;
  mercuryFocusId: MercuryCraftId | null;
  onSelectMercuryCraft: (id: MercuryCraftId) => void;
  mercuryPlaying: boolean;
  venusView: VenusView | null;
  venusNonce: number;
  venusExplode: number;
  venusLayerId: VenusLayerId;
  onSelectVenusLayer: (id: VenusLayerId) => void;
  venusFocusId: VenusCraftId | null;
  onSelectVenusCraft: (id: VenusCraftId) => void;
  venusPlaying: boolean;
  marsView: MarsView | null;
  marsNonce: number;
  marsExplode: number;
  marsLayerId: MarsLayerId;
  onSelectMarsLayer: (id: MarsLayerId) => void;
  marsFocusId: MarsCraftId | null;
  onSelectMarsCraft: (id: MarsCraftId) => void;
  marsPlaying: boolean;
  outerBody: OuterBodyId | 'moon' | null;
  outerView: OuterView | null;
  outerNonce: number;
  outerExplode: number;
  outerLayerId: string;
  onSelectOuterLayer: (id: string) => void;
  outerFocusId: string | null;
  onSelectOuterCraft: (id: string | null) => void;
  outerPlaying: boolean;
  outerSelected: OuterBodyId | null;
  onOpenOuterCraft: (id: string) => void;
  onDescendMoon?: (id: string) => void;
  onOpenLander: (id: string) => void;
  onOpenMarsLander: (id: string) => void;
  selectedLayerId: EarthLayerId;
  onSelectLayer: (id: EarthLayerId) => void;
  panelOpen: boolean;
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
    <EffectComposer multisampling={4} enableNormalPass={false}>
      {quality.bloom ? (
        <Bloom
          mipmapBlur
          luminanceThreshold={1.15}
          luminanceSmoothing={0.28}
          intensity={0.55}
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


/** Studio-style key/fill lights that track Earth in Detailed Mode. */
function DetailLights({ registry }: { registry: BodyRegistry }) {
  const keyRef = useRef<THREE.DirectionalLight>(null);
  const fillRef = useRef<THREE.DirectionalLight>(null);
  const targetRef = useRef<THREE.Object3D>(null);
  useFrame((state) => {
    const earth = registry.current.earth;
    if (!earth || !keyRef.current || !fillRef.current || !targetRef.current) return;
    const pos = earth.position;
    // Studio lighting from the camera side, so the cutaway and stations
    // are always lit toward the viewer regardless of the Sun direction.
    const camDir = state.camera.position.clone().sub(pos);
    if (camDir.lengthSq() < 1e-8) camDir.set(0, 0.4, 1);
    camDir.normalize();
    const side = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), camDir).normalize();
    keyRef.current.position
      .copy(pos)
      .addScaledVector(camDir, 14)
      .addScaledVector(side, 5)
      .add(new THREE.Vector3(0, 7, 0));
    fillRef.current.position
      .copy(pos)
      .addScaledVector(camDir, 9)
      .addScaledVector(side, -7)
      .add(new THREE.Vector3(0, -3, 0));
    targetRef.current.position.copy(pos);
    keyRef.current.target = targetRef.current;
    fillRef.current.target = targetRef.current;
  });
  return (
    <>
      <object3D ref={targetRef} />
      <directionalLight
        ref={keyRef}
        intensity={3.4}
        color="#fff4e0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
        shadow-normalBias={0.01}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
        shadow-camera-near={4}
        shadow-camera-far={30}
      />
      <directionalLight ref={fillRef} intensity={1.15} color="#7fb2ff" />
      <hemisphereLight intensity={0.6} color="#bcd6ff" groundColor="#1a1208" />
    </>
  );
}

/** Follows a planet in the main scene, scaled to its radius — the same
 *  way EarthSatellites follows Earth (v2.8: Mercury/Venus like Earth). */
function PlanetOrbiters({
  bodyId,
  stageRadius,
  children,
}: {
  bodyId: BodyId;
  stageRadius: number;
  children: React.ReactNode;
}) {
  const registry = useSceneRegistry();
  const rootRef = useRef<THREE.Group>(null);
  useFrame(() => {
    const body = registry.current[bodyId];
    if (!rootRef.current || !body) return;
    rootRef.current.position.copy(body.position);
    rootRef.current.scale.setScalar(Math.max(body.radius, 0.001) / stageRadius);
  });
  return <group ref={rootRef}>{children}</group>;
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
  earthSelected,
  mercurySelected,
  venusSelected,
  marsSelected,
  detailMode,
  detailTab,
  orbitFocusId,
  spacecraftId,
  spacecraftNonce,
  explode,
  detailStationId,
  detailNonce,
  cutaway,
  mercuryView,
  mercuryNonce,
  mercuryExplode,
  mercuryLayerId,
  onSelectMercuryLayer,
  mercuryFocusId,
  onSelectMercuryCraft,
  mercuryPlaying,
  venusView,
  venusNonce,
  venusExplode,
  venusLayerId,
  onSelectVenusLayer,
  venusFocusId,
  onSelectVenusCraft,
  venusPlaying,
  marsView,
  marsNonce,
  marsExplode,
  marsLayerId,
  onSelectMarsLayer,
  marsFocusId,
  onSelectMarsCraft,
  marsPlaying,
  outerBody, outerView, outerNonce, outerExplode, outerLayerId, onSelectOuterLayer,
  outerFocusId, onSelectOuterCraft, outerPlaying, outerSelected, onOpenOuterCraft, onDescendMoon,
  onOpenLander,
  onOpenMarsLander,
  selectedLayerId,
  onSelectLayer,
  panelOpen,
  onFlightStart,
  onFlightEnd,
  onReady,
  onPerformanceDecline,
  onPerformanceIncline,
}: SolarSystemSceneProps) {
  const registry = useRef<BodyRegistry['current']>({ stations: {} });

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

        {detailMode && <DetailLights registry={registry} />}
        {(detailMode || spacecraftId) && (
          <Environment resolution={64} frames={1} background={false}>
            <group rotation={[-Math.PI / 3, 0, 0]}>
              <Lightformer form="rect" intensity={4} position={[0, 5, -9]} scale={[10, 10, 1]} color="#dbeafe" />
              <Lightformer form="rect" intensity={2} position={[-5, 1, -1]} scale={[8, 3, 1]} color="#93c5fd" />
              <Lightformer form="rect" intensity={2.5} position={[6, -1, 2]} scale={[8, 3, 1]} color="#fde68a" />
              <Lightformer form="circle" intensity={3} position={[0, 6, 4]} scale={[4, 4, 1]} color="#ffffff" />
            </group>
          </Environment>
        )}

        {!detailMode && !spacecraftId && !mercuryView && !venusView && !marsView && !outerView && (
        <Sun
          scaleMode={scaleMode}
          quality={quality}
          showLabel={showLabels && command.focusId === null}
          dimmed={command.focusId !== null && command.focusId !== 'sun'}
          clockRef={clockRef}
          onSelect={onSelectBody}
        />
        )}

        {PLANET_ORDER.filter((id) => !spacecraftId && !mercuryView && !venusView && !marsView && !outerView && (!detailMode || id === 'earth')).map((id) => (
          <Planet
            key={id}
            body={BODIES[id]}
            scaleMode={scaleMode}
            showOrbits={showOrbits && !detailMode}
            showMoons={showMoons && !(detailMode && detailTab === 'orbit')}
            showLabel={showLabels && !detailMode && command.focusId === null}
            clockRef={clockRef}
            focused={command.focusId === id}
            assets={assets}
            quality={quality}
            onSelect={onSelectBody}
            detailMode={detailMode && detailTab === 'interior' && id === 'earth'}
            detailHidden={detailMode && detailTab === 'stations' && id === 'earth'}
            explode={explode}
            cutaway={cutaway}
            selectedLayerId={selectedLayerId}
            onSelectLayer={onSelectLayer}
            detailNonce={detailNonce}
            detailStationId={detailMode ? detailStationId : null}
          />
        ))}

        <EarthSatellites
          visible={
            spacecraftId || mercuryView || venusView || marsView || outerView
              ? false
              : detailMode
                ? detailTab === 'stations' || detailTab === 'orbit'
                : earthSelected
          }
          layers={satelliteLayers}
          showLabels={showLabels}
          detailMode={detailMode}
          stationsOnly={detailMode && detailTab === 'stations'}
          orbitMode={detailMode && detailTab === 'orbit'}
          clockRef={clockRef}
          focusedStationId={
            detailMode
              ? detailTab === 'orbit'
                ? orbitFocusId
                : detailStationId
              : null
          }
          onSelectSatellite={onSelectSatellite}
        />

        {mercurySelected && !detailMode && !spacecraftId && !mercuryView && !venusView && !marsView && !outerView && (
          <PlanetOrbiters bodyId="mercury" stageRadius={1.02}>
            <MercuryOrbitCrafts playing={mercuryPlaying} onSelectCraft={onSelectMercuryCraft} />
          </PlanetOrbiters>
        )}
        {venusSelected && !detailMode && !spacecraftId && !mercuryView && !venusView && !marsView && !outerView && (
          <PlanetOrbiters bodyId="venus" stageRadius={0.92}>
            <VenusOrbitCrafts playing={venusPlaying} onSelectCraft={onSelectVenusCraft} />
          </PlanetOrbiters>
        )}

        {marsSelected && !detailMode && !spacecraftId && !mercuryView && !venusView && !marsView && !outerView && (
          <PlanetOrbiters bodyId="mars" stageRadius={0.92}>
            <MarsOrbitCrafts playing={marsPlaying} onSelectCraft={onSelectMarsCraft} />
          </PlanetOrbiters>
        )}

        {outerSelected && !detailMode && !spacecraftId && !mercuryView && !venusView && !marsView && !outerView && (
          outerSelected === 'sun' ? (
            <PlanetOrbiters bodyId="sun" stageRadius={0.92}>
              <OuterOrbitCrafts bodyId="sun" playing={outerPlaying} onSelectCraft={(id) => onSelectOuterCraft(id)} />
            </PlanetOrbiters>
          ) : (
            <PlanetOrbiters bodyId={outerSelected} stageRadius={0.92}>
              <OuterOrbitCrafts bodyId={outerSelected} playing={outerPlaying} onSelectCraft={(id) => onSelectOuterCraft(id)} />
            </PlanetOrbiters>
          )
        )}

        {!detailMode && !spacecraftId && !mercuryView && !venusView && !marsView && !outerView && (
          <AsteroidBelt scaleMode={scaleMode} quality={quality} clockRef={clockRef} />
        )}

        {mercuryView && (
          <MercuryStage
            view={mercuryView}
            explode={mercuryExplode}
            selectedLayerId={mercuryLayerId}
            onSelectLayer={onSelectMercuryLayer}
            focusCraftId={mercuryFocusId}
            onSelectCraft={onSelectMercuryCraft}
            playing={mercuryPlaying}
            showLabels={showLabels}
          />
        )}

        {venusView && (
          <VenusStage
            view={venusView}
            explode={venusExplode}
            selectedLayerId={venusLayerId}
            onSelectLayer={onSelectVenusLayer}
            focusCraftId={venusFocusId}
            onSelectCraft={onSelectVenusCraft}
            playing={venusPlaying}
            showLabels={showLabels}
            onOpenLander={onOpenLander}
          />
        )}

        {/* Venus landers are studied on the Venus terrain itself
            (same sky/fog/ground as the surface view), showing only the
            selected craft — never the black-background showcase. */}
        {isVenusLanderId(spacecraftId) && (
          <VenusStage
            view="surface"
            explode={venusExplode}
            selectedLayerId={venusLayerId}
            onSelectLayer={onSelectVenusLayer}
            focusCraftId={null}
            onSelectCraft={onSelectVenusCraft}
            playing={venusPlaying}
            showLabels={showLabels}
            onOpenLander={onOpenLander}
            singleLanderId={spacecraftId}
          />
        )}
        {marsView && (
          <MarsStage
            view={marsView}
            explode={marsExplode}
            selectedLayerId={marsLayerId}
            onSelectLayer={onSelectMarsLayer}
            focusCraftId={marsFocusId}
            onSelectCraft={onSelectMarsCraft}
            playing={marsPlaying}
            showLabels={showLabels}
            onOpenLander={onOpenMarsLander}
          />
        )}

        {/* Mars rovers/landers are studied on the Mars terrain itself,
            only the selected craft — never black-background showcase. */}
        {isMarsLanderId(spacecraftId) && (
          <MarsStage
            view="surface"
            explode={marsExplode}
            selectedLayerId={marsLayerId}
            onSelectLayer={onSelectMarsLayer}
            focusCraftId={null}
            onSelectCraft={onSelectMarsCraft}
            playing={marsPlaying}
            showLabels={showLabels}
            onOpenLander={onOpenMarsLander}
            singleLanderId={spacecraftId}
          />
        )}
        {outerView && outerBody && outerBody !== 'moon' && (
          <OuterStage bodyId={outerBody} view={outerView} explode={outerExplode}
            selectedLayerId={outerLayerId} onSelectLayer={onSelectOuterLayer}
            focusCraftId={outerFocusId} onSelectCraft={onSelectOuterCraft}
            playing={outerPlaying} onOpenCraft={onOpenOuterCraft} onDescendMoon={onDescendMoon} />
        )}
        {outerView === 'surface' && outerBody === 'moon' && (
          <SurfaceStage kind="moon" onOpenCraft={onOpenOuterCraft} />
        )}
        {isTitanLanderId(spacecraftId) && (
          <SurfaceStage kind="titan" singleId={spacecraftId} onOpenCraft={onOpenOuterCraft} />
        )}
        {isMoonLanderId(spacecraftId) && (
          <SurfaceStage kind="moon" singleId={spacecraftId} onOpenCraft={onOpenOuterCraft} />
        )}
        {spacecraftId && !isVenusLanderId(spacecraftId) && !isMarsLanderId(spacecraftId) && !isTitanLanderId(spacecraftId) && !isMoonLanderId(spacecraftId) && SPACECRAFT_DEF_BY_ID[spacecraftId] && (
          <SpacecraftStage
            key={spacecraftId}
            def={SPACECRAFT_DEF_BY_ID[spacecraftId]}
          />
        )}

        <CameraRig
          command={command}
          scaleMode={scaleMode}
          onFlightStart={onFlightStart}
          onFlightEnd={onFlightEnd}
          detailMode={detailMode}
          detailTab={detailTab}
          orbitFocusId={orbitFocusId}
          detailStationId={detailStationId}
          detailNonce={detailNonce}
          spacecraftId={spacecraftId}
          spacecraftNonce={spacecraftNonce}
          mercuryView={mercuryView}
          mercuryFocusId={mercuryFocusId}
          mercuryNonce={mercuryNonce}
          venusView={venusView}
          venusFocusId={venusFocusId}
          venusNonce={venusNonce}
          marsView={marsView}
          marsFocusId={marsFocusId}
          marsNonce={marsNonce}
          outerBody={outerBody}
          outerView={outerView}
          outerFocusId={outerFocusId}
          outerNonce={outerNonce}
          panelOpen={panelOpen}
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

