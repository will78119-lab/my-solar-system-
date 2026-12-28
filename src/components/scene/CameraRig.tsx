import { useCallback, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  BODIES,
  EDUCATIONAL_OVERVIEW_MAX_ORBIT,
  REALISTIC_OVERVIEW_MAX_ORBIT,
  getOrbitForMode,
  getRadiusForMode,
  type BodyId,
  type ScaleMode,
} from '../../data/solarSystem';
import { useSceneRegistry, type BodyRegistry } from './registry';
import type { EarthDetailTab } from '../../data/earthExplorer';
import type { MercuryView } from '../../data/mercury';
import type { VenusView } from '../../data/venus';
import { VENUS_LANDERS, isVenusLanderId } from '../../data/venusLanders';
import type { MarsView } from '../../data/mars';
import { MARS_LANDERS, isMarsLanderId } from '../../data/mars';
import { getGlowTexture } from './textures';
import { isTitanLanderId, isMoonLanderId } from '../../data/spacecraft';

const DEG = Math.PI / 180;
const OVERVIEW_FOV = 44;
const FOCUS_FOV = 40;
const WORLD_UP = new THREE.Vector3(0, 1, 0);

export interface CameraCommand {
  focusId: BodyId | null;
  nonce: number;
  /** Cut straight to the destination (home/reset), no flight. */
  instant?: boolean;
  /** Silent short reframe in place (deselect): no warp/travel caption. */
  reframe?: boolean;
}

interface CameraRigProps {
  command: CameraCommand;
  scaleMode: ScaleMode;
  onFlightStart: (duration: number, target: BodyId | null) => void;
  onFlightEnd: () => void;
  /** Earth Detailed Mode: camera centres Earth / a focused station. */
  detailMode: boolean;
  detailTab: EarthDetailTab;
  orbitFocusId: string | null;
  detailStationId: string | null;
  /** Increment to trigger a detail flight (enter, focus station, back). */
  detailNonce: number;
  /** Spacecraft Explorer isolated showcase at the origin. */
  spacecraftId: string | null;
  spacecraftNonce: number;
  /** Mercury Detailed Mode stage at the origin. */
  mercuryView: MercuryView | null;
  mercuryFocusId: string | null;
  mercuryNonce: number;
  /** Venus Detailed Mode stage at the origin. */
  venusView: VenusView | null;
  venusFocusId: string | null;
  venusNonce: number;
  marsView: MarsView | null;
  marsFocusId: string | null;
  marsNonce: number;
  outerBody: string | null;
  outerView: string | null;
  outerFocusId: string | null;
  outerNonce: number;
  /** Main Information Module open: frame the planet in the visible band. */
  panelOpen: boolean;
}

type FlightKind = 'body' | 'detail-earth' | 'detail-station' | 'detail-orbit' | 'spacecraft' | 'mercury' | 'mercury-surface' | 'mercury-craft' | 'venus' | 'venus-surface' | 'venus-craft' | 'mars' | 'mars-surface' | 'mars-craft' | 'outer' | 'outer-surface' | 'outer-craft';

interface Destination {
  position: THREE.Vector3;
  target: THREE.Vector3;
  fov: number;
}

interface FlightState {
  focusId: BodyId | null;
  kind: FlightKind;
  stationId: string | null;
  elapsed: number;
  duration: number;
  startPosition: THREE.Vector3;
  startTarget: THREE.Vector3;
  startFov: number;
  arcHeight: number;
  sideArc: number;
  sideDirection: THREE.Vector3;
  warpAmount: number;
}

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const FOCUS_DISTANCE_FACTOR: Record<BodyId, number> = {
  sun: 5.3,
  mercury: 6.2,
  venus: 6.5,
  earth: 8.2,
  mars: 6.8,
  jupiter: 7.0,
  saturn: 8.2,
  uranus: 8.2,
  neptune: 7.8,
};

function fallbackPosition(id: BodyId, scaleMode: ScaleMode): THREE.Vector3 {
  if (id === 'sun') return new THREE.Vector3(0, 0, 0);
  const body = BODIES[id];
  const orbit = getOrbitForMode(id, scaleMode);
  const e = body.eccentricity;
  const angle = body.visual.startMeanAnomaly;
  const radius = (orbit * (1 - e * e)) / (1 + e * Math.cos(angle));
  return new THREE.Vector3(Math.cos(angle) * radius, 0, -Math.sin(angle) * radius);
}

