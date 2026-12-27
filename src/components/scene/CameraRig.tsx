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
}

interface Destination {
  position: THREE.Vector3;
  target: THREE.Vector3;
  fov: number;
}

interface FlightState {
  focusId: BodyId | null;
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

export function CameraRig({ command, scaleMode, onFlightStart, onFlightEnd }: CameraRigProps) {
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
  // After a flight ends, the camera keeps travelling with the focused planet.
  const followRef = useRef<{ id: BodyId; lastPosition: THREE.Vector3 } | null>(null);

  const onFlightStartRef = useRef(onFlightStart);
  onFlightStartRef.current = onFlightStart;
  const onFlightEndRef = useRef(onFlightEnd);
  onFlightEndRef.current = onFlightEnd;

  const startFlight = useCallback(
    (focusId: BodyId | null, fixedDuration?: number) => {
      const controls = controlsRef.current;
      if (!controls) return;

      // Flush any residual orbit damping so it cannot fight the scripted flight.
      controls.enableDamping = false;
      controls.update();
      controls.enableDamping = true;
      controls.enabled = false;
      followRef.current = null;

      const destination = computeDestination(focusId, scaleRef.current, registry, aspectRef.current);
      const startPosition = camera.position.clone();
      const startTarget = controls.target.clone();
      const startFov = perspectiveCamera.fov;

      const travel = startPosition.distanceTo(destination.position);
      const targetTravel = startTarget.distanceTo(destination.target);
      const longest = Math.max(travel, targetTravel);
      const duration =
        fixedDuration ?? THREE.MathUtils.clamp(1.75 + longest * 0.027, 1.9, 3.4);

      const viewDirection = destination.position.clone().sub(startPosition);
      viewDirection.y = 0;
      const sideDirection = new THREE.Vector3(-viewDirection.z, 0, viewDirection.x);
      if (sideDirection.lengthSq() > 1e-6) sideDirection.normalize();
      else sideDirection.set(1, 0, 0);

      flightRef.current = {
        focusId,
        elapsed: 0,
        duration,
        startPosition,
        startTarget,
        startFov,
        arcHeight: THREE.MathUtils.clamp(travel * 0.1, 0.12, 6.5),
        sideArc: THREE.MathUtils.clamp(travel * 0.055, 0.08, 3.8),
        sideDirection,
        warpAmount: THREE.MathUtils.clamp(longest * 0.16, 2.5, 12),
      };

      onFlightStartRef.current(duration, focusId);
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
    startFlight(command.focusId, scaleChanged && !nonceChanged ? 1.5 : undefined);
  }, [command.focusId, command.nonce, scaleMode, startFlight]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const flight = flightRef.current;

    if (!flight) {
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

    const destination = computeDestination(
      flight.focusId,
      scaleRef.current,
      registry,
      aspectRef.current,
    );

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
      minDistance: 0.14,
      maxDistance: 650,
      minPolarAngle: 0.06,
      maxPolarAngle: Math.PI - 0.06,
    }),
    [],
  );

  return <OrbitControls ref={controlsRef} {...controlProps} />;
}
