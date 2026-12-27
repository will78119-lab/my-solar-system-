import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Info } from 'lucide-react';
import type { CameraCommand } from './components/scene/CameraRig';
import { SolarSystemScene } from './components/scene/SolarSystemScene';
import { detectQuality } from './components/scene/quality';
import { loadSceneTextures, type SceneTextureAssets } from './components/scene/textures';
import { CompareModal } from './components/ui/CompareModal';
import { ControlBar } from './components/ui/ControlBar';
import { HeroIntro } from './components/ui/HeroIntro';
import { InspectorPanel } from './components/ui/InspectorPanel';
import { LoadingOverlay } from './components/ui/LoadingOverlay';
import { OrbitHints } from './components/ui/OrbitHints';
import { PlanetDock } from './components/ui/PlanetDock';
import { SourcesModal } from './components/ui/SourcesModal';
import { TopBar } from './components/ui/TopBar';
import { WarpOverlay, type WarpState } from './components/ui/WarpOverlay';
import type { DistanceUnit, TempUnit } from './components/ui/format';
import type { BodyId, ScaleMode } from './data/solarSystem';
import { useI18n } from './i18n';

function hasWebGLSupport(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function App() {
  const { lang, t } = useI18n();

  const [quality] = useState(detectQuality);
  const [webglOk] = useState(hasWebGLSupport);
  const [loadError, setLoadError] = useState(false);
  const [assets, setAssets] = useState<SceneTextureAssets | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [minElapsed, setMinElapsed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const [command, setCommand] = useState<CameraCommand>({ focusId: null, nonce: 0 });
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [scaleMode, setScaleMode] = useState<ScaleMode>('educational');
  const [showOrbits, setShowOrbits] = useState(true);
  const [showMoons, setShowMoons] = useState(true);
  const [compareOpen, setCompareOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);

  const [flight, setFlight] = useState<WarpState | null>(null);
  const flightKeyRef = useRef(0);

  const [dprScale, setDprScale] = useState(1);
  const [distanceUnit, setDistanceUnit] = useState<DistanceUnit>('km');
  const [tempUnit, setTempUnit] = useState<TempUnit>('C');

  // Load and process textures before the WebGL canvas mounts.
  useEffect(() => {
    if (!webglOk) return undefined;
    let cancelled = false;
    loadSceneTextures(quality.tier)
      .then((result) => {
        if (!cancelled) setAssets(result);
      })
      .catch((error) => {
        console.error('Failed to prepare scene textures', error);
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [quality.tier, webglOk]);

  // Keep the loading screen visible long enough to avoid a flash.
  useEffect(() => {
    const timer = window.setTimeout(() => setMinElapsed(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loaded) return undefined;
    if (!webglOk || loadError) {
      const timer = window.setTimeout(() => setLoaded(true), 280);
      return () => window.clearTimeout(timer);
    }
    if (!minElapsed || !assets || !sceneReady) return undefined;
    const timer = window.setTimeout(() => setLoaded(true), 380);
    return () => window.clearTimeout(timer);
  }, [loaded, minElapsed, assets, sceneReady, webglOk, loadError]);

  const handleSceneReady = useCallback(() => setSceneReady(true), []);

  const handleSelect = useCallback((id: BodyId) => {
    setCompareOpen(false);
    setSourcesOpen(false);
    setCommand((prev) => ({ focusId: id, nonce: prev.nonce + 1 }));
    setInspectorOpen(true);
  }, []);

  const handleReset = useCallback(() => {
    setCommand((prev) => ({ focusId: null, nonce: prev.nonce + 1 }));
    setInspectorOpen(false);
  }, []);

  const handleCloseInspector = useCallback(() => setInspectorOpen(false), []);

  const handleFlightStart = useCallback(
    (duration: number, target: BodyId | null) => {
      const reduceMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) {
        setFlight(null);
        return;
      }
      flightKeyRef.current += 1;
      setFlight({
        key: flightKeyRef.current,
        durationMs: Math.round(duration * 1000),
        targetName: target ? t(`bodies.${target}.name`, undefined, { digits: false }) : '',
      });
    },
    [t],
  );

  const handleFlightEnd = useCallback(() => setFlight(null), []);
  const handleWarpComplete = useCallback(() => setFlight(null), []);

  const handlePerformanceDecline = useCallback(() => {
    setDprScale((prev) => Math.max(0.65, Math.round((prev - 0.15) * 100) / 100));
  }, []);

  const handlePerformanceIncline = useCallback(() => {
    setDprScale((prev) => Math.min(1, Math.round((prev + 0.08) * 100) / 100));
  }, []);

  const dpr = useMemo(() => {
    const device = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    return Math.min(device, quality.maxDpr * dprScale);
  }, [quality.maxDpr, dprScale]);

  const focusId = command.focusId;
  const sceneUnavailable = !webglOk || loadError;

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#02030a] text-slate-100">
      {/* 3D scene */}
      <div className="fixed inset-0 z-0">
        {assets && !sceneUnavailable ? (
          <SolarSystemScene
            assets={assets}
            quality={quality}
            command={command}
            scaleMode={scaleMode}
            showOrbits={showOrbits}
            showMoons={showMoons}
            dpr={dpr}
            onSelectBody={handleSelect}
            onFlightStart={handleFlightStart}
            onFlightEnd={handleFlightEnd}
            onReady={handleSceneReady}
            onPerformanceDecline={handlePerformanceDecline}
            onPerformanceIncline={handlePerformanceIncline}
          />
        ) : null}
      </div>

      {/* Readability scrims */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-10 h-36 bg-gradient-to-b from-[#02040c]/80 via-[#02040c]/30 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-[#02040c]/85 via-[#02040c]/35 to-transparent"
        aria-hidden="true"
      />

      <TopBar onOpenSources={() => setSourcesOpen(true)} onHome={handleReset} />

      {sceneUnavailable ? (
        <div className="fixed inset-0 z-20 flex items-center justify-center px-4 sm:px-6">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#070b1a]/95 p-6 text-center shadow-glass backdrop-blur-2xl sm:p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/20 bg-amber-400/10 text-amber-200">
              <Info className="h-5 w-5" aria-hidden="true" />
            </div>
            <h1
              className={`mt-4 font-semibold text-white ${
                lang === 'my'
                  ? 'text-[20px] leading-[1.7] sm:text-[23px]'
                  : 'text-[22px] leading-[1.2] tracking-[-0.02em] sm:text-[26px]'
              }`}
            >
              {webglOk ? t('scene.errorLoadTitle') : t('scene.errorWebglTitle')}
            </h1>
            <p
              className={`mt-2.5 text-[12px] text-slate-300 sm:text-[12.5px] ${
                lang === 'my' ? 'leading-[1.95]' : 'leading-[1.75]'
              }`}
            >
              {webglOk ? t('scene.errorLoadBody') : t('scene.errorWebglBody')}
            </p>
            <p
              className={`mt-3 text-[10.5px] text-slate-500 ${
                lang === 'my' ? 'leading-[1.9]' : 'leading-[1.75]'
              }`}
            >
              {t('scene.errorHint')}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-300 to-sky-400 px-5 py-2.5 text-[12px] font-semibold leading-[1.8] text-[#03101f] shadow-[0_12px_32px_-12px_rgba(56,189,248,0.9)] transition-all hover:brightness-110 active:scale-[0.99]"
            >
              {t('scene.retry')}
            </button>
          </div>
        </div>
      ) : (
        <>
          <ControlBar
            scaleMode={scaleMode}
            onScaleModeChange={setScaleMode}
            showOrbits={showOrbits}
            onToggleOrbits={() => setShowOrbits((prev) => !prev)}
            showMoons={showMoons}
            onToggleMoons={() => setShowMoons((prev) => !prev)}
            onOpenCompare={() => setCompareOpen(true)}
            onReset={handleReset}
          />

          {focusId === null && loaded ? (
            <HeroIntro scaleMode={scaleMode} onExploreEarth={() => handleSelect('earth')} />
          ) : null}

          <OrbitHints />

          {/* Small persistent source credit (desktop) */}
          <button
            type="button"
            onClick={() => setSourcesOpen(true)}
            title={t('topbar.sources')}
            className="fixed bottom-6 left-6 z-20 hidden items-center gap-2 rounded-full border border-white/[0.07] bg-[#050817]/45 px-3 py-1.5 text-[9.5px] font-medium leading-[1.7] tracking-[0.02em] text-slate-400 backdrop-blur-md transition-colors hover:border-cyan-300/25 hover:text-cyan-100 xl:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300/85 shadow-[0_0_8px_rgba(110,231,183,0.8)]" aria-hidden="true" />
            NASA · ESA · Solar System Scope
          </button>

          <InspectorPanel
            focusId={focusId}
            open={inspectorOpen}
            onClose={handleCloseInspector}
            onNavigate={handleSelect}
            onOpenCompare={() => setCompareOpen(true)}
            distanceUnit={distanceUnit}
            tempUnit={tempUnit}
            onDistanceUnitChange={setDistanceUnit}
            onTempUnitChange={setTempUnit}
          />

          <PlanetDock selectedId={focusId} onSelect={handleSelect} />
        </>
      )}

      <WarpOverlay flight={flight} onComplete={handleWarpComplete} />

      <CompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        distanceUnit={distanceUnit}
        tempUnit={tempUnit}
        onDistanceUnitChange={setDistanceUnit}
        onTempUnitChange={setTempUnit}
      />

      <SourcesModal open={sourcesOpen} onClose={() => setSourcesOpen(false)} />

      <LoadingOverlay done={loaded} />
    </div>
  );
}