function computeDestination(
  focusId: BodyId | null,
  scaleMode: ScaleMode,
  registry: BodyRegistry,
  aspect: number,
  panelOpen = false,
): Destination {
  if (!focusId) {
    const maxRadius =
      scaleMode === 'educational'
        ? EDUCATIONAL_OVERVIEW_MAX_ORBIT
        : REALISTIC_OVERVIEW_MAX_ORBIT;
    // Fit the tilted orbital disc in view, including its nearest edge which
    // projects wider than the centre plane because it is closer to the camera.
    const elevationDeg = aspect < 0.8 ? 38 : aspect < 1.15 ? 33 : 29;
    const elevation = elevationDeg * DEG;
    const verticalTan = Math.tan((OVERVIEW_FOV * DEG) / 2);
    const horizontalTan = verticalTan * Math.max(0.42, aspect);
    const fitMargin = 0.95;
    const widthDistance =
      maxRadius / (fitMargin * horizontalTan) + maxRadius * Math.cos(elevation);
    const heightDistance =
      (maxRadius * Math.sin(elevation)) / (fitMargin * verticalTan) +
      maxRadius * Math.cos(elevation);
    const distance = Math.max(
      widthDistance,
      heightDistance,
      scaleMode === 'educational' ? 96 : 150,
    );
    return {
      position: new THREE.Vector3(0, Math.sin(elevation) * distance, Math.cos(elevation) * distance),
      target: new THREE.Vector3(0, 0, 0),
      fov: OVERVIEW_FOV,
    };
  }

  const live = registry.current[focusId];
  const position = live ? live.position.clone() : fallbackPosition(focusId, scaleMode);
  const radius = live ? live.radius : getRadiusForMode(focusId, scaleMode);
  const isSun = focusId === 'sun';

  let distance = Math.max(radius * FOCUS_DISTANCE_FACTOR[focusId] + 0.05, 0.34);
  // Portrait + bottom-sheet info module: fit the planet (Earth incl.
  // its GEO satellite ring) inside the visible band above the sheet
  // instead of centring it behind the module.
  const portrait = aspect < 0.8;
  if (panelOpen && portrait) {
    const tanV = Math.tan((FOCUS_FOV * DEG) / 2);
    const tanH = tanV * Math.max(0.35, aspect);
    // Mercury/Venus orbiters reach ~3.1 / ~3.9 planet radii (incl.
    // labels); fitting only the disc clipped them at the portrait edges.
    const fitHalfWidth = radius * (focusId === 'earth' ? 3.0 : focusId === 'venus' || focusId === 'mars' ? 3.9 : focusId === 'mercury' ? 3.1 : focusId === 'saturn' ? 2.4 : 1.45);
    const fitHalfHeight = radius * (focusId === 'earth' ? 2.05 : focusId === 'venus' || focusId === 'mars' ? 2.5 : focusId === 'mercury' ? 2.1 : 1.45);
    distance = Math.max(distance, fitHalfWidth / (tanH * 0.92), fitHalfHeight / (tanV * 0.34));
  }

  let offsetDirection: THREE.Vector3;
  if (isSun) {
    offsetDirection = new THREE.Vector3(0.5, 0.44, 0.88).normalize();
  } else {
    const outward = position.clone().setY(0);
    if (outward.lengthSq() < 1e-6) outward.set(1, 0, 0);
    outward.normalize();
    const tangent = new THREE.Vector3(-outward.z, 0, outward.x);
    // View mostly from the sunlit side so detail stays visible, with a hint of the terminator.
    offsetDirection = outward
      .clone()
      .multiplyScalar(-0.78)
      .addScaledVector(tangent, 0.54)
      .add(new THREE.Vector3(0, 0.34, 0))
      .normalize();
  }

  const centre = isSun ? new THREE.Vector3(0, 0, 0) : position.clone();
  // Shift the look-at target so the planet renders in the visible band:
  // above the bottom sheet on portrait, left of the side module on desktop.
  const centreNdcY = panelOpen && portrait ? 0.38 : 0;
  const centreNdcX = panelOpen && !portrait && aspect >= 1.2 ? -0.17 : 0;
  const tanV = Math.tan((FOCUS_FOV * DEG) / 2);
  const tanH = tanV * Math.max(0.35, aspect);
  const viewDir = offsetDirection.clone().multiplyScalar(-1).normalize();
  const right = new THREE.Vector3().crossVectors(viewDir, WORLD_UP);
  if (right.lengthSq() < 1e-8) right.set(1, 0, 0);
  right.normalize();
  const camUp = new THREE.Vector3().crossVectors(right, viewDir).normalize();
  const target = centre
    .clone()
    .addScaledVector(camUp, -centreNdcY * tanV * distance)
    .addScaledVector(right, -centreNdcX * tanH * distance);
  return {
    position: centre.clone().addScaledVector(offsetDirection, distance),
    target,
    fov: FOCUS_FOV,
  };
}

function sunlitOffset(position: THREE.Vector3): THREE.Vector3 {
  const outward = position.clone().setY(0);
  if (outward.lengthSq() < 1e-6) outward.set(1, 0, 0);
  outward.normalize();
  const tangent = new THREE.Vector3(-outward.z, 0, outward.x);
  return outward
    .clone()
    .multiplyScalar(-0.78)
    .addScaledVector(tangent, 0.54)
    .add(new THREE.Vector3(0, 0.34, 0))
    .normalize();
}

/**
 * Detailed Mode framing: Earth large in frame, or a station up close.
 *
 * The fit is computed from the actual horizontal/vertical field of view and
 * the *visible band* of the screen: on phones the reading panel is a bottom
 * sheet (top ~half of the screen is visible, below the top bar), on desktop
 * it is a right-hand panel. The previous fixed distance factors ignored the
 * narrow portrait horizontal FOV, so Earth and the ISS wings were cropped
 * on both sides.
 */
