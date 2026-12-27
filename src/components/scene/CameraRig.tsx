import { useCallback, useEffect, useMemo, useRef } from 'react';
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

const DEG = Math.PI / 180;
const OVERVIEW_FOV = 44;
const FOCUS_FOV = 40;
const WORLD_UP = new THREE.Vector3(0, 1, 0);

export interface CameraCommand {
  focusId: BodyId | null;
  nonce: number;
}

interface CameraRigProps {
  command: CameraCommand;
  scaleMode: ScaleMode;
  onFlightStart: (duration: number, target: BodyId | null) => void;
  onFlightEnd: () => void;
  /** Earth Detailed Mode: camera centres Earth / a focused station. */
  detailMode: boolean;
  detailStationId: string | null;
  /** Increment to trigger a detail flight (enter, focus station, back). */
  detailNonce: number;
}

type FlightKind = 'body' | 'detail-earth' | 'detail-station';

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

  const distance = Math.max(radius * FOCUS_DISTANCE_FACTOR[focusId] + 0.05, 0.34);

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

  const target = isSun ? new THREE.Vector3(0, 0, 0) : position.clone();
  return {
    position: target.clone().addScaledVector(offsetDirection, distance),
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
  const earth = registry.current.earth;
  const earthPos = earth ? earth.position.clone() : fallbackPosition('earth', 'educational');
  const earthRadius = earth ? earth.radius : getRadiusForMode('earth', 'educational');
  const fov = 40;
  const tanV = Math.tan((fov * DEG) / 2);
  const tanH = tanV * Math.max(0.35, aspect);
  const portrait = aspect < 0.8;
  const wide = aspect >= 1.2;
  // Visible band (fractions of the viewport) not covered by chrome/panel,
  // and where its centre sits in NDC (+y up, +x right).
  // Portrait: top bar (~7% of height) + bottom sheet (~50dvh) leave a
  // visible band roughly NDC y in [0.02, 0.78]; keep the subject inside it
  // with margin so nothing flat-clips at the canvas top.
  const bandHeight = portrait ? 0.34 : 0.92;
  const bandWidth = wide ? 0.66 : 0.94;
  const centreNdcY = portrait ? 0.4 : 0;
  const centreNdcX = wide ? -0.3 : 0;

  const frame = (centre: THREE.Vector3, offset: THREE.Vector3, fitRadius: number) => {
    const distance = Math.max(
      fitRadius / (tanH * bandWidth * 0.97),
      fitRadius / (tanV * bandHeight * 0.97),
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

  if (kind === 'detail-station' && stationId) {
    const station = registry.current.stations[stationId];
    const stationPos = station
      ? station.position.clone()
      : earthPos.clone().add(new THREE.Vector3(earthRadius * 1.34, 0, 0));
    const stationRadius = station ? station.radius : earthRadius * 0.45;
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
    // Registry radius already over-estimates the wingspan a little; the
    // extra margin keeps wing tips inside the portrait frame.
    return frame(stationPos, offset, stationRadius * 1.2);
  }

  const offset = sunlitOffset(earthPos);
  // Fit Earth plus side labels AND the fully exploded layer extent
  // (atmosphere shell + label reach ~2.4 radii) at any explosion %.
  return frame(earthPos, offset, earthRadius * 2.55);
}

export function CameraRig({ command, scaleMode, onFlightStart, onFlightEnd, detailMode, detailStationId, detailNonce }: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const registry = useSceneRegistry();
  const { camera, size } = useThree();
  const perspectiveCamera = camera as THREE.PerspectiveCamera;

  const flightRef = useRef<FlightState | null>(null);
  const scaleRef = useRef<ScaleMode>(scaleMode);
  scaleRef.current = scaleMode;
  const aspectRef = useRef(size.width / Math.max(1, size.height));
  aspectRef.current = size.width / Math.max(1, size.height);

  const lastNonceRef = useRef(command.nonce);
  const lastScaleRef = useRef(scaleMode);
  const mountedRef = useRef(false);
  const focusRef = useRef<BodyId | null>(command.focusId);
  focusRef.current = command.focusId;
  const detailRef = useRef({ detailMode, detailStationId });
  detailRef.current = { detailMode, detailStationId };
  const lastDetailNonceRef = useRef(detailNonce);
  const detailFollowRef = useRef<{ key: string; lastPosition: THREE.Vector3 } | null>(null);
  // After a flight ends, the camera keeps travelling with the focused planet.
  const followRef = useRef<{ id: BodyId; lastPosition: THREE.Vector3 } | null>(null);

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
          ? computeDestination(focusId, scaleRef.current, registry, aspectRef.current)
          : computeDetailDestination(kind, stationId, registry, aspectRef.current);
      const startPosition = camera.position.clone();
      const startTarget = controls.target.clone();
      const startFov = perspectiveCamera.fov;

      const travel = startPosition.distanceTo(destination.position);
      const targetTravel = startTarget.distanceTo(destination.target);
      const longest = Math.max(travel, targetTravel);
      // Detail transitions are quick cuts (~1s), never a long warp flight:
      // in Stations mode Earth is hidden and must not sweep through frame.
      const duration =
        kind !== 'body'
          ? 0.9
          : fixedDuration ?? THREE.MathUtils.clamp(1.75 + longest * 0.027, 1.9, 3.4);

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
        arcHeight: kind !== 'body' ? 0 : THREE.MathUtils.clamp(travel * 0.1, 0.12, 6.5),
        sideArc: kind !== 'body' ? 0 : THREE.MathUtils.clamp(travel * 0.055, 0.08, 3.8),
        sideDirection,
        warpAmount: kind !== 'body' ? 0 : THREE.MathUtils.clamp(longest * 0.16, 2.5, 12),
      };

      onFlightStartRef.current(duration, kind === 'body' ? focusId : 'earth');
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
    if (detailRef.current.detailMode) return;
    if (detailRef.current.detailMode && scaleChanged && !nonceChanged) {
      const stationId = detailRef.current.detailStationId;
      startFlight('earth', 0.9, stationId ? 'detail-station' : 'detail-earth', stationId);
      return;
    }
    startFlight(command.focusId, scaleChanged && !nonceChanged ? 1.5 : undefined);
  }, [command.focusId, command.nonce, scaleMode, startFlight]);

  // Detailed Mode flights (declared after the command effect so a detail
  // flight wins when both trigger together, e.g. searching for the ISS).
  useEffect(() => {
    if (!mountedRef.current) return;
    if (detailNonce === lastDetailNonceRef.current) return;
    lastDetailNonceRef.current = detailNonce;
    if (!detailMode) return;
    startFlight(
      'earth',
      undefined,
      detailStationId ? 'detail-station' : 'detail-earth',
      detailStationId,
    );
  }, [detailNonce, detailMode, detailStationId, startFlight]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const flight = flightRef.current;

    if (!flight) {
      // Detailed Mode: travel with Earth (and the paused station) so the
      // framing the user chose is preserved while Earth orbits the Sun.
      if (detailRef.current.detailMode) {
        const stationId = detailRef.current.detailStationId;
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
      detailFollowRef.current = null;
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

    const dt = Math.min(delta, 0.05);
    flight.elapsed += dt;
    const t = Math.min(1, flight.elapsed / flight.duration);
    const eased = easeInOutCubic(t);

    const destination =
      flight.kind === 'body'
        ? computeDestination(flight.focusId, scaleRef.current, registry, aspectRef.current)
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
      minDistance: detailMode ? 0.03 : 0.14,
      maxDistance: 650,
      minPolarAngle: 0.06,
      maxPolarAngle: Math.PI - 0.06,
    }),
    [detailMode],
  );

  return <OrbitControls ref={controlsRef} {...controlProps} />;
}
