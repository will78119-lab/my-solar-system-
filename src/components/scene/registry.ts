import { createContext, useContext, type MutableRefObject } from 'react';
import type { Vector3 } from 'three';
import type { BodyId } from '../../data/solarSystem';

export interface LiveBodyState {
  position: Vector3;
  radius: number;
  /** Stations only: projected half-height for anisotropic camera framing. */
  heightRadius?: number;
}

export interface SceneRegistryState extends Partial<Record<BodyId, LiveBodyState>> {
  /** Live world positions of named Earth orbiters (iss, tiangong, hubble). */
  stations: Record<string, LiveBodyState>;
}

export type BodyRegistry = MutableRefObject<SceneRegistryState>;

export const SceneRegistryContext = createContext<BodyRegistry | null>(null);

export function useSceneRegistry(): BodyRegistry {
  const registry = useContext(SceneRegistryContext);
  if (!registry) throw new Error('SceneRegistryContext is missing');
  return registry;
}