function computeDetailDestination(
  kind: FlightKind,
  stationId: string | null,
  registry: BodyRegistry,
  aspect: number,
): Destination {
  // Earth Orbit view: Earth centred with the whole GEO ring in frame.
  // The reading panel is a bottom sheet on portrait phones, so the fit
  // uses the same visible-band math as the other detail framings below.
  if (kind === 'detail-orbit' && !stationId) {
    const earth = registry.current.earth;
    const earthPos = earth ? earth.position.clone() : fallbackPosition('earth', 'educational');
    const earthRadius = earth ? earth.radius : getRadiusForMode('earth', 'educational');
    const fov = 40;
    const tanV = Math.tan((fov * DEG) / 2);
    const tanH = tanV * Math.max(0.35, aspect);
    const portrait = aspect < 0.8;
    const bandHeight = portrait ? 0.4 : 0.92;
    const bandWidth = portrait ? 0.94 : aspect >= 1.6 ? 0.72 : aspect >= 1.2 ? 0.66 : 0.58;
    const centreNdcY = portrait ? 0.42 : 0;
    const centreNdcX = portrait ? 0 : -(1 - bandWidth) / 2;
    // GEO ring scene radius is 2.62 Earth radii; fit it with margin.
    // Viewed from a raised sunlit angle the ring projects as an ellipse,
    // so its screen half-height is well under its half-width.
    const fitHalfWidth = earthRadius * 3.05;
    const fitHalfHeight = earthRadius * 1.95;
    const distance = Math.max(
      fitHalfWidth / (tanH * bandWidth),
      fitHalfHeight / (tanV * bandHeight),
      0.09,
    );
    const offset = sunlitOffset(earthPos)
      .add(new THREE.Vector3(0, 0.55, 0))
      .normalize();
    const viewDir = offset.clone().multiplyScalar(-1).normalize();
    const right = new THREE.Vector3().crossVectors(viewDir, WORLD_UP);
    if (right.lengthSq() < 1e-8) right.set(1, 0, 0);
    right.normalize();
    const camUp = new THREE.Vector3().crossVectors(right, viewDir).normalize();
    const target = earthPos
      .clone()
      .addScaledVector(camUp, -centreNdcY * tanV * distance)
      .addScaledVector(right, -centreNdcX * tanH * distance);
    return {
      position: earthPos.clone().addScaledVector(offset, distance),
      target,
      fov,
    };
  }
  // Mercury stage framings (origin-centred). stationId carries the
  // Mercury sub-view for kind 'mercury' so each view frames its subject.
  if (
    kind === 'mercury' || kind === 'mercury-surface' || kind === 'mercury-craft' ||
    kind === 'venus' || kind === 'venus-surface' || kind === 'venus-craft' ||
    kind === 'mars' || kind === 'mars-surface' || kind === 'mars-craft' ||
    kind === 'outer' || kind === 'outer-surface' || kind === 'outer-craft'
  ) {
    const isVenus = kind.startsWith('venus') || kind.startsWith('mars');
    const fovM = 42;
    const tanVM = Math.tan((fovM * DEG) / 2);
    const tanHM = tanVM * Math.max(0.35, aspect);
    const portraitM = aspect < 0.8;
    // Portrait visible band: top chrome (~128px of ~956) leaves NDC y up
    // to ~0.73 and the 50dvh bottom sheet starts at NDC y 0, so the band
    // centre is ~0.36 with half-height ~0.36. The old 0.42/0.40 pushed
    // Mercury's top behind the header in moons/layers/info views.
    const bandHM = portraitM ? 0.33 : 0.92;
    const centreYM = portraitM ? 0.36 : 0;
    const frameM = (
      centre: THREE.Vector3,
      offset: THREE.Vector3,
      halfW: number,
      halfH: number,
      bandW = portraitM ? 0.92 : aspect >= 1.6 ? 0.72 : aspect >= 1.2 ? 0.66 : 0.58,
      centreX = portraitM ? 0 : -(1 - bandW) / 2,
    ) => {
      const distance = Math.max(halfW / (tanHM * bandW), halfH / (tanVM * bandHM), 0.09);
      const viewDir = offset.clone().multiplyScalar(-1).normalize();
      const right = new THREE.Vector3().crossVectors(viewDir, WORLD_UP);
      if (right.lengthSq() < 1e-8) right.set(1, 0, 0);
      right.normalize();
      const camUp = new THREE.Vector3().crossVectors(right, viewDir).normalize();
      const target = centre.clone()
        .addScaledVector(camUp, -centreYM * tanVM * distance)
        .addScaledVector(right, -centreX * tanHM * distance);
      return { position: centre.clone().addScaledVector(offset, distance), target, fov: fovM };
    };
    if (kind === 'venus-surface') {
      // William's surface model is metre-scale (authored camera at
      // (0, 1.06, 0) looking to -Z, Maat Mons kilometres away).
      // Projection-checked at portrait aspect 0.46: Venera ring at
      // NDC (-0.48, +0.08) and its label at +0.25 — both in the
      // visible band above the 50dvh bottom panel — horizon at +0.51
      // and Maat Mons summit at +0.67, below the top chrome.
      // v2.2: wider framing so both rows of spaced landers (x -23..23,
      // z -11..-26) and their labels sit in the visible band.
      return portraitM
        ? {
            // v2.3: pulled back/up so more of the ten spaced landers
            // and their labels clear the panel and frame edges.
            position: new THREE.Vector3(0, 11, 20),
            target: new THREE.Vector3(0, -2.5, -18),
            fov: 58,
          }
        : {
            position: new THREE.Vector3(3.5, 8, 18),
            target: new THREE.Vector3(0, -1, -18),
            fov: 50,
          };
    }
    if (kind === 'mars-surface' || kind === 'outer-surface') {
      return portraitM
        ? { position: new THREE.Vector3(0, 11, 20), target: new THREE.Vector3(0, -2.5, -18), fov: 58 }
        : { position: new THREE.Vector3(3.5, 8, 18), target: new THREE.Vector3(0, -1, -18), fov: 50 };
    }
    if (kind === 'mercury-surface') {
      return portraitM
        ? {
            position: new THREE.Vector3(1.7, 2.0, 7.6),
            target: new THREE.Vector3(-0.25, -0.55, -3.0),
            fov: 48,
          }
        : {
            position: new THREE.Vector3(2.7, 2.1, 8.6),
            target: new THREE.Vector3(-0.35, -0.35, -3.2),
            fov: 46,
          };
    }
    if ((kind === 'mercury-craft' || kind === 'venus-craft' || kind === 'mars-craft' || kind === 'outer-craft') && stationId) {
      const craft = registry.current.stations[stationId];
      const craftPos = craft ? craft.position.clone() : new THREE.Vector3(1.4, 0.4, 0);
      // Frame the midpoint between craft and Mercury so the craft reads
      // big-ish with the whole planet as context — the old craft-centred
      // close-up cropped Mercury huge and hid the marker against it.
      // Orbit motion freezes while focused, so this framing holds.
      const centre = craftPos.clone().multiplyScalar(0.4);
      const offset = craftPos.clone().setY(craftPos.y * 0.4 + 0.55);
      if (offset.lengthSq() < 1e-6) offset.set(1, 0.4, 0.6);
      offset.normalize();
      return frameM(centre, offset, isVenus ? 2.7 : 2.0, isVenus ? 2.1 : 1.6);
    }
    const offset = new THREE.Vector3(0.34, 0.42, 1).normalize();
    const subView = stationId ?? 'info';
    if (subView === 'orbit' && kind === 'outer') {
      return frameM(new THREE.Vector3(0, 0, 0), offset, 4.6, 3.1);
    }
    if (subView === 'orbit') {
      // Whole orbit system: Mercury apoapsis ~2.53, Venus ~3.25, plus
      // label margin so rings and pills stay inside the frame.
      return isVenus
        ? frameM(new THREE.Vector3(0, 0, 0), offset, 3.6, 2.5)
        : frameM(new THREE.Vector3(0, 0, 0), offset, 2.6, 1.9);
    }
    if (subView === 'layers') {
      // Cutaway + exploded extent; portrait subject shifted right of the
      // DOM layer-label column on the left.
      return frameM(
        new THREE.Vector3(-0.15, 0, 0),
        offset,
        1.95,
        1.4,
        portraitM ? 0.62 : undefined,
        portraitM ? 0.17 : undefined,
      );
    }
    if (subView === 'info' && kind.startsWith('mercury')) {
      // Globe + sodium tail: centre shifted toward the tail so its tip
      // fits instead of cropping at the right edge.
      return frameM(new THREE.Vector3(0.85, 0.18, 0), offset, 2.5, 1.5);
    }
    if (subView === 'moons' && kind.startsWith('mars')) {
      return frameM(new THREE.Vector3(0, 0, 0), offset, 3.1, 1.7);
    }
    // moons / spacecraft history: globe alone, fully inside the band.
    return frameM(new THREE.Vector3(0, 0, 0), offset, 1.52, 1.52);
  }
  const earth = registry.current.earth;
  const earthPos = earth ? earth.position.clone() : fallbackPosition('earth', 'educational');
  const earthRadius = earth ? earth.radius : getRadiusForMode('earth', 'educational');
  const fov = 40;
  const tanV = Math.tan((fov * DEG) / 2);
  const tanH = tanV * Math.max(0.35, aspect);
  const portrait = aspect < 0.8;
  // Visible band (fractions of the viewport diameter) not covered by
  // chrome/panel, and where its centre sits in NDC (+y up, +x right).
  // Portrait: top bar (~7% of height) + bottom sheet (50dvh) leave a
  // ~43%-of-height visible band centred near NDC y +0.43. Wider screens
  // have the reading panel on the right instead.
  const bandHeight = portrait ? 0.4 : 0.92;
  const bandWidth = portrait ? 0.9 : aspect >= 1.6 ? 0.72 : aspect >= 1.2 ? 0.66 : 0.58;
  const centreNdcY = portrait ? 0.42 : 0;
  const centreNdcX = portrait ? 0 : -(1 - bandWidth) / 2;

  // Anisotropic fit: stations and the exploded Earth are much wider than
  // tall, so fitting them as circles (the old single fitRadius) wasted
  // most of the portrait frame and left the subject tiny.
  const frame = (
    centre: THREE.Vector3,
    offset: THREE.Vector3,
    fitHalfWidth: number,
    fitHalfHeight: number,
  ) => {
    const distance = Math.max(
      fitHalfWidth / (tanH * bandWidth),
      fitHalfHeight / (tanV * bandHeight),
      0.09,
    );
    const viewDir = offset.clone().multiplyScalar(-1).normalize();
    const right = new THREE.Vector3().crossVectors(viewDir, WORLD_UP);
    if (right.lengthSq() < 1e-8) right.set(1, 0, 0);
    right.normalize();
    const camUp = new THREE.Vector3().crossVectors(right, viewDir).normalize();
    // Shift the look-at target opposite the band centre so the subject
    // renders in the middle of the visible band, not behind the panel.
    const target = centre
      .clone()
      .addScaledVector(camUp, -centreNdcY * tanV * distance)
      .addScaledVector(right, -centreNdcX * tanH * distance);
    return {
      position: centre.clone().addScaledVector(offset, distance),
      target,
      fov,
    };
  };

  if (kind === 'spacecraft' && stationId && isVenusLanderId(stationId)) {
    // Single-lander study on the Venus terrain: frame that one craft
    // (plus its label) fully inside the portrait visible band above
    // the history panel, with terrain/sky/fog all around it.
    const lander = VENUS_LANDERS.find((l) => l.id === stationId)!;
    const capsule = stationId === 'venera-7' || stationId === 'venera-8';
    const height = (capsule ? 1.03 * 1.9 : 2.01 * 1.55) + 0.75; // incl. label
    const centre = new THREE.Vector3(
      lander.position[0],
      lander.position[1] + height / 2,
      lander.position[2],
    );
    const offset = new THREE.Vector3(0.34, 0.3, 1).normalize();
    return frame(centre, offset, 2.6, height / 2 + 0.85);
  }
  if (kind === 'spacecraft' && stationId && isMarsLanderId(stationId)) {
    const lander = MARS_LANDERS.find((l) => l.id === stationId)!;
    const small = stationId === 'ingenuity' || stationId === 'sojourner';
    const height = (small ? 1.35 : 2.3) * 0.72 + 0.85;
    const centre = new THREE.Vector3(lander.position[0], lander.position[1] + height / 2, lander.position[2]);
    const offset = new THREE.Vector3(0.34, 0.3, 1).normalize();
    return frame(centre, offset, 2.6, height / 2 + 0.85);
  }
  if (kind === 'spacecraft' && stationId && (isTitanLanderId(stationId) || isMoonLanderId(stationId))) {
    // Single Titan/Moon lander on its surface (v4.0), same framing as Mars.
    return frame(new THREE.Vector3(0, 0.6, -16), new THREE.Vector3(0.3, 0.32, 1).normalize(), 3.4, 2.6);
  }
  if (kind === 'spacecraft' && stationId) {
    const craft = registry.current.stations[stationId];
    const craftRadius = craft ? craft.radius : 0.48;
    const craftHeight = craft?.heightRadius ?? craftRadius * 0.65;
    // Fixed three-quarter showcase direction; the stage carrier yaw
    // (0.35) plus per-craft model yaw keep the craft near-horizontal.
    const offset = new THREE.Vector3(0.32, 0.26, 1).normalize();
    return frame(new THREE.Vector3(0, 0, 0), offset, craftRadius, craftHeight);
  }

  if (kind === 'detail-station' && stationId) {
    const station = registry.current.stations[stationId];
    const stationPos = station
      ? station.position.clone()
      : earthPos.clone().add(new THREE.Vector3(earthRadius * 1.34, 0, 0));
    const stationRadius = station ? station.radius : earthRadius * 0.45;
    const stationHeight = station?.heightRadius ?? stationRadius * 0.7;
    const radial = stationPos.clone().sub(earthPos);
    if (radial.lengthSq() < 1e-8) radial.set(1, 0, 0);
    radial.normalize();
    const tangent = new THREE.Vector3().crossVectors(WORLD_UP, radial).normalize();
    // Camera outside the station, Earth as the backdrop, slightly above and
    // to the side so the truss/wings read in three-quarter view.
    const offset = radial
      .clone()
      .multiplyScalar(0.82)
      .addScaledVector(WORLD_UP, 0.3)
      .addScaledVector(tangent, 0.38)
      .normalize();
    // Registry half-width already includes turntable swing margin, so
    // wing tips stay inside the portrait frame at every oscillation phase.
    return frame(stationPos, offset, stationRadius, stationHeight);
  }

  const offset = sunlitOffset(earthPos);
  // Fit the fully exploded extent (recentred in EarthCutaway: ~1.62 radii
  // half-width, ~1.17 radii half-height) with a little margin, so Earth
  // fills the portrait band at 0% and nothing clips at 100%. Layer labels
  // are a fixed DOM side-column overlay now, needing no scene margin.
  return frame(earthPos, offset, earthRadius * 1.7, earthRadius * 1.2);
}

