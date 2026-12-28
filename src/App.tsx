import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Info } from 'lucide-react';
import type { CameraCommand } from './components/scene/CameraRig';
import { SolarSystemScene } from './components/scene/SolarSystemScene';
import { detectQuality } from './components/scene/quality';
import { loadSceneTextures, type SceneTextureAssets } from './components/scene/textures';
import { CompareModal } from './components/ui/CompareModal';
import { ControlBar } from './components/ui/ControlBar';
import { EarthExplorer, type EarthView } from './components/ui/EarthExplorer';
import { EarthDetailPanel } from './components/ui/EarthDetailPanel';
import { MercuryPanel } from './components/ui/MercuryPanel';
import { VenusPanel } from './components/ui/VenusPanel';
import { MarsPanel } from './components/ui/MarsPanel';
import { OuterPanel } from './components/ui/OuterPanel';
import { OUTER_BODIES, type OuterBodyId, type OuterView } from './data/outer';
import { canonicalMoonRoute } from './data/moonSurfaces';
import type { MercuryCraftId, MercuryLayerId, MercuryView } from './data/mercury';
import type { VenusCraftId, VenusLayerId, VenusView } from './data/venus';
import { isMarsLanderId, type MarsCraftId, type MarsLayerId, type MarsView } from './data/mars';
import { SpacecraftGallery, SpacecraftPanel } from './components/ui/SpacecraftPanel';
import { SPACECRAFT_IDS, isTitanLanderId, isMoonLanderId, type SpacecraftPlanetScope } from './data/spacecraft';
import { isVenusLanderId } from './data/venusLanders';
import {
  DEFAULT_SATELLITE_LAYERS,
  ORBIT_CRAFT_BY_ID,
  type EarthDetailTab,
  type EarthLayerId,
  type SatelliteCategoryId,
  type SatelliteLayerState,
} from './data/earthExplorer';
import { HeroIntro } from './components/ui/HeroIntro';
import { InspectorPanel } from './components/ui/InspectorPanel';
import { LoadingOverlay } from './components/ui/LoadingOverlay';
import { OrbitHints } from './components/ui/OrbitHints';
import { PlanetDock } from './components/ui/PlanetDock';
import { SourcesModal } from './components/ui/SourcesModal';
import { TopBar } from './components/ui/TopBar';
import { WarpOverlay, type WarpState } from './components/ui/WarpOverlay';
import type { DistanceUnit, TempUnit } from './components/ui/format';
import { BODIES, type BodyId, type ScaleMode } from './data/solarSystem';
import {
  DEFAULT_SPEED,
  dateInputToMs,
  msToDateInput,
  speedDaysPerSec,
  type SimClock,
  type SpeedId,
} from './sim/simulation';
import { useI18n } from './i18n';

interface InitialView {
  planetId: BodyId | null;
  dateMs: number | null;
  earthView: EarthView | null;
  /** ?view=detail/interior/stations/iss opens Earth Detailed Mode. */
  earthDetail: boolean;
  detailTab: EarthDetailTab;
  detailStationId: string | null;
  orbitFocusId: string | null;
  /** ?view=spacecraft&id=<id> opens the Spacecraft Explorer. */
  spacecraftId: string | null;
  spacecraftGallery: boolean;
  mercuryView: MercuryView | null;
  mercuryCraftId: MercuryCraftId | null;
  venusView: VenusView | null;
  venusCraftId: VenusCraftId | null;
  marsView: MarsView | null;
  marsCraftId: MarsCraftId | null;
  outerBody: OuterBodyId | 'moon' | null;
  outerView: OuterView | null;
  outerCraftId: string | null;
  /** ?planet=mercury|venus&view=hub opens the hub menu, not orbit. */
  hubPlanet: BodyId | null;
}