export function CameraRig({ command, scaleMode, onFlightStart, onFlightEnd, detailMode, detailTab, orbitFocusId, detailStationId, detailNonce, spacecraftId, spacecraftNonce, mercuryView, mercuryFocusId, mercuryNonce, venusView, venusFocusId, venusNonce, marsView, marsFocusId, marsNonce, outerBody, outerView, outerFocusId, outerNonce, panelOpen }: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const registry = useSceneRegistry();
  const { camera, size } = useThree();
  const perspectiveCamera = camera as THREE.PerspectiveCamera;

  const flightRef = useRef<FlightState | null>(null);
  const scaleRef = useRef<ScaleMode>(scaleMode);
  scaleRef.current = scaleMode;
  const aspectRef = useRef(size.width / Math.max(1, size.height));
  aspectRef.current = size.width / Math.max(1, size.height);
  const panelOpenRef = useRef(panelOpen);
  panelOpenRef.current = panelOpen;

  const lastNonceRef = useRef(command.nonce);
  const lastScaleRef = useRef(scaleMode);
  const mountedRef = useRef(false);
  const focusRef = useRef<BodyId | null>(command.focusId);
  focusRef.current = command.focusId;
  const detailRef = useRef({ detailMode, detailTab, orbitFocusId, detailStationId });
  detailRef.current = { detailMode, detailTab, orbitFocusId, detailStationId };
  const spacecraftRef = useRef<string | null>(spacecraftId);
  spacecraftRef.current = spacecraftId;
  const mercuryRef = useRef<MercuryView | null>(mercuryView);
  mercuryRef.current = mercuryView;
  const mercuryFocusIdRef = useRef<string | null>(mercuryFocusId);
  mercuryFocusIdRef.current = mercuryFocusId;
  const lastMercuryNonceRef = useRef(mercuryNonce);
  const venusRef = useRef<VenusView | null>(venusView);
  venusRef.current = venusView;
  const venusFocusIdRef = useRef<string | null>(venusFocusId);
  venusFocusIdRef.current = venusFocusId;
  const lastVenusNonceRef = useRef(venusNonce);
  const marsRef = useRef<MarsView | null>(marsView);
  marsRef.current = marsView;
  const marsFocusIdRef = useRef<string | null>(marsFocusId);
  marsFocusIdRef.current = marsFocusId;
  const lastMarsNonceRef = useRef(marsNonce);
  const lastOuterNonceRef = useRef(outerNonce);
  const outerRef = useRef<string | null>(outerView);
  outerRef.current = outerView;
  const prevOuterViewRef = useRef<string | null>(null);
  const lastSpacecraftNonceRef = useRef(spacecraftNonce);
  const lastDetailNonceRef = useRef(detailNonce);
  // Previous Mercury/Venus sub-view (null = stage not mounted). Tracked by
  // effects declared after the flight effects below, so a flight effect
  // still reads the view it is transitioning *from*.
  const prevMercuryViewRef = useRef<MercuryView | null>(null);
  const prevVenusViewRef = useRef<VenusView | null>(null);
  const prevMarsViewRef = useRef<MarsView | null>(null);
  // The Venus surface descent plays only on the first entry; returning
  // (e.g. from a spacecraft page) lands settled instead of replaying it.
  const venusSurfaceVisitedRef = useRef(false);
  const marsSurfaceVisitedRef = useRef(false);
  const detailFollowRef = useRef<{ key: string; lastPosition: THREE.Vector3 } | null>(null);
  // After a flight ends, the camera keeps travelling with the focused planet.
  const followRef = useRef<{ id: BodyId; lastPosition: THREE.Vector3 } | null>(null);
  // Visible journey: glowing path line + marker shown during body flights.
  const pathRef = useRef<THREE.Line | null>(null);
  const pathPointsRef = useRef<THREE.Points | null>(null);
  const pathMarkerRef = useRef<THREE.Mesh>(null);
  const pathPositions = useMemo(() => new Float32Array(65 * 3), []);
  const pathLine = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(pathPositions, 3));
    const line = new THREE.Line(
      geometry,
      new THREE.LineBasicMaterial({ color: '#67e8f9', transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
    );
    line.frustumCulled = false;
    line.visible = false;
    line.renderOrder = 5;
    // Dotted overlay: round glow texture + alphaTest — untextured points
    // render as white squares (huge near camera, William's video).
    const points = new THREE.Points(
      geometry,
      new THREE.PointsMaterial({ color: '#a5f3fc', map: getGlowTexture(), alphaTest: 0.05, size: 0.14, sizeAttenuation: true, transparent: true, opacity: 0.95, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false }),
    );
    points.frustumCulled = false;
    points.visible = false;
    points.renderOrder = 6;
    pathPointsRef.current = points;
    return line;
  }, [pathPositions]);
  pathRef.current = pathLine;

  const onFlightStartRef = useRef(onFlightStart);
  onFlightStartRef.current = onFlightStart;
  const onFlightEndRef = useRef(onFlightEnd);
  onFlightEndRef.current = onFlightEnd;

  const startFlight = useCallback(
    (
      focusId: BodyId | null,
      fixedDuration?: number,
      kind: FlightKind = 'body',
      stationId: string | null = null,
      /**
       * 'settle': the stage has just swapped in at the origin while the
       * camera is still elsewhere in the solar system, so start the
       * flight already framed on the destination (slightly pulled back)
       * instead of flying across the system past a near-invisible planet
       * with full-size Html labels stacked over it.
       * 'instant': cut straight to the destination, no flight at all.
       */
      entry: 'fly' | 'settle' | 'instant' = 'fly',
    ) => {
      const controls = controlsRef.current;
      if (!controls) return;

      // Flush any residual orbit damping so it cannot fight the scripted flight.
      controls.enableDamping = false;
      controls.update();
      controls.enableDamping = true;
      controls.enabled = false;
      followRef.current = null;

      const destination =
        kind === 'body'
          ? computeDestination(focusId, scaleRef.current, registry, aspectRef.current, panelOpenRef.current)
          : computeDetailDestination(kind, stationId, registry, aspectRef.current);
      let startPosition = camera.position.clone();
      let startTarget = controls.target.clone();
      let startFov = perspectiveCamera.fov;

      const travel = startPosition.distanceTo(destination.position);
      const targetTravel = startTarget.distanceTo(destination.target);
      const longest = Math.max(travel, targetTravel);

      if (entry === 'instant') {
        flightRef.current = null;
        detailFollowRef.current = null;
        camera.position.copy(destination.position);
        perspectiveCamera.fov = destination.fov;
        perspectiveCamera.updateProjectionMatrix();
        controls.target.copy(destination.target);
        camera.lookAt(destination.target);
        controls.enabled = true;
        controls.update();
        onFlightEndRef.current();
        return;
      }

      // Stage entries (and any stage switch where the user had zoomed far
      // out) rebase the flight start onto the destination framing: the
      // planet is correctly placed and craft/layer labels already point
      // at it on the first frame, then it eases the last stretch in.
      const isStageKind =
        kind === 'mercury' || kind === 'mercury-craft' ||
        kind === 'venus' || kind === 'venus-craft' ||
        kind === 'mars' || kind === 'mars-craft' ||
        (kind === 'spacecraft' && (isVenusLanderId(stationId) || isMarsLanderId(stationId)));
      const settle = entry === 'settle' || (isStageKind && longest > 14);
      if (settle && (kind === 'venus-surface' || kind === 'mars-surface')) {
        // Deep-link / first entry from outside the stage: begin the
        // descent high in the acid clouds instead of across the
        // whole solar system.
        startPosition = new THREE.Vector3(7, 24, 32);
        startTarget = new THREE.Vector3(0, 0, -20);
        startFov = destination.fov;
        camera.position.copy(startPosition);
        perspectiveCamera.fov = startFov;
        perspectiveCamera.updateProjectionMatrix();
        controls.target.copy(startTarget);
        camera.lookAt(startTarget);
      } else if (settle) {
        startTarget = destination.target.clone();
        startPosition = destination.target
          .clone()
          .addScaledVector(
            destination.position.clone().sub(destination.target),
            1.45,
          );
        startFov = destination.fov;
        // Move now, not on the first flight tick, so no frame renders
        // the swapped-in stage from the old camera position.
        camera.position.copy(startPosition);
        perspectiveCamera.fov = startFov;
        perspectiveCamera.updateProjectionMatrix();
        controls.target.copy(startTarget);
        camera.lookAt(startTarget);
      }
      // Detail transitions are quick cuts (~1s), never a long warp flight:
      // in Stations mode Earth is hidden and must not sweep through frame.
      const duration = settle && kind !== 'venus-surface' && kind !== 'mars-surface'
        ? 0.55
        : kind === 'venus-surface' || kind === 'mars-surface'
          ? 3.0 // slow descent to the surface
          : kind === 'mercury-surface'
          ? 1.15 // quick descent; a long one filled the frame with plain terrain
          : kind !== 'body'
          ? // Station switches barely move the camera: cut quickly instead
            // of replaying a near-static 0.9s flight.
            THREE.MathUtils.clamp(longest * 0.35, 0.25, 0.9)
          : fixedDuration ?? THREE.MathUtils.clamp(1.7 + longest * 0.02, 1.9, 2.6);

      const viewDirection = destination.position.clone().sub(startPosition);
      viewDirection.y = 0;
      const sideDirection = new THREE.Vector3(-viewDirection.z, 0, viewDirection.x);
      if (sideDirection.lengthSq() > 1e-6) sideDirection.normalize();
      else sideDirection.set(1, 0, 0);

      detailFollowRef.current = null;
      flightRef.current = {
        focusId,
        kind,
        stationId,
        elapsed: 0,
        duration,
        startPosition,
        startTarget,
        startFov,
        arcHeight:
          kind === 'venus-surface' || kind === 'mars-surface'
            ? 9
            : kind === 'mercury-surface'
            ? 2.2
            : kind !== 'body'
              ? 0
              : THREE.MathUtils.clamp(travel * 0.5, 0.8, 26),
        sideArc: kind !== 'body' ? 0 : THREE.MathUtils.clamp(travel * 0.16, 0.2, 9),
        sideDirection,
        warpAmount: 0, // v4.0: no warp FOV streaks
      };

      // No warp overlay for detail transitions: its blue flash + dark
      // vignette read as a brief Earth disc on entry and every station
      // switch, even though Earth itself is hidden from the first frame.
      if (kind === 'body' && entry !== 'settle') onFlightStartRef.current(duration, focusId);
      else onFlightEndRef.current();
    },
    [aspectRef, camera, perspectiveCamera, registry],
  );

  // Initial framing, without a warp effect.
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const destination = computeDestination(null, scaleRef.current, registry, aspectRef.current);
    camera.position.copy(destination.position);
    perspectiveCamera.fov = destination.fov;
    perspectiveCamera.updateProjectionMatrix();
    controls.target.copy(destination.target);
    camera.lookAt(destination.target);
    controls.update();
    mountedRef.current = true;
    // Only run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mountedRef.current) return;
    const nonceChanged = command.nonce !== lastNonceRef.current;
    const scaleChanged = scaleMode !== lastScaleRef.current;
    if (!nonceChanged && !scaleChanged) return;
    lastNonceRef.current = command.nonce;
    lastScaleRef.current = scaleMode;
    // Entering detail also bumps the body command to Earth; the detail
    // flight (next effect) owns the camera, so never start a body flight
    // that would sweep past a huge Earth disc first.
    if (detailRef.current.detailMode || spacecraftRef.current || mercuryRef.current || venusRef.current || marsRef.current || outerRef.current) return; // outer stage owns camera (deep-link black fix)
    if (detailRef.current.detailMode && scaleChanged && !nonceChanged) {
      const stationId =
        detailRef.current.detailTab === 'orbit'
          ? detailRef.current.orbitFocusId
          : detailRef.current.detailStationId;
      startFlight(
        'earth',
        0.9,
        stationId
          ? 'detail-station'
          : detailRef.current.detailTab === 'orbit'
            ? 'detail-orbit'
            : 'detail-earth',
        stationId,
      );
      return;
    }
    startFlight(
      command.focusId,
      scaleChanged && !nonceChanged ? 1.5 : undefined,
      'body',
      null,
      command.instant ? 'instant' : command.reframe ? 'settle' : 'fly',
    );
  }, [command.focusId, command.nonce, command.instant, command.reframe, scaleMode, startFlight]);

  // Detailed Mode flights (declared after the command effect so a detail
  // flight wins when both trigger together, e.g. searching for the ISS).
  useEffect(() => {
    if (!mountedRef.current) return;
    if (detailNonce === lastDetailNonceRef.current) return;
    lastDetailNonceRef.current = detailNonce;
    if (!detailMode) return;
    const focusId = detailTab === 'orbit' ? orbitFocusId : detailStationId;
    startFlight(
      'earth',
      undefined,
      focusId
        ? 'detail-station'
        : detailTab === 'orbit'
          ? 'detail-orbit'
          : 'detail-earth',
      focusId,
    );
  }, [detailNonce, detailMode, detailTab, orbitFocusId, detailStationId, startFlight]);

  // Spacecraft Explorer flights: quick cuts to the isolated showcase.
  useEffect(() => {
    if (!mountedRef.current) return;
    if (spacecraftNonce === lastSpacecraftNonceRef.current) return;
    lastSpacecraftNonceRef.current = spacecraftNonce;
    if (!spacecraftId) return;
    startFlight(null, undefined, 'spacecraft', spacecraftId);
  }, [spacecraftNonce, spacecraftId, startFlight]);

  // Mercury Detailed Mode flights (layout effects, so an entry rebase
  // lands before the swapped-in stage is painted from the old camera).
  // Entering the stage from outside it
  // (selecting Mercury, hub -> layers/info/..., returning from a
  // spacecraft page) settles straight into the destination framing;
  // switches within the stage keep their short flight. The surface
  // descent keeps its flight.
  useLayoutEffect(() => {
    if (!mountedRef.current) return;
    if (mercuryNonce === lastMercuryNonceRef.current) return;
    lastMercuryNonceRef.current = mercuryNonce;
    if (!mercuryView) return;
    const entry = prevMercuryViewRef.current === null ? 'settle' : 'fly';
    if (mercuryView === 'surface') startFlight('mercury', undefined, 'mercury-surface');
    else if (mercuryView === 'orbit' && mercuryFocusId)
      startFlight('mercury', undefined, 'mercury-craft', `mercury-${mercuryFocusId}`, entry);
    else startFlight('mercury', undefined, 'mercury', mercuryView, entry);
  }, [mercuryNonce, mercuryView, mercuryFocusId, startFlight]);

  // Venus Detailed Mode flights (same entry rule as Mercury). The surface
  // descent plays only on the first entry; later entries — notably
  // returning from a spacecraft page — cut straight to the settled view.
  useLayoutEffect(() => {
    if (!mountedRef.current) return;
    if (venusNonce === lastVenusNonceRef.current) return;
    lastVenusNonceRef.current = venusNonce;
    if (!venusView) return;
    const entry = prevVenusViewRef.current === null ? 'settle' : 'fly';
    if (venusView === 'surface') {
      if (venusSurfaceVisitedRef.current) {
        startFlight('venus', undefined, 'venus-surface', null, 'instant');
      } else {
        venusSurfaceVisitedRef.current = true;
        startFlight(
          'venus',
          undefined,
          'venus-surface',
          null,
          prevVenusViewRef.current === null ? 'settle' : 'fly',
        );
      }
    } else if (venusView === 'orbit' && venusFocusId)
      startFlight('venus', undefined, 'venus-craft', `venus-${venusFocusId}`, entry);
    else startFlight('venus', undefined, 'venus', venusView, entry);
  }, [venusNonce, venusView, venusFocusId, startFlight]);

  useLayoutEffect(() => {
    if (!mountedRef.current) return;
    if (marsNonce === lastMarsNonceRef.current) return;
    lastMarsNonceRef.current = marsNonce;
    if (!marsView) return;
    const entry = prevMarsViewRef.current === null ? 'settle' : 'fly';
    if (marsView === 'surface') {
      if (marsSurfaceVisitedRef.current) {
        startFlight('mars', undefined, 'mars-surface', null, 'instant');
      } else {
        marsSurfaceVisitedRef.current = true;
        startFlight('mars', undefined, 'mars-surface', null, prevMarsViewRef.current === null ? 'settle' : 'fly');
      }
    } else if (marsView === 'orbit' && marsFocusId)
      startFlight('mars', undefined, 'mars-craft', `mars-${marsFocusId}`, entry);
    else startFlight('mars', undefined, 'mars', marsView, entry);
  }, [marsNonce, marsView, marsFocusId, startFlight]);

  useLayoutEffect(() => {
    if (!mountedRef.current) return;
    if (outerNonce === lastOuterNonceRef.current) return;
    lastOuterNonceRef.current = outerNonce;
    if (!outerView || !outerBody) return;
    const entry = prevOuterViewRef.current === null ? 'settle' : 'fly';
    const focus = (outerBody === 'moon' ? 'earth' : outerBody) as BodyId;
    if (outerView === 'surface') startFlight(focus, undefined, 'outer-surface', null, entry);
    else if (outerView === 'orbit' && outerFocusId)
      startFlight(focus, undefined, 'outer-craft', `outer-${outerFocusId}`, entry);
    else startFlight(focus, undefined, 'outer', outerView, entry);
  }, [outerNonce, outerView, outerBody, outerFocusId, startFlight]);

  // Declared after the flight effects so they read the previous view
  // before these update it (including exits to the hub, which change the
  // view without bumping the nonce).
  useLayoutEffect(() => {
    prevMercuryViewRef.current = mercuryView;
  }, [mercuryView]);
  useLayoutEffect(() => {
    prevVenusViewRef.current = venusView;
  }, [venusView]);
  useLayoutEffect(() => {
    prevMarsViewRef.current = marsView;
  }, [marsView]);
  useLayoutEffect(() => {
    prevOuterViewRef.current = outerView;
  }, [outerView]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const flight = flightRef.current;

    if (!flight) {
      if (pathRef.current) pathRef.current.visible = false;
      if (pathMarkerRef.current) pathMarkerRef.current.visible = false;
      // Detailed Mode: travel with Earth (and the paused station) so the
      // framing the user chose is preserved while Earth orbits the Sun.
      if (detailRef.current.detailMode) {
        const stationId =
          detailRef.current.detailTab === 'orbit'
            ? detailRef.current.orbitFocusId
            : detailRef.current.detailStationId;
        const live = stationId
          ? registry.current.stations[stationId]
          : registry.current.earth;
        const key = stationId ?? 'earth-detail';
        if (live) {
          if (detailFollowRef.current && detailFollowRef.current.key === key) {
            const deltaPos = live.position.clone().sub(detailFollowRef.current.lastPosition);
            if (deltaPos.lengthSq() > 1e-14) {
              camera.position.add(deltaPos);
              controls.target.add(deltaPos);
            }
            detailFollowRef.current.lastPosition.copy(live.position);
          } else {
            detailFollowRef.current = { key, lastPosition: live.position.clone() };
          }
        }
        return;
      }
      // Mercury/Venus stages are origin-centred; follow a focused
      // orbiter if any.
      if (mercuryRef.current || venusRef.current || marsRef.current) {
        const stageKey = mercuryRef.current
          ? mercuryFocusIdRef.current
            ? `mercury-${mercuryFocusIdRef.current}`
            : null
          : venusRef.current
            ? venusFocusIdRef.current
              ? `venus-${venusFocusIdRef.current}`
              : null
            : marsFocusIdRef.current
              ? `mars-${marsFocusIdRef.current}`
              : null;
        const live = stageKey ? registry.current.stations[stageKey] : undefined;
        if (live && stageKey) {
          const key = stageKey;
          if (detailFollowRef.current && detailFollowRef.current.key === key) {
            const deltaPos = live.position.clone().sub(detailFollowRef.current.lastPosition);
            if (deltaPos.lengthSq() > 1e-14) {
              camera.position.add(deltaPos);
              controls.target.add(deltaPos);
            }
            detailFollowRef.current.lastPosition.copy(live.position);
          } else {
            detailFollowRef.current = { key, lastPosition: live.position.clone() };
          }
        }
        return;
      }
      detailFollowRef.current = null;
      // Spacecraft showcase sits static at the origin: no follow logic.
      if (spacecraftRef.current) return;
      // Keep the focused planet centred while it travels along its orbit.
      const activeFocus = focusRef.current;
      if (activeFocus && activeFocus !== 'sun') {
        const live = registry.current[activeFocus];
        if (live) {
          if (followRef.current && followRef.current.id === activeFocus) {
            // Rotate the camera around the Sun with the planet so the viewing
            // angle (sunlit side, elevation, distance) stays the same.
            const previous = followRef.current.lastPosition;
            let deltaAngle =
              Math.atan2(live.position.x, live.position.z) -
              Math.atan2(previous.x, previous.z);
            if (deltaAngle > Math.PI) deltaAngle -= Math.PI * 2;
            else if (deltaAngle < -Math.PI) deltaAngle += Math.PI * 2;
            if (Math.abs(deltaAngle) > 1e-6) {
              camera.position.applyAxisAngle(WORLD_UP, deltaAngle);
              controls.target.applyAxisAngle(WORLD_UP, deltaAngle);
            }
            // Add the planet's radial change (elliptical orbits). This also
            // keeps any offset the user created by panning, orbiting or zooming.
            const rotatedPrevious = previous.clone().applyAxisAngle(WORLD_UP, deltaAngle);
            const residual = live.position.clone().sub(rotatedPrevious);
            if (residual.lengthSq() > 1e-12) {
              camera.position.add(residual);
              controls.target.add(residual);
            }
            followRef.current.lastPosition.copy(live.position);
          } else {
            followRef.current = { id: activeFocus, lastPosition: live.position.clone() };
          }
        }
      } else {
        followRef.current = null;
      }
      return;
    }

    const dt = Math.min(delta, 0.1); // low-fps tabs: flight keeps real-time pace
    flight.elapsed += dt;
    const t = Math.min(1, flight.elapsed / flight.duration);
    const eased = easeInOutCubic(t);

    const destination =
      flight.kind === 'body'
        ? computeDestination(flight.focusId, scaleRef.current, registry, aspectRef.current, panelOpenRef.current)
        : computeDetailDestination(flight.kind, flight.stationId, registry, aspectRef.current);

    // Quadratic Bezier arc between the live start and live destination.
    const control = flight.startPosition
      .clone()
      .lerp(destination.position, 0.55)
      .addScaledVector(flight.sideDirection, flight.sideArc)
      .add(new THREE.Vector3(0, flight.arcHeight, 0));
    const inverse = 1 - eased;
    const position = new THREE.Vector3()
      .addScaledVector(flight.startPosition, inverse * inverse)
      .addScaledVector(control, 2 * inverse * eased)
      .addScaledVector(destination.position, eased * eased);

    const target = flight.startTarget.clone().lerp(destination.target, eased);
    const baseFov = THREE.MathUtils.lerp(flight.startFov, destination.fov, eased);
    const fov = baseFov + Math.sin(Math.PI * eased) * flight.warpAmount;

    if (pathRef.current && pathMarkerRef.current) {
      const showPath = false; // v4.0: no light-streak path (William)
      pathRef.current.visible = showPath;
      if (pathPointsRef.current) pathPointsRef.current.visible = showPath;
      pathMarkerRef.current.visible = showPath;
      if (showPath) {
        for (let i = 0; i < 65; i += 1) {
          const u = i / 64;
          const inv = 1 - u;
          pathPositions[i * 3] = flight.startPosition.x * inv * inv + control.x * 2 * inv * u + destination.position.x * u * u;
          pathPositions[i * 3 + 1] = flight.startPosition.y * inv * inv + control.y * 2 * inv * u + destination.position.y * u * u;
          pathPositions[i * 3 + 2] = flight.startPosition.z * inv * inv + control.z * 2 * inv * u + destination.position.z * u * u;
        }
        const attr = pathRef.current.geometry.attributes.position as THREE.BufferAttribute;
        attr.needsUpdate = true;
        pathRef.current.geometry.computeBoundingSphere();
        pathMarkerRef.current.position.copy(position);
        const s = Math.max(0.05, camera.position.distanceTo(target) * 0.012);
        pathMarkerRef.current.scale.setScalar(s);
      }
    }
    camera.position.copy(position);
    camera.lookAt(target);
    perspectiveCamera.fov = fov;
    perspectiveCamera.updateProjectionMatrix();
    controls.target.copy(target);

    if (t >= 1) {
      flightRef.current = null;
      camera.position.copy(destination.position);
      perspectiveCamera.fov = destination.fov;
      perspectiveCamera.updateProjectionMatrix();
      controls.target.copy(destination.target);
      camera.lookAt(destination.target);
      controls.enabled = true;
      controls.update();
      const endedFocus = flight.focusId;
      const endedLive = endedFocus ? registry.current[endedFocus] : undefined;
      followRef.current =
        endedFocus && endedFocus !== 'sun' && endedLive
          ? { id: endedFocus, lastPosition: endedLive.position.clone() }
          : null;
      onFlightEndRef.current();
    }
  });

  const controlProps = useMemo(
    () => ({
      makeDefault: true,
      enableDamping: true,
      dampingFactor: 0.07,
      enablePan: true,
      screenSpacePanning: true,
      rotateSpeed: 0.6,
      zoomSpeed: 0.85,
      panSpeed: 0.8,
      minDistance: detailMode || spacecraftId || mercuryView || venusView || marsView || outerView ? 0.03 : 0.14,
      maxDistance: 650,
      minPolarAngle: 0.06,
      maxPolarAngle: Math.PI - 0.06,
    }),
    [detailMode, spacecraftId, mercuryView, venusView, marsView, outerView],
  );

  return (
    <>
      <primitive object={pathLine} />
      {pathPointsRef.current && <primitive object={pathPointsRef.current} />}
      <mesh ref={pathMarkerRef} visible={false} frustumCulled={false} renderOrder={6}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshBasicMaterial color="#a5f3fc" transparent opacity={0.95} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <OrbitControls ref={controlsRef} {...controlProps} />
    </>
  );
}