/** Read ?planet=<id>&date=YYYY-MM-DD deep-link parameters, if present. */
function readInitialView(): InitialView {
  if (typeof window === 'undefined')
    return { planetId: null, dateMs: null, earthView: null, earthDetail: false, detailTab: 'interior', detailStationId: null, orbitFocusId: null, spacecraftId: null, spacecraftGallery: false, mercuryView: null, mercuryCraftId: null, venusView: null, venusCraftId: null, marsView: null, marsCraftId: null, outerBody: null, outerView: null, outerCraftId: null, hubPlanet: null };
  try {
    const params = new URLSearchParams(window.location.search);
    const planet = params.get('planet');
    const planetId =
      planet && planet in BODIES ? (planet as BodyId) : null;
    const date = params.get('date');
    const dateMs = date ? dateInputToMs(date) : null;
    const viewParam = params.get('view');
    const earthView: EarthView | null =
      viewParam === 'structure' || viewParam === 'satellites' || viewParam === 'history'
        ? viewParam
        : null;
    const earthDetail =
      viewParam === 'detail' || viewParam === 'interior' ||
      viewParam === 'stations' || viewParam === 'iss' || viewParam === 'orbit';
    const detailTab: EarthDetailTab =
      viewParam === 'stations' || viewParam === 'iss'
        ? 'stations'
        : viewParam === 'orbit'
          ? 'orbit'
          : 'interior';
    const detailStationId = viewParam === 'iss' ? 'iss' : detailTab === 'stations' ? 'iss' : null;
    const orbitFocusId =
      viewParam === 'orbit' && params.get('id') && ORBIT_CRAFT_BY_ID[params.get('id')!]
        ? params.get('id')
        : null;
    const rawIdParam = params.get('id');
    // v2.2: the old generic 'venera' id now opens Venera 13.
    const idParam = rawIdParam === 'venera' ? 'venera-13' : rawIdParam;
    const spacecraftId =
      viewParam === 'spacecraft' && idParam && SPACECRAFT_IDS.includes(idParam)
        ? idParam
        : null;
    const mercuryViews: MercuryView[] = ['info', 'layers', 'orbit', 'surface', 'spacecraft', 'moons'];
    // Selecting Mercury/Venus opens its hub modules first, like Earth
    // (v2.3); orbit/surface/etc. are chosen from the hub cards. A bare
    // ?planet=mercury|venus link therefore lands on the hub too.
    const mercuryView: MercuryView | null =
      planetId === 'mercury' && viewParam && mercuryViews.includes(viewParam as MercuryView)
        ? (viewParam as MercuryView)
        : null;
    const mercuryCraftIds: MercuryCraftId[] = ['mariner-10', 'messenger', 'mpo', 'mio'];
    const mercuryCraftId: MercuryCraftId | null =
      mercuryView && idParam && mercuryCraftIds.includes(idParam as MercuryCraftId)
        ? (idParam as MercuryCraftId)
        : null;
    const venusViews: VenusView[] = ['info', 'layers', 'orbit', 'surface', 'spacecraft', 'moons'];
    const venusView: VenusView | null =
      planetId === 'venus' && viewParam && venusViews.includes(viewParam as VenusView)
        ? (viewParam as VenusView)
        : null;
    const venusCraftIds: VenusCraftId[] = ['venera', 'magellan', 'venus-express', 'akatsuki', 'pioneer-venus', 'mariner-2'];
    const venusCraftId: VenusCraftId | null =
      venusView && idParam && venusCraftIds.includes(idParam as VenusCraftId)
        ? (idParam as VenusCraftId)
        : null;
    const marsViews: MarsView[] = ['info', 'layers', 'orbit', 'surface', 'spacecraft', 'moons'];
    const marsView: MarsView | null =
      planetId === 'mars' && viewParam && marsViews.includes(viewParam as MarsView)
        ? (viewParam as MarsView)
        : null;
    const marsCraftIds: MarsCraftId[] = ['mro', 'mars-odyssey', 'mars-express', 'maven', 'tgo', 'hope', 'tianwen-1', 'mgs', 'mangalyaan', 'mariner-9', 'mariner-4', 'mariner-6', 'mariner-7'];
    const marsCraftId: MarsCraftId | null =
      marsView && idParam && marsCraftIds.includes(idParam as MarsCraftId)
        ? (idParam as MarsCraftId)
        : null;
    const outerBodyIds: OuterBodyId[] = ['jupiter', 'saturn', 'uranus', 'neptune', 'sun'];
    const outerViews: OuterView[] = ['info', 'layers', 'orbit', 'surface', 'spacecraft', 'moons'];
    const isOuterBody = planetId !== null && outerBodyIds.includes(planetId as OuterBodyId);
    const outerBody: OuterBodyId | 'moon' | null =
      isOuterBody && viewParam && outerViews.includes(viewParam as OuterView) ? (planetId as OuterBodyId)
      : planetId === 'earth' && viewParam === 'moon-surface' ? 'moon' : null;
    let outerView: OuterView | null = outerBody ? (planetId === 'earth' ? 'surface' : (viewParam as OuterView)) : null;
    let outerCraftId: string | null = outerView && idParam ? idParam : null;
    // v4.7: a moon-surface deep link must show that moon, under its own
    // parent. planet=neptune&id=nereid -> Nereid; a mismatched id
    // (planet=neptune&id=titan) canonicalises to Titan under Saturn;
    // sun&view=surface has no moon, so it lands on Sun info.
    let outerBodyFinal: OuterBodyId | 'moon' | null = outerBody;
    if (outerBody && outerView === 'surface') {
      const route = canonicalMoonRoute(outerBody, outerCraftId);
      if (route) { outerBodyFinal = route.body as OuterBodyId | 'moon'; outerCraftId = route.id; }
      else outerView = 'info';
    }
    const spacecraftGallery = viewParam === 'spacecraft' && !spacecraftId && !mercuryView && !venusView && !marsView && !outerView;
    return { planetId, dateMs, earthView, earthDetail: planetId === 'mercury' || planetId === 'venus' || planetId === 'mars' || outerView ? false : earthDetail, detailTab, detailStationId, orbitFocusId, spacecraftId: mercuryView || venusView || marsView || outerView ? null : spacecraftId, spacecraftGallery, mercuryView, mercuryCraftId, venusView, venusCraftId, marsView, marsCraftId, outerBody: outerBodyFinal, outerView, outerCraftId, hubPlanet: (viewParam === 'hub' || !viewParam) && (planetId === 'mercury' || planetId === 'venus' || planetId === 'mars' || isOuterBody) ? planetId : null };
  } catch {
    return { planetId: null, dateMs: null, earthView: null, earthDetail: false, detailTab: 'interior', detailStationId: null, orbitFocusId: null, spacecraftId: null, spacecraftGallery: false, mercuryView: null, mercuryCraftId: null, venusView: null, venusCraftId: null, marsView: null, marsCraftId: null, outerBody: null, outerView: null, outerCraftId: null, hubPlanet: null };
  }
}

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
  // v2.6 authoritative bottom-bar selection. Selected = planet centred
  // with orbiting craft (where available) + side Main Information
  // Module. Deselected = plain system, no module, no craft, no pill.
  const [selectedId, setSelectedId] = useState<BodyId | null>(null);
  const [scaleMode, setScaleMode] = useState<ScaleMode>('educational');
  const [showOrbits, setShowOrbits] = useState(true);
  const [showMoons, setShowMoons] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [shareCopied, setShareCopied] = useState(false);

  const [initialView] = useState(readInitialView);
  const clockRef = useRef<SimClock>({
    ms: initialView.dateMs ?? Date.now(),
    speedDaysPerSec: speedDaysPerSec(DEFAULT_SPEED),
    playing: true,
  });
  const [playing, setPlaying] = useState(true);
  const [speedId, setSpeedId] = useState<SpeedId>(DEFAULT_SPEED);
  const [compareOpen, setCompareOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [earthExplorerOpen, setEarthExplorerOpen] = useState(false);
  const [earthView, setEarthView] = useState<EarthView>('structure');
  const [selectedSatelliteId, setSelectedSatelliteId] = useState('iss');
  const [satelliteLayers, setSatelliteLayers] =
    useState<SatelliteLayerState>(DEFAULT_SATELLITE_LAYERS);
  const [earthDetail, setEarthDetail] = useState(false);
  const [detailTab, setDetailTab] = useState<EarthDetailTab>('interior');
  const [orbitFocusId, setOrbitFocusId] = useState<string | null>(null);
  const [detailStationId, setDetailStationId] = useState<string | null>(null);
  const [explode, setExplode] = useState(0);
  const explodeAnimRef = useRef<number | null>(null);
  const [detailNonce, setDetailNonce] = useState(0);
  const [cutaway, setCutaway] = useState(1);
  const [selectedLayerId, setSelectedLayerId] = useState<EarthLayerId>('outer-core');
  const [mercuryView, setMercuryView] = useState<MercuryView | null>(null);
  const [mercuryNonce, setMercuryNonce] = useState(0);
  const [mercuryExplode, setMercuryExplode] = useState(0);
  const mercuryExplodeRef = useRef(0);
  const mercuryExplodeAnimRef = useRef<number | null>(null);
  const [mercuryLayerId, setMercuryLayerId] = useState<MercuryLayerId>('outer-core');
  const [mercuryFocusId, setMercuryFocusId] = useState<MercuryCraftId | null>(null);
  const [mercuryPlaying, setMercuryPlaying] = useState(true);
  const [venusView, setVenusView] = useState<VenusView | null>(null);
  const [venusNonce, setVenusNonce] = useState(0);
  const [venusExplode, setVenusExplode] = useState(0);
  const venusExplodeRef = useRef(0);
  const venusExplodeAnimRef = useRef<number | null>(null);
  const [venusLayerId, setVenusLayerId] = useState<VenusLayerId>('clouds');
  const [venusFocusId, setVenusFocusId] = useState<VenusCraftId | null>(null);
  const [venusPlaying, setVenusPlaying] = useState(true);
  const [marsView, setMarsView] = useState<MarsView | null>(null);
  const [marsNonce, setMarsNonce] = useState(0);
  const [marsExplode, setMarsExplode] = useState(0);
  const marsExplodeRef = useRef(0);
  const marsExplodeAnimRef = useRef<number | null>(null);
  const [marsLayerId, setMarsLayerId] = useState<MarsLayerId>('atmosphere');
  const [marsFocusId, setMarsFocusId] = useState<MarsCraftId | null>(null);
  const [marsPlaying, setMarsPlaying] = useState(true);
  const [outerBody, setOuterBody] = useState<OuterBodyId | 'moon' | null>(null);
  const [outerView, setOuterView] = useState<OuterView | null>(null);
  const [outerNonce, setOuterNonce] = useState(0);
  const [outerExplode, setOuterExplode] = useState(0);
  const outerExplodeRef = useRef(0);
  const outerExplodeAnimRef = useRef<number | null>(null);
  const [outerLayerId, setOuterLayerId] = useState('atmosphere');
  const [outerFocusId, setOuterFocusId] = useState<string | null>(null);
  const [outerPlaying, setOuterPlaying] = useState(true);
  const outerReturnRef = useRef<{ body: OuterBodyId | 'moon'; view: OuterView; craftId: string | null }>({ body: 'jupiter', view: 'orbit', craftId: null });
  const [spacecraftId, setSpacecraftId] = useState<string | null>(null);
  const [spacecraftGalleryOpen, setSpacecraftGalleryOpen] = useState(false);
  // v2.4: planet context — inside a planet hub only that planet's craft
  // are listed (chips/prev-next/gallery); top gallery + search stay global.
  const [spacecraftScope, setSpacecraftScope] = useState<SpacecraftPlanetScope | null>(null);
  const [galleryScope, setGalleryScope] = useState<SpacecraftPlanetScope | null>(null);
  const [spacecraftNonce, setSpacecraftNonce] = useState(0);
  const spacecraftReturnRef = useRef<
    'overview' | 'earth-hub' | 'earth-stations' | 'earth-orbit' | 'mercury' | 'venus' | 'mars' | 'outer'
  >('overview');
  const mercuryReturnRef = useRef<{ view: MercuryView; craftId: MercuryCraftId | null }>({
    view: 'orbit',
    craftId: null,
  });
  const venusReturnRef = useRef<{ view: VenusView; craftId: VenusCraftId | null }>({
    view: 'orbit',
    craftId: null,
  });
  const marsReturnRef = useRef<{ view: MarsView; craftId: MarsCraftId | null }>({
    view: 'orbit',
    craftId: null,
  });
  const detailEnteredRef = useRef(false);
  // v2.8: Mercury/Venus behave exactly like Earth — one model in the
  // main scene, orbiting craft around the real planet, fly-camera
  // travel planet to planet. During a planet-to-planet flight the
  // Main Information Module waits and opens on landing, so the flight
  // itself stays visible (no early module swap, no dark scene).
  const [inspectorPending, setInspectorPending] = useState(false);
  const pendingInspectorRef = useRef(false);
  const pendingInspectorArmedRef = useRef(false);
  const pendingInspectorTokenRef = useRef(0);
  const travelTimerRef = useRef<number | null>(null);
  const cancelTravel = useCallback(() => {
    if (travelTimerRef.current !== null) {
      window.clearTimeout(travelTimerRef.current);
      travelTimerRef.current = null;
    }
    pendingInspectorRef.current = false;
    pendingInspectorArmedRef.current = false;
    pendingInspectorTokenRef.current += 1;
    setInspectorPending(false);
  }, []);
  const armInspectorDelay = useCallback(() => {
    pendingInspectorRef.current = true;
    pendingInspectorArmedRef.current = false;
    setInspectorPending(true);
    const token = ++pendingInspectorTokenRef.current;
    // Safety: open the module even if a flight-end is ever missed.
    window.setTimeout(() => {
      if (pendingInspectorTokenRef.current === token && pendingInspectorRef.current) {
        pendingInspectorRef.current = false;
        pendingInspectorArmedRef.current = false;
        setInspectorPending(false);
        setInspectorOpen(true);
      }
    }, 9000); // after nominal 2.6s flight even on slow tabs; panel opens on landing
  }, []);
  const playingBeforeDetailRef = useRef<boolean | null>(null);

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

  const updateUrl = useCallback((planetId: BodyId | null, view?: string | null, id?: string | null) => {
    try {
      const url = new URL(window.location.href);
      if (planetId) {
        url.searchParams.set('planet', planetId);
      } else {
        url.searchParams.delete('planet');
      }
      if (view) {
        url.searchParams.set('view', view);
      } else {
        url.searchParams.delete('view');
      }
      if (id) {
        url.searchParams.set('id', id);
      } else {
        url.searchParams.delete('id');
      }
      url.searchParams.set('date', msToDateInput(clockRef.current.ms));
      window.history.replaceState(null, '', url.toString());
    } catch {
      /* URL update is best-effort */
    }
  }, []);

  const handleSelect = useCallback(
    (id: BodyId) => {
      // Selected state, exactly like Earth for every planet: fly
      // camera travels to the planet in the main scene, its orbiting
      // spacecraft are around the real planet, and the Main
      // Information Module sits beside it. Mercury/Venus no longer
      // swap to a separate stage/model on landing.
      const fromStage: BodyId | null = mercuryView ? 'mercury' : venusView ? 'venus' : marsView ? 'mars' : outerView ? (outerBody === 'moon' ? 'earth' : outerBody) : null;
      const fromId: BodyId | null = fromStage ?? command.focusId;
      cancelTravel();
      setCompareOpen(false);
      setSourcesOpen(false);
      setEarthExplorerOpen(false);
      setEarthDetail(false);
      setDetailStationId(null);
      setOrbitFocusId(null);
      setSpacecraftId(null);
      setSpacecraftGalleryOpen(false);
      setMercuryView(null);
      setVenusView(null);
      setMercuryFocusId(null);
      setVenusFocusId(null);
      // Direct planet-to-planet switch from inside ANY module/detail
      // (Mars/outer stages included): clear every stage so the dock
      // never requires backing out to the main module first.
      setMarsView(null);
      setMarsFocusId(null);
      setOuterView(null);
      setOuterFocusId(null);
      if (id === 'earth') setSatelliteLayers({ stations: true, telescopes: true, navigation: true, weather: true, communications: true, observation: true });
      if (id === 'mercury') setMercuryPlaying(true);
      if (id === 'venus') setVenusPlaying(true);
      if (id === 'mars') setMarsPlaying(true);
      if (id in OUTER_BODIES) setOuterPlaying(true);
      if (playingBeforeDetailRef.current !== null) {
        clockRef.current.playing = playingBeforeDetailRef.current;
        setPlaying(playingBeforeDetailRef.current);
        playingBeforeDetailRef.current = null;
      }
      setSelectedId(id);
      updateUrl(id, id === 'mercury' || id === 'venus' || id === 'mars' || id in OUTER_BODIES ? 'hub' : null);
      // Planet-to-planet (or out of a detail stage): module opens on
      // landing so the travel flight is fully visible. From the
      // overview it opens at once, like Earth always has.
      const travelling = fromStage !== null || (fromId !== null && fromId !== id);
      if (travelling) {
        setInspectorOpen(false);
        armInspectorDelay();
      } else {
        setInspectorOpen(true);
      }
      const flyToTarget = () => {
        pendingInspectorArmedRef.current = pendingInspectorRef.current;
        setCommand((prev) => ({ focusId: id, nonce: prev.nonce + 1 }));
      };
      if ((fromStage || spacecraftId) && fromId && fromId !== id) {
        // Camera is inside an origin stage/showcase: reposition beside
        // the planet we are leaving, then fly from there.
        setCommand((prev) => ({ focusId: fromId, nonce: prev.nonce + 1, instant: true }));
        travelTimerRef.current = window.setTimeout(() => {
          travelTimerRef.current = null;
          flyToTarget();
        }, 80);
      } else {
        flyToTarget();
      }
    },
    [updateUrl, mercuryView, venusView, marsView, outerView, outerBody, command.focusId, spacecraftId, cancelTravel, armInspectorDelay],
  );

  const handleDeselect = useCallback(() => {
    cancelTravel();
    // Deselect: info module + orbiting craft disappear; planet alone.
    setCompareOpen(false);
    setSourcesOpen(false);
    setEarthExplorerOpen(false);
    setEarthDetail(false);
    setDetailStationId(null);
    setOrbitFocusId(null);
    setSpacecraftId(null);
    setMercuryView(null);
    setMercuryFocusId(null);
    setVenusView(null);
    setVenusFocusId(null);
    setMarsView(null);
    setMarsFocusId(null);
    setOuterView(null);
    setOuterFocusId(null);
    setSpacecraftGalleryOpen(false);
    if (playingBeforeDetailRef.current !== null) {
      clockRef.current.playing = playingBeforeDetailRef.current;
      setPlaying(playingBeforeDetailRef.current);
      playingBeforeDetailRef.current = null;
    }
    setSelectedId(null);
    setInspectorOpen(false);
    // Stay showing only that planet alone, camera exactly where it
    // is — no flight, no fly-from-the-Sun view, and NOT the
    // solar-system view. Only the explicit Back button does that.
    // (From an origin detail stage, cut straight beside the planet.)
    if ((mercuryView || venusView || marsView || outerView || spacecraftId) && command.focusId) {
      setCommand((prev) => ({ focusId: prev.focusId, nonce: prev.nonce + 1, instant: true }));
    } else if (command.focusId) {
      // Re-centre the planet alone (it was framed in the band above /
      // beside the module) with a short silent ease — not a travel flight.
      setCommand((prev) => ({ focusId: prev.focusId, nonce: prev.nonce + 1, reframe: true }));
    }
    updateUrl(command.focusId);
  }, [updateUrl, command.focusId, cancelTravel, mercuryView, venusView, marsView, outerView, spacecraftId]);

  const handleReset = useCallback(() => {
    // Home means home: leave every stage/detail/showcase, close every
    // panel and modal, put the simulation date back to today at the
    // default speed, and cut straight to the overview framing. The
    // old reset flew the camera from inside a stage (e.g. the Venus
    // surface, metres from the origin) across the Sun, which filled
    // the frame with a huge dark disc while the Venus scene lingered.
    setCompareOpen(false);
    setSourcesOpen(false);
    setEarthExplorerOpen(false);
    setEarthDetail(false);
    setDetailStationId(null);
    setOrbitFocusId(null);
    setSpacecraftId(null);
    setMercuryView(null);
    setMercuryFocusId(null);
    setVenusView(null);
    setVenusFocusId(null);
    setMarsView(null);
    setMarsFocusId(null);
    setOuterView(null);
    setOuterFocusId(null);
    setSpacecraftGalleryOpen(false);
    cancelTravel();
    setFlight(null);
    explodeRef.current = 0;
    setExplode(0);
    mercuryExplodeRef.current = 0;
    setMercuryExplode(0);
    venusExplodeRef.current = 0;
    setVenusExplode(0);
    setVenusLayerId('clouds');
    marsExplodeRef.current = 0;
    setMarsExplode(0);
    setMarsLayerId('atmosphere');
    clockRef.current.ms = Date.now();
    clockRef.current.speedDaysPerSec = speedDaysPerSec(DEFAULT_SPEED);
    clockRef.current.playing = true;
    setSpeedId(DEFAULT_SPEED);
    setPlaying(true);
    playingBeforeDetailRef.current = null;
    setCommand((prev) => ({ focusId: null, nonce: prev.nonce + 1, instant: true }));
    setInspectorOpen(false);
    setSelectedId(null);
    updateUrl(null);
  }, [updateUrl, cancelTravel]);


  const detailViewParam = useCallback(
    (tab: EarthDetailTab, stationId: string | null) =>
      tab === 'stations'
        ? stationId === 'iss'
          ? 'iss'
          : 'stations'
        : tab === 'orbit'
          ? 'orbit'
          : 'interior',
    [],
  );

  const enterEarthDetail = useCallback(
    (stationId: string | null = null, tab?: EarthDetailTab) => {
      cancelTravel();
      const nextTab = tab ?? (stationId ? 'stations' : 'interior');
      const nextStation = nextTab === 'stations' ? (stationId ?? 'iss') : null;
      const nextOrbitFocus =
        nextTab === 'orbit' && stationId && ORBIT_CRAFT_BY_ID[stationId] ? stationId : null;
      setCompareOpen(false);
      setSourcesOpen(false);
      setEarthExplorerOpen(false);
      // Clear every other stage so panels/scenes never stack
      // (Venus orbit -> Earth black-canvas bug).
      setMercuryView(null);
      setMercuryFocusId(null);
      setVenusView(null);
      setVenusFocusId(null);
      setMarsView(null);
      setMarsFocusId(null);
      setOuterView(null);
      setOuterFocusId(null);
      setSpacecraftId(null);
      setSpacecraftGalleryOpen(false);
      setSelectedId('earth');
      if (command.focusId !== 'earth') {
        setCommand((prev) => ({ focusId: 'earth', nonce: prev.nonce + 1 }));
      }
      setInspectorOpen(false);
      // Freeze simulation time for interior/stations so the cutaway and
      // showcase stay put. Earth Orbit view is the exception: Earth and
      // its spacecraft keep moving, tied to the sim clock (capped rates),
      // so restore the user's playing state there.
      if (playingBeforeDetailRef.current === null) {
        playingBeforeDetailRef.current = clockRef.current.playing;
      }
      if (nextTab === 'orbit') {
        clockRef.current.playing = playingBeforeDetailRef.current;
        setPlaying(playingBeforeDetailRef.current);
        // Show every category orbiting Earth, like planets around the Sun.
        setSatelliteLayers({
          stations: true,
          telescopes: true,
          navigation: true,
          weather: true,
          communications: true,
          observation: true,
        });
      } else {
        clockRef.current.playing = false;
        setPlaying(false);
        if (!detailEnteredRef.current) {
          // Start uncluttered: stations + telescopes only, shells opt-in.
          setSatelliteLayers({
            stations: true,
            telescopes: true,
            navigation: false,
            weather: false,
            communications: false,
            observation: false,
          });
        }
      }
      detailEnteredRef.current = true;
      if (nextStation) setSelectedSatelliteId(nextStation);
      if (nextOrbitFocus) setSelectedSatelliteId(nextOrbitFocus);
      setDetailTab(nextTab);
      setDetailStationId(nextStation);
      setOrbitFocusId(nextOrbitFocus);
      setEarthDetail(true);
      setDetailNonce((prev) => prev + 1);
      updateUrl('earth', detailViewParam(nextTab, nextStation), nextOrbitFocus);
    },
    [command.focusId, detailViewParam, updateUrl],
  );

  const restorePlayingAfterDetail = useCallback(() => {
    if (playingBeforeDetailRef.current !== null) {
      clockRef.current.playing = playingBeforeDetailRef.current;
      setPlaying(playingBeforeDetailRef.current);
      playingBeforeDetailRef.current = null;
    }
  }, []);

  const exitEarthDetail = useCallback(() => {
    restorePlayingAfterDetail();
    setEarthDetail(false);
    setDetailStationId(null);
    setOrbitFocusId(null);
    setSelectedId('earth');
    setInspectorOpen(true);
    setCommand((prev) => ({ focusId: 'earth', nonce: prev.nonce + 1 }));
    updateUrl('earth');
  }, [restorePlayingAfterDetail, updateUrl]);

  const enterMercuryDetail = useCallback(
    (view: MercuryView, craftId: MercuryCraftId | null = null) => {
      cancelTravel();
      setCompareOpen(false);
      setSourcesOpen(false);
      setEarthExplorerOpen(false);
      setEarthDetail(false);
      setSpacecraftId(null);
      setVenusView(null);
      setVenusFocusId(null);
      setMarsView(null);
      setMarsFocusId(null);
      setOuterView(null);
      setOuterFocusId(null);
      setSpacecraftGalleryOpen(false);
      setSelectedId('mercury');
      if (command.focusId !== 'mercury') {
        setCommand((prev) => ({ focusId: 'mercury', nonce: prev.nonce + 1 }));
      }
      setInspectorOpen(false);
      if (playingBeforeDetailRef.current === null) {
        playingBeforeDetailRef.current = clockRef.current.playing;
      }
      clockRef.current.playing = false;
      setPlaying(false);
      setMercuryPlaying(true);
      setMercuryFocusId(craftId);
      setMercuryView(view);
      setMercuryNonce((prev) => prev + 1);
      updateUrl('mercury', view, craftId);
    },
    [command.focusId, updateUrl],
  );

  const exitMercuryDetail = useCallback(() => {
    restorePlayingAfterDetail();
    // Back to the Earth-style selected state in the main scene:
    // Mercury + orbiting craft + Main Information Module on landing.
    setMercuryView(null);
    setMercuryFocusId(null);
    setSelectedId('mercury');
    setInspectorOpen(false);
    armInspectorDelay();
    pendingInspectorArmedRef.current = true;
    setCommand((prev) => ({ focusId: 'mercury', nonce: prev.nonce + 1 }));
    updateUrl('mercury', 'hub');
  }, [restorePlayingAfterDetail, updateUrl, armInspectorDelay]);

  const selectMercuryCraft = useCallback(
    (craftId: MercuryCraftId | null) => {
      setMercuryFocusId(craftId);
      setMercuryNonce((prev) => prev + 1);
      updateUrl('mercury', 'orbit', craftId);
    },
    [updateUrl],
  );

  const animateMercuryExplode = useCallback((target: number) => {
    if (mercuryExplodeAnimRef.current !== null) cancelAnimationFrame(mercuryExplodeAnimRef.current);
    const from = mercuryExplodeRef.current;
    const start = performance.now();
    const duration = 3800 * Math.max(0.15, Math.abs(target - from));
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const value = from + (target - from) * eased;
      mercuryExplodeRef.current = value;
      setMercuryExplode(value);
      if (t < 1) mercuryExplodeAnimRef.current = requestAnimationFrame(step);
      else mercuryExplodeAnimRef.current = null;
    };
    mercuryExplodeAnimRef.current = requestAnimationFrame(step);
  }, []);

  const handleMercuryExplodeChange = useCallback((value: number) => {
    if (mercuryExplodeAnimRef.current !== null) {
      cancelAnimationFrame(mercuryExplodeAnimRef.current);
      mercuryExplodeAnimRef.current = null;
    }
    mercuryExplodeRef.current = value;
    setMercuryExplode(value);
  }, []);


  const enterVenusDetail = useCallback(
    (view: VenusView, craftId: VenusCraftId | null = null) => {
      cancelTravel();
      setCompareOpen(false);
      setSourcesOpen(false);
      setEarthExplorerOpen(false);
      setEarthDetail(false);
      setSpacecraftId(null);
      setMercuryView(null);
      setMercuryFocusId(null);
      setSpacecraftGalleryOpen(false);
      setSelectedId('venus');
      if (command.focusId !== 'venus') {
        setCommand((prev) => ({ focusId: 'venus', nonce: prev.nonce + 1 }));
      }
      setInspectorOpen(false);
      if (playingBeforeDetailRef.current === null) {
        playingBeforeDetailRef.current = clockRef.current.playing;
      }
      clockRef.current.playing = false;
      setPlaying(false);
      setVenusPlaying(true);
      setVenusFocusId(craftId);
      if (view === 'layers') {
        setVenusLayerId('clouds');
        venusExplodeRef.current = 0;
        setVenusExplode(0);
      }
      setVenusView(view);
      setVenusNonce((prev) => prev + 1);
      updateUrl('venus', view, craftId);
    },
    [command.focusId, updateUrl],
  );

  const exitVenusDetail = useCallback(() => {
    restorePlayingAfterDetail();
    setVenusView(null);
    setVenusFocusId(null);
    setMarsView(null);
    setMarsFocusId(null);
    setOuterView(null);
    setOuterFocusId(null);
    setSelectedId('venus');
    setInspectorOpen(false);
    armInspectorDelay();
    pendingInspectorArmedRef.current = true;
    setCommand((prev) => ({ focusId: 'venus', nonce: prev.nonce + 1 }));
    updateUrl('venus', 'hub');
  }, [restorePlayingAfterDetail, updateUrl, armInspectorDelay]);

  const selectVenusCraft = useCallback(
    (craftId: VenusCraftId | null) => {
      setVenusFocusId(craftId);
      setVenusNonce((prev) => prev + 1);
      updateUrl('venus', 'orbit', craftId);
    },
    [updateUrl],
  );

  const animateVenusExplode = useCallback((target: number) => {
    if (venusExplodeAnimRef.current !== null) cancelAnimationFrame(venusExplodeAnimRef.current);
    const from = venusExplodeRef.current;
    const start = performance.now();
    const duration = 3800 * Math.max(0.15, Math.abs(target - from));
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const value = from + (target - from) * eased;
      venusExplodeRef.current = value;
      setVenusExplode(value);
      if (t < 1) venusExplodeAnimRef.current = requestAnimationFrame(step);
      else venusExplodeAnimRef.current = null;
    };
    venusExplodeAnimRef.current = requestAnimationFrame(step);
  }, []);

  const handleVenusExplodeChange = useCallback((value: number) => {
    if (venusExplodeAnimRef.current !== null) {
      cancelAnimationFrame(venusExplodeAnimRef.current);
      venusExplodeAnimRef.current = null;
    }
    venusExplodeRef.current = value;
    setVenusExplode(value);
  }, []);

  const enterMarsDetail = useCallback(
    (view: MarsView, craftId: MarsCraftId | null = null) => {
      cancelTravel();
      setCompareOpen(false);
      setSourcesOpen(false);
      setEarthExplorerOpen(false);
      setEarthDetail(false);
      setSpacecraftId(null);
      setMercuryView(null);
      setMercuryFocusId(null);
      setVenusView(null);
      setVenusFocusId(null);
      setSpacecraftGalleryOpen(false);
      setSelectedId('mars');
      if (command.focusId !== 'mars') {
        setCommand((prev) => ({ focusId: 'mars', nonce: prev.nonce + 1 }));
      }
      setInspectorOpen(false);
      if (playingBeforeDetailRef.current === null) {
        playingBeforeDetailRef.current = clockRef.current.playing;
      }
      clockRef.current.playing = false;
      setPlaying(false);
      setMarsPlaying(true);
      setMarsFocusId(craftId);
      if (view === 'layers') {
        setMarsLayerId('atmosphere');
        marsExplodeRef.current = 0;
        setMarsExplode(0);
      }
      setMarsView(view);
      setMarsNonce((prev) => prev + 1);
      updateUrl('mars', view, craftId);
    },
    [command.focusId, updateUrl],
  );

  const exitMarsDetail = useCallback(() => {
    restorePlayingAfterDetail();
    setMarsView(null);
    setMarsFocusId(null);
    setOuterView(null);
    setOuterFocusId(null);
    setMarsView(null);
    setMarsFocusId(null);
    setOuterView(null);
    setOuterFocusId(null);
    setSelectedId('mars');
    setInspectorOpen(false);
    armInspectorDelay();
    pendingInspectorArmedRef.current = true;
    setCommand((prev) => ({ focusId: 'mars', nonce: prev.nonce + 1 }));
    updateUrl('mars', 'hub');
  }, [restorePlayingAfterDetail, updateUrl, armInspectorDelay]);

  const selectMarsCraft = useCallback(
    (craftId: MarsCraftId | null) => {
      setMarsFocusId(craftId);
      setMarsNonce((prev) => prev + 1);
      updateUrl('mars', 'orbit', craftId);
    },
    [updateUrl],
  );

  const animateMarsExplode = useCallback((target: number) => {
    if (marsExplodeAnimRef.current !== null) cancelAnimationFrame(marsExplodeAnimRef.current);
    const from = marsExplodeRef.current;
    const start = performance.now();
    const duration = 3800 * Math.max(0.15, Math.abs(target - from));
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const value = from + (target - from) * eased;
      marsExplodeRef.current = value;
      setMarsExplode(value);
      if (t < 1) marsExplodeAnimRef.current = requestAnimationFrame(step);
      else marsExplodeAnimRef.current = null;
    };
    marsExplodeAnimRef.current = requestAnimationFrame(step);
  }, []);

  const handleMarsExplodeChange = useCallback((value: number) => {
    if (marsExplodeAnimRef.current !== null) {
      cancelAnimationFrame(marsExplodeAnimRef.current);
      marsExplodeAnimRef.current = null;
    }
    marsExplodeRef.current = value;
    setMarsExplode(value);
  }, []);


  const enterOuterDetail = useCallback(
    (bodyIn: OuterBodyId | 'moon', viewIn: OuterView, craftIdIn: string | null = null) => {
      // v4.7: canonicalise moon-surface entry (search/descent/hub) the
      // same way as deep links, so no entry point can cross moons.
      let body = bodyIn; let view = viewIn; let craftId = craftIdIn;
      if (view === 'surface') {
        const route = canonicalMoonRoute(body, craftId);
        if (route) { body = route.body as OuterBodyId | 'moon'; craftId = route.id; }
        else view = 'info';
      }
      cancelTravel();
      setCompareOpen(false);
      setSourcesOpen(false);
      setEarthExplorerOpen(false);
      setEarthDetail(false);
      setSpacecraftId(null);
      setMercuryView(null); setMercuryFocusId(null);
      setVenusView(null); setVenusFocusId(null);
      setMarsView(null); setMarsFocusId(null);
      setSpacecraftGalleryOpen(false);
      const focus: BodyId = body === 'moon' ? 'earth' : body;
      setSelectedId(focus);
      if (command.focusId !== focus) {
        setCommand((prev) => ({ focusId: focus, nonce: prev.nonce + 1 }));
      }
      setInspectorOpen(false);
      if (playingBeforeDetailRef.current === null) {
        playingBeforeDetailRef.current = clockRef.current.playing;
      }
      clockRef.current.playing = false;
      setPlaying(false);
      setOuterPlaying(true);
      setOuterBody(body);
      setOuterFocusId(craftId);
      if (view === 'layers' && body !== 'moon') {
        setOuterLayerId(OUTER_BODIES[body].layers[0].id);
        outerExplodeRef.current = 0;
        setOuterExplode(0);
      }
      setOuterView(view);
      setOuterNonce((prev) => prev + 1);
      updateUrl(focus, body === 'moon' ? 'moon-surface' : view, craftId);
    },
    [command.focusId, updateUrl, cancelTravel],
  );

  const exitOuterDetail = useCallback(() => {
    restorePlayingAfterDetail();
    const focus: BodyId = outerBody === 'moon' || !outerBody ? 'earth' : outerBody;
    setOuterView(null);
    setOuterFocusId(null);
    setSelectedId(focus);
    setInspectorOpen(false);
    armInspectorDelay();
    pendingInspectorArmedRef.current = true;
    setCommand((prev) => ({ focusId: focus, nonce: prev.nonce + 1 }));
    updateUrl(focus, focus in OUTER_BODIES ? 'hub' : null);
  }, [outerBody, restorePlayingAfterDetail, updateUrl, armInspectorDelay]);

  const selectOuterCraft = useCallback(
    (craftId: string | null) => {
      setOuterFocusId(craftId);
      setOuterNonce((prev) => prev + 1);
      const focus: BodyId = outerBody === 'moon' || !outerBody ? 'earth' : outerBody;
      updateUrl(focus, 'orbit', craftId);
    },
    [outerBody, updateUrl],
  );

  const animateOuterExplode = useCallback((target: number) => {
    if (outerExplodeAnimRef.current !== null) cancelAnimationFrame(outerExplodeAnimRef.current);
    const from = outerExplodeRef.current;
    const start = performance.now();
    const duration = 3800 * Math.max(0.15, Math.abs(target - from));
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const value = from + (target - from) * eased;
      outerExplodeRef.current = value;
      setOuterExplode(value);
      if (t < 1) outerExplodeAnimRef.current = requestAnimationFrame(step);
      else outerExplodeAnimRef.current = null;
    };
    outerExplodeAnimRef.current = requestAnimationFrame(step);
  }, []);

  const handleOuterExplodeChange = useCallback((value: number) => {
    if (outerExplodeAnimRef.current !== null) {
      cancelAnimationFrame(outerExplodeAnimRef.current);
      outerExplodeAnimRef.current = null;
    }
    outerExplodeRef.current = value;
    setOuterExplode(value);
  }, []);

  const enterSpacecraft = useCallback(
    (id: string, returnTo: 'overview' | 'earth-hub' | 'earth-stations' | 'earth-orbit' | 'mercury' | 'venus' | 'mars' | 'outer' = 'overview') => {
      cancelTravel();
      if (id === 'venera') id = 'venera-13';
      if (!SPACECRAFT_IDS.includes(id)) return;
      spacecraftReturnRef.current = returnTo;
      setSpacecraftScope(
        returnTo === 'mercury' ? 'mercury'
        : returnTo === 'venus' ? 'venus'
        : returnTo === 'mars' ? 'mars'
        : returnTo === 'outer' ? (outerReturnRef.current.body === 'moon' ? 'moon' : outerReturnRef.current.body)
        : returnTo.startsWith('earth') ? 'earth'
        : null,
      );
      setCompareOpen(false);
      setSourcesOpen(false);
      setEarthExplorerOpen(false);
      setEarthDetail(false);
      setDetailStationId(null);
      setOrbitFocusId(null);
      setMercuryView(null);
      setMercuryFocusId(null);
      setVenusView(null);
      setVenusFocusId(null);
      setMarsView(null);
      setMarsFocusId(null);
      setOuterView(null);
      setOuterFocusId(null);
      setInspectorOpen(false);
      setSpacecraftGalleryOpen(false);
      // Freeze simulation time while studying, like Earth Detailed Mode.
      if (playingBeforeDetailRef.current === null) {
        playingBeforeDetailRef.current = clockRef.current.playing;
      }
      clockRef.current.playing = false;
      setPlaying(false);
      setSpacecraftId(id);
      setSpacecraftNonce((prev) => prev + 1);
      updateUrl(null, 'spacecraft', id);
    },
    [updateUrl],
  );

  const exitSpacecraft = useCallback(() => {
    setSpacecraftId(null);
    setSpacecraftScope(null);
    if (spacecraftReturnRef.current === 'earth-hub') {
      restorePlayingAfterDetail();
      setCommand((prev) => ({ focusId: 'earth', nonce: prev.nonce + 1 }));
      setInspectorOpen(true);
      updateUrl('earth');
      return;
    }
    if (spacecraftReturnRef.current === 'earth-stations') {
      enterEarthDetail('iss', 'stations');
      return;
    }
    if (spacecraftReturnRef.current === 'earth-orbit') {
      enterEarthDetail(null, 'orbit');
      return;
    }
    if (spacecraftReturnRef.current === 'mercury') {
      enterMercuryDetail(mercuryReturnRef.current.view, mercuryReturnRef.current.craftId);
      return;
    }
    if (spacecraftReturnRef.current === 'venus') {
      enterVenusDetail(venusReturnRef.current.view, venusReturnRef.current.craftId);
      return;
    }
    if (spacecraftReturnRef.current === 'mars') {
      enterMarsDetail(marsReturnRef.current.view, marsReturnRef.current.craftId);
      return;
    }
    if (spacecraftReturnRef.current === 'outer') {
      enterOuterDetail(outerReturnRef.current.body, outerReturnRef.current.view, outerReturnRef.current.craftId);
      return;
    }
    restorePlayingAfterDetail();
    setSelectedId(null);
    setInspectorOpen(false);
    setCommand((prev) => ({ focusId: null, nonce: prev.nonce + 1 }));
    updateUrl(null);
  }, [enterEarthDetail, enterMercuryDetail, enterVenusDetail, enterMarsDetail, enterOuterDetail, restorePlayingAfterDetail, updateUrl]);

  const focusDetailStation = useCallback(
    (stationId: string | null) => {
      const nextStation = stationId ?? 'iss';
      setSelectedSatelliteId(nextStation);
      setDetailTab('stations');
      setDetailStationId(nextStation);
      setDetailNonce((prev) => prev + 1);
      updateUrl('earth', detailViewParam('stations', nextStation));
    },
    [detailViewParam, updateUrl],
  );

  const focusOrbitCraft = useCallback(
    (craftId: string | null) => {
      setOrbitFocusId(craftId);
      if (craftId) setSelectedSatelliteId(craftId);
      setDetailNonce((prev) => prev + 1);
      updateUrl('earth', 'orbit', craftId);
    },
    [updateUrl],
  );

  // Exploded-layer animation: play separates, play again reassembles.
  const animateExplode = useCallback((target: number) => {
    if (explodeAnimRef.current !== null) cancelAnimationFrame(explodeAnimRef.current);
    const from = explodeRef.current;
    const start = performance.now();
    const duration = 3800 * Math.max(0.15, Math.abs(target - from));
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const value = from + (target - from) * eased;
      explodeRef.current = value;
      setExplode(value);
      if (t < 1) explodeAnimRef.current = requestAnimationFrame(step);
      else explodeAnimRef.current = null;
    };
    explodeAnimRef.current = requestAnimationFrame(step);
  }, []);
  const explodeRef = useRef(0);
  const handleExplodeChange = useCallback((value: number) => {
    if (explodeAnimRef.current !== null) {
      cancelAnimationFrame(explodeAnimRef.current);
      explodeAnimRef.current = null;
    }
    explodeRef.current = value;
    setExplode(value);
  }, []);

  const handleSelectLayer = useCallback(
    (id: EarthLayerId) => {
      setSelectedLayerId(id);
    },
    [],
  );

  // Open the deep-linked body once the scene is ready.
  const initialPlanetOpenedRef = useRef(false);
  useEffect(() => {
    if (!loaded || initialPlanetOpenedRef.current) return;
    initialPlanetOpenedRef.current = true;
    if (initialView.mercuryView) {
      enterMercuryDetail(initialView.mercuryView, initialView.mercuryCraftId);
    } else if (initialView.venusView) {
      enterVenusDetail(initialView.venusView, initialView.venusCraftId);
    } else if (initialView.marsView) {
      enterMarsDetail(initialView.marsView, initialView.marsCraftId);
    } else if (initialView.outerView && initialView.outerBody) {
      enterOuterDetail(initialView.outerBody, initialView.outerView, initialView.outerCraftId);
    } else if (initialView.spacecraftId) {
      enterSpacecraft(initialView.spacecraftId);
    } else if (initialView.spacecraftGallery) {
      setSpacecraftGalleryOpen(true);
    } else if (initialView.hubPlanet) {
      handleSelect(initialView.hubPlanet);
    } else if (initialView.planetId === 'earth' && initialView.earthDetail) {
      enterEarthDetail(initialView.orbitFocusId ?? initialView.detailStationId, initialView.detailTab);
    } else if (initialView.planetId) {
      handleSelect(initialView.planetId);
      if (initialView.planetId === 'earth' && initialView.earthView) {
        setEarthView(initialView.earthView);
        setEarthExplorerOpen(true);
        updateUrl('earth', initialView.earthView);
      }
    }
  }, [loaded, initialView, handleSelect, updateUrl, enterEarthDetail, enterSpacecraft, enterMercuryDetail, enterVenusDetail, enterMarsDetail, enterOuterDetail]);

  // Bottom-bar select/deselect (v2.5, standing rule for every planet):
  // tapping a planet selects it — Earth/Mercury/Venus immediately show
  // their orbiting spacecraft planet-centred, others select normally.
  // Tapping the selected planet again deselects: plain solar system,
  // planets only, no panels or craft. Hub stays reachable from the
  // orbit panel's back button.
  const handleDockSelect = useCallback(
    (id: BodyId) => {
      // Re-tapping the selected planet deselects it (module + craft
      // disappear, plain planets, pill highlight cleared). Tapping
      // any other planet selects it: centred planet + orbiting craft
      // + side Main Information Module — never the orbit module page.
      if (selectedId === id) {
        handleDeselect();
        return;
      }
      handleSelect(id);
    },
    [selectedId, handleDeselect, handleSelect],
  );

  const handleTogglePlay = useCallback(() => {
    setPlaying((prev) => {
      clockRef.current.playing = !prev;
      // A pause/play choice made inside Earth Orbit view is the user's
      // current preference; don't let exit-restore override it.
      if (playingBeforeDetailRef.current !== null) {
        playingBeforeDetailRef.current = !prev;
      }
      return !prev;
    });
  }, []);

  const handleSpeedChange = useCallback((id: SpeedId) => {
    setSpeedId(id);
    clockRef.current.speedDaysPerSec = speedDaysPerSec(id);
  }, []);

  const handleJumpToDate = useCallback((ms: number) => {
    clockRef.current.ms = ms;
  }, []);

  const handleToday = useCallback(() => {
    clockRef.current.ms = Date.now();
  }, []);

  const handleShare = useCallback(async () => {
    const url = new URL(window.location.href);
    if (command.focusId) {
      url.searchParams.set('planet', command.focusId);
    } else {
      url.searchParams.delete('planet');
    }
    if (mercuryView) {
      url.searchParams.set('planet', 'mercury');
      url.searchParams.set('view', mercuryView);
      if (mercuryFocusId) url.searchParams.set('id', mercuryFocusId);
      else url.searchParams.delete('id');
    } else if (venusView) {
      url.searchParams.set('planet', 'venus');
      url.searchParams.set('view', venusView);
      if (venusFocusId) url.searchParams.set('id', venusFocusId);
      else url.searchParams.delete('id');
    } else if (outerView && outerBody) {
      url.searchParams.set('planet', outerBody === 'moon' ? 'earth' : outerBody);
      url.searchParams.set('view', outerBody === 'moon' ? 'moon-surface' : outerView);
      if (outerFocusId) url.searchParams.set('id', outerFocusId);
      else url.searchParams.delete('id');
    } else if (marsView) {
      url.searchParams.set('planet', 'mars');
      url.searchParams.set('view', marsView);
      if (marsFocusId) url.searchParams.set('id', marsFocusId);
      else url.searchParams.delete('id');
    } else if (spacecraftId) {
      url.searchParams.delete('planet');
      url.searchParams.set('view', 'spacecraft');
      url.searchParams.set('id', spacecraftId);
    } else if (earthDetail && command.focusId === 'earth') {
      url.searchParams.set(
        'view',
        detailTab === 'stations'
          ? detailStationId === 'iss'
            ? 'iss'
            : 'stations'
          : detailTab,
      );
      if (detailTab === 'orbit' && orbitFocusId) url.searchParams.set('id', orbitFocusId);
      else url.searchParams.delete('id');
    } else if (earthExplorerOpen && command.focusId === 'earth') {
      url.searchParams.set('view', earthView);
    } else if (
      inspectorOpen &&
      (command.focusId === 'mercury' || command.focusId === 'venus' || command.focusId === 'mars' || (command.focusId !== null && command.focusId in OUTER_BODIES))
    ) {
      url.searchParams.set('view', 'hub');
      url.searchParams.delete('id');
    } else {
      url.searchParams.delete('view');
    }
    url.searchParams.set('date', msToDateInput(clockRef.current.ms));
    const link = url.toString();
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url: link });
        return;
      }
      throw new Error('Web Share unavailable');
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      try {
        await navigator.clipboard.writeText(link);
        setShareCopied(true);
        window.setTimeout(() => setShareCopied(false), 2200);
      } catch {
        /* Clipboard can be blocked; the address bar already holds the link. */
        updateUrl(command.focusId);
      }
    }
  }, [command.focusId, mercuryView, mercuryFocusId, venusView, venusFocusId, marsView, marsFocusId, outerView, outerBody, outerFocusId, spacecraftId, earthDetail, detailTab, detailStationId, orbitFocusId, earthExplorerOpen, earthView, inspectorOpen, updateUrl]);

  const handleScreenshot = useCallback(() => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    try {
      const link = document.createElement('a');
      link.download = `solar-system-${msToDateInput(clockRef.current.ms)}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch {
      /* Canvas readback can be blocked in rare cases. */
    }
  }, []);

  const handleCloseInspector = handleDeselect;

  const handleOpenEarthExplorer = useCallback(
    (view: EarthView) => {
      setEarthView(view);
      setEarthExplorerOpen(true);
      if (!earthDetail) updateUrl('earth', view);
    },
    [earthDetail, updateUrl],
  );

  const handleEarthViewChange = useCallback(
    (view: EarthView) => {
      setEarthView(view);
      if (!earthDetail) updateUrl('earth', view);
    },
    [earthDetail, updateUrl],
  );

  const handleSelectSatellite = useCallback(
    (id: string) => {
      setSelectedSatelliteId(id);
      if (ORBIT_CRAFT_BY_ID[id]) {
        // Clicking a craft (scene or search) opens the Earth-centred
        // orbit view following it; isolated showcase stays one tap away.
        if (earthDetail && detailTab === 'orbit') focusOrbitCraft(id);
        else enterEarthDetail(id, 'orbit');
        return;
      }
      if (command.focusId !== 'earth') handleSelect('earth');
      setEarthView('satellites');
      setEarthExplorerOpen(true);
      if (!earthDetail) updateUrl('earth', 'satellites');
    },
    [command.focusId, earthDetail, detailTab, enterEarthDetail, focusOrbitCraft, handleSelect, updateUrl],
  );

  const handleToggleSatelliteLayer = useCallback(
    (id: SatelliteCategoryId) => {
      setSatelliteLayers((prev) => {
        const turningOff = prev[id];
        if (turningOff && earthDetail && detailTab === 'stations' && detailStationId) {
          const category = detailStationId === 'hubble' ? 'telescopes' : 'stations';
          if (id === category) {
            // Defer so the flight starts after the layer state settles.
            window.setTimeout(() => focusDetailStation(null), 0);
          }
        }
        return { ...prev, [id]: !prev[id] };
      });
    },
    [detailStationId, detailTab, earthDetail, focusDetailStation],
  );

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

  const handleFlightEnd = useCallback(() => {
    setFlight(null);
    // Travel flight landed: now open the Main Information Module.
    if (pendingInspectorArmedRef.current && pendingInspectorRef.current) {
      pendingInspectorRef.current = false;
      pendingInspectorArmedRef.current = false;
      pendingInspectorTokenRef.current += 1;
      setInspectorPending(false);
      setInspectorOpen(true);
    }
  }, []);
  const handleWarpComplete = useCallback(() => setFlight(null), []);

  const handlePerformanceDecline = useCallback(() => {
    setDprScale((prev) => Math.max(0.65, Math.round((prev - 0.15) * 100) / 100));
  }, []);

  const handlePerformanceIncline = useCallback(() => {
    setDprScale((prev) => Math.min(1, Math.round((prev + 0.08) * 100) / 100));
  }, []);

  const dpr = useMemo(() => {
    const device = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    return Math.min(device, 2, Math.max(1.5, quality.maxDpr) * dprScale);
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
            showLabels={showLabels && !inspectorPending}
            clockRef={clockRef}
            dpr={dpr}
            onSelectBody={handleSelect}
            satelliteLayers={satelliteLayers}
            onSelectSatellite={handleSelectSatellite}
            earthSelected={selectedId === 'earth' && !inspectorPending}
            mercurySelected={selectedId === 'mercury' && !inspectorPending}
            venusSelected={selectedId === 'venus' && !inspectorPending}
            marsSelected={selectedId === 'mars' && !inspectorPending}
            detailMode={earthDetail}
            detailTab={detailTab}
            orbitFocusId={orbitFocusId}
            spacecraftId={spacecraftId}
            spacecraftNonce={spacecraftNonce}
            explode={explode}
            detailStationId={detailStationId}
            detailNonce={detailNonce}
            cutaway={cutaway}
            mercuryView={mercuryView}
            mercuryNonce={mercuryNonce}
            mercuryExplode={mercuryExplode}
            mercuryLayerId={mercuryLayerId}
            onSelectMercuryLayer={setMercuryLayerId}
            mercuryFocusId={mercuryFocusId}
            onSelectMercuryCraft={(id) => (mercuryView ? selectMercuryCraft(id) : enterMercuryDetail('orbit', id))}
            mercuryPlaying={mercuryPlaying}
            venusView={venusView}
            venusNonce={venusNonce}
            venusExplode={venusExplode}
            venusLayerId={venusLayerId}
            onSelectVenusLayer={setVenusLayerId}
            venusFocusId={venusFocusId}
            onSelectVenusCraft={(id) => (venusView ? selectVenusCraft(id) : enterVenusDetail('orbit', id))}
            venusPlaying={venusPlaying}
            marsView={marsView}
            marsNonce={marsNonce}
            marsExplode={marsExplode}
            marsLayerId={marsLayerId}
            onSelectMarsLayer={setMarsLayerId}
            marsFocusId={marsFocusId}
            onSelectMarsCraft={(id) => (marsView ? selectMarsCraft(id) : enterMarsDetail('orbit', id))}
            marsPlaying={marsPlaying}
            outerBody={outerBody}
            outerView={outerView}
            outerNonce={outerNonce}
            outerExplode={outerExplode}
            outerLayerId={outerLayerId}
            onSelectOuterLayer={setOuterLayerId}
            outerFocusId={outerFocusId}
            onSelectOuterCraft={(id) => {
              if (outerView) selectOuterCraft(id);
              else if (selectedId && selectedId in OUTER_BODIES) enterOuterDetail(selectedId as OuterBodyId, 'orbit', id);
            }}
            outerPlaying={outerPlaying}
            outerSelected={selectedId && selectedId in OUTER_BODIES && !inspectorPending ? (selectedId as OuterBodyId) : null}
            onOpenOuterCraft={(id) => {
              outerReturnRef.current = {
                body: outerBody ?? (selectedId && selectedId in OUTER_BODIES ? (selectedId as OuterBodyId) : 'saturn'),
                view: outerView ?? 'surface',
                craftId: outerFocusId,
              };
              enterSpacecraft(id, 'outer');
            }}
            onDescendMoon={(id) => { if (outerBody && outerBody !== 'moon') enterOuterDetail(outerBody, 'surface', id); }}
            onOpenLander={(id) => {
              venusReturnRef.current = { view: 'surface', craftId: null };
              enterSpacecraft(id, 'venus');
            }}
            onOpenMarsLander={(id) => {
              marsReturnRef.current = { view: 'surface', craftId: null };
              enterSpacecraft(id, 'mars');
            }}
            selectedLayerId={selectedLayerId}
            onSelectLayer={handleSelectLayer}
            panelOpen={(inspectorOpen || inspectorPending) && !earthDetail && !spacecraftId}
            onFlightStart={handleFlightStart}
            onFlightEnd={handleFlightEnd}
            onReady={handleSceneReady}
            onPerformanceDecline={handlePerformanceDecline}
            onPerformanceIncline={handlePerformanceIncline}
          />
        ) : null}
      </div>

      {/* Readability scrims (hidden on the Venus surface, where the
          dark bands would cut across the golden sky) */}
      {venusView !== 'surface' && marsView !== 'surface' && outerView !== 'surface' && !isVenusLanderId(spacecraftId) && !isMarsLanderId(spacecraftId) && !isTitanLanderId(spacecraftId) && !isMoonLanderId(spacecraftId) && (
        <>
          <div
            className="pointer-events-none fixed inset-x-0 top-0 z-10 h-36 bg-gradient-to-b from-[#02040c]/80 via-[#02040c]/30 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-[#02040c]/85 via-[#02040c]/35 to-transparent"
            aria-hidden="true"
          />
        </>
      )}

      <TopBar
        onOpenSources={() => setSourcesOpen(true)}
        onHome={handleReset}
        onSelectBody={handleSelect}
        onSelectSatellite={handleSelectSatellite}
        onOpenSpacecraft={() => { setGalleryScope(null); setSpacecraftGalleryOpen(true); }}
        onSelectSpacecraft={(id) => enterSpacecraft(id)}
        onOpenEarthOrbit={() => enterEarthDetail(null, 'orbit')}
        onOpenMercury={(view, craftId) => enterMercuryDetail(view, craftId ?? null)}
        onOpenVenus={(view, craftId) => enterVenusDetail(view, craftId ?? null)}
        onOpenMars={(view, craftId) => enterMarsDetail(view, craftId ?? null)}
        onOpenOuter={(body, view, craftId) => enterOuterDetail(body, view, craftId ?? null)}
      />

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
          {!earthDetail && !spacecraftId && !(mercuryView && !inspectorOpen) && !(venusView && !inspectorOpen) && !(marsView && !inspectorOpen) && !(outerView && !inspectorOpen) && (
          <ControlBar
            scaleMode={scaleMode}
            onScaleModeChange={setScaleMode}
            showOrbits={showOrbits}
            onToggleOrbits={() => setShowOrbits((prev) => !prev)}
            showMoons={showMoons}
            onToggleMoons={() => setShowMoons((prev) => !prev)}
            showLabels={showLabels}
            onToggleLabels={() => setShowLabels((prev) => !prev)}
            onOpenCompare={() => setCompareOpen(true)}
            onReset={handleReset}
            onShare={handleShare}
            shareCopied={shareCopied}
            onScreenshot={handleScreenshot}
            clockRef={clockRef}
            playing={playing}
            speedId={speedId}
            onTogglePlay={handleTogglePlay}
            onSpeedChange={handleSpeedChange}
            onJumpToDate={handleJumpToDate}
            onToday={handleToday}
          />
          )}

          {focusId === null && loaded && !spacecraftId && !mercuryView && !venusView && !marsView && !outerView ? (
            <HeroIntro scaleMode={scaleMode} onExploreEarth={() => handleSelect('earth')} />
          ) : null}

          {!earthDetail && !spacecraftId && !(mercuryView && !inspectorOpen) && !(venusView && !inspectorOpen) && !(marsView && !inspectorOpen) && !(outerView && !inspectorOpen) && <OrbitHints />}

          {/* Small persistent source credit (desktop) */}
          {!earthDetail && !spacecraftId && !(mercuryView && !inspectorOpen) && !(venusView && !inspectorOpen) && !(marsView && !inspectorOpen) && !(outerView && !inspectorOpen) && (
          <button
            type="button"
            onClick={() => setSourcesOpen(true)}
            title={t('topbar.sources')}
            className="fixed bottom-6 left-6 z-20 hidden items-center gap-2 rounded-full border border-white/[0.07] bg-[#050817]/45 px-3 py-1.5 text-[9.5px] font-medium leading-[1.7] tracking-[0.02em] text-slate-400 backdrop-blur-md transition-colors hover:border-cyan-300/25 hover:text-cyan-100 xl:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300/85 shadow-[0_0_8px_rgba(110,231,183,0.8)]" aria-hidden="true" />
            NASA · ESA · Solar System Scope
          </button>
          )}

          {focusId !== null && selectedId === null && !earthDetail && !spacecraftId && !mercuryView && !venusView && !marsView && !outerView && (
            <button
              type="button"
              onClick={handleReset}
              className="fixed bottom-[84px] left-3 z-40 inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-[#060a19]/95 px-4 py-2.5 text-[12px] font-semibold leading-[1.8] text-cyan-100 shadow-glass backdrop-blur transition-all hover:border-cyan-200/70 active:scale-[0.99] sm:bottom-24 sm:left-5"
            >
              {t('controls.reset')}
            </button>
          )}

          <InspectorPanel
            focusId={focusId}
            open={inspectorOpen && !earthDetail && !spacecraftId}
            onClose={handleCloseInspector}
            onNavigate={handleSelect}
            onOpenCompare={() => setCompareOpen(true)}
            onOpenEarthExplorer={handleOpenEarthExplorer}
            onOpenEarthDetail={(tab) => enterEarthDetail(null, tab)}
            onOpenSpacecraftGallery={() => { setGalleryScope('earth'); setSpacecraftGalleryOpen(true); }}
            onOpenMercuryDetail={(view) => enterMercuryDetail(view)}
            onOpenVenusDetail={(view) => enterVenusDetail(view)}
            onOpenMarsDetail={(view) => enterMarsDetail(view)}
            onOpenOuterDetail={(body, view) => enterOuterDetail(body, view)}
            distanceUnit={distanceUnit}
            tempUnit={tempUnit}
            onDistanceUnitChange={setDistanceUnit}
            onTempUnitChange={setTempUnit}
          />

          {/* Dock always visible — even inside a planet module/detail
              or spacecraft showcase — so William can switch directly
              to another planet without backing out first. */}
          <PlanetDock
            selectedId={selectedId}
            onSelect={handleDockSelect}
          />

          <EarthDetailPanel
            open={earthDetail}
            tab={detailTab}
            explode={explode}
            onExplodeChange={handleExplodeChange}
            onAnimateExplode={animateExplode}
            focusedStationId={detailStationId}
            orbitFocusId={orbitFocusId}
            onFocusOrbitCraft={focusOrbitCraft}
            onShowcaseStation={(id) => enterEarthDetail(id, 'stations')}
            layers={satelliteLayers}
            onToggleLayer={handleToggleSatelliteLayer}
            playing={playing}
            speedId={speedId}
            onTogglePlay={handleTogglePlay}
            onSpeedChange={handleSpeedChange}
            selectedLayerId={selectedLayerId}
            onSelectLayer={handleSelectLayer}
            cutaway={cutaway}
            showLabels={showLabels}
            onCutawayChange={setCutaway}
            onFocusStation={focusDetailStation}
            onOpenSpacecraft={(id) => enterSpacecraft(id, detailTab === 'orbit' ? 'earth-orbit' : 'earth-stations')}
            onExit={exitEarthDetail}
          />

          <MercuryPanel
            view={inspectorOpen ? null : mercuryView}
            explode={mercuryExplode}
            onExplodeChange={handleMercuryExplodeChange}
            onAnimateExplode={animateMercuryExplode}
            selectedLayerId={mercuryLayerId}
            onSelectLayer={setMercuryLayerId}
            focusCraftId={mercuryFocusId}
            onSelectCraft={selectMercuryCraft}
            playing={mercuryPlaying}
            onTogglePlay={() => setMercuryPlaying((prev) => !prev)}
            onExit={exitMercuryDetail}
            onOpenSpacecraft={(id) => {
              mercuryReturnRef.current = {
                view: mercuryView ?? 'orbit',
                craftId: mercuryView === 'orbit' ? mercuryFocusId : null,
              };
              enterSpacecraft(id, 'mercury');
            }}
          />

          <VenusPanel
            view={inspectorOpen ? null : venusView}
            explode={venusExplode}
            onExplodeChange={handleVenusExplodeChange}
            onAnimateExplode={animateVenusExplode}
            selectedLayerId={venusLayerId}
            onSelectLayer={setVenusLayerId}
            focusCraftId={venusFocusId}
            onSelectCraft={selectVenusCraft}
            playing={venusPlaying}
            onTogglePlay={() => setVenusPlaying((prev) => !prev)}
            onExit={exitVenusDetail}
            onOpenSpacecraft={(id) => {
              venusReturnRef.current = {
                view: venusView ?? 'orbit',
                craftId: venusView === 'orbit' ? venusFocusId : null,
              };
              enterSpacecraft(id, 'venus');
            }}
          />

          <MarsPanel
            view={inspectorOpen ? null : marsView}
            explode={marsExplode}
            onExplodeChange={handleMarsExplodeChange}
            onAnimateExplode={animateMarsExplode}
            selectedLayerId={marsLayerId}
            onSelectLayer={setMarsLayerId}
            focusCraftId={marsFocusId}
            onSelectCraft={selectMarsCraft}
            playing={marsPlaying}
            onTogglePlay={() => setMarsPlaying((prev) => !prev)}
            onExit={exitMarsDetail}
            onOpenSpacecraft={(id) => {
              marsReturnRef.current = {
                view: marsView ?? 'orbit',
                craftId: marsView === 'orbit' ? marsFocusId : null,
              };
              enterSpacecraft(id, 'mars');
            }}
          />
          {outerBody && (
            <OuterPanel
              bodyId={outerBody}
              view={inspectorOpen ? null : outerView}
              explode={outerExplode}
              onExplodeChange={handleOuterExplodeChange}
              onAnimateExplode={animateOuterExplode}
              selectedLayerId={outerLayerId}
              onSelectLayer={setOuterLayerId}
              focusCraftId={outerFocusId}
              onSelectCraft={selectOuterCraft}
              playing={outerPlaying}
              onTogglePlay={() => setOuterPlaying((prev) => !prev)}
              onExit={exitOuterDetail}
              onDescendMoon={(id) => { if (outerBody && outerBody !== 'moon') enterOuterDetail(outerBody, 'surface', id); }}
              onOpenSpacecraft={(id) => {
                outerReturnRef.current = {
                  body: outerBody,
                  view: outerView ?? 'orbit',
                  craftId: outerFocusId,
                };
                enterSpacecraft(id, 'outer');
              }}
            />
          )}
        </>
      )}

      <SpacecraftPanel
        spacecraftId={spacecraftId}
        scope={spacecraftScope}
        onSelect={(id) => enterSpacecraft(id, spacecraftReturnRef.current)}
        onOpenGallery={() => { setGalleryScope(spacecraftScope); setSpacecraftGalleryOpen(true); }}
        onExit={exitSpacecraft}
      />

      <SpacecraftGallery
        open={spacecraftGalleryOpen}
        scope={galleryScope}
        onClose={() => setSpacecraftGalleryOpen(false)}
        onSelect={(id) =>
          enterSpacecraft(
            id,
            spacecraftId
              ? spacecraftReturnRef.current
              : galleryScope === 'earth'
                ? 'earth-hub'
                : galleryScope === 'mercury'
                  ? 'mercury'
                  : galleryScope === 'venus'
                    ? 'venus'
                    : galleryScope === 'mars'
                      ? 'mars'
                      : galleryScope
                        ? 'outer'
                        : 'overview',
          )
        }
      />

      <WarpOverlay flight={flight} onComplete={handleWarpComplete} />

      <CompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        distanceUnit={distanceUnit}
        tempUnit={tempUnit}
        onDistanceUnitChange={setDistanceUnit}
        onTempUnitChange={setTempUnit}
      />

      <EarthExplorer
        open={earthExplorerOpen}
        view={earthView}
        onViewChange={handleEarthViewChange}
        onClose={() => {
          setEarthExplorerOpen(false);
          if (earthDetail) {
            updateUrl('earth', detailViewParam(detailTab, detailStationId), detailTab === 'orbit' ? orbitFocusId : null);
          } else {
            updateUrl(command.focusId);
          }
        }}
        layers={satelliteLayers}
        onToggleLayer={handleToggleSatelliteLayer}
        selectedSatelliteId={selectedSatelliteId}
        onSelectSatellite={setSelectedSatelliteId}
      />

      <SourcesModal open={sourcesOpen} onClose={() => setSourcesOpen(false)} />

      <LoadingOverlay done={loaded} />
    </div>
  );
}
