import { createContext, useContext, type MutableRefObject } from 'react';
import type { Vector3 } from 'three';
import type { BodyId } from '../../data/solarSystem';

export interface LiveBodyState {
  position: Vector3;
  radius: number;
}

export type BodyRegistry = MutableRefObject<Partial<Record<BodyId, LiveBodyState>>>;

export const SceneRegistryContext = createContext<BodyRegistry | null>(null);

export function useSceneRegistry(): BodyRegistry {
  const registry = useContext(SceneRegistryContext);
  if (!registry) throw new Error('SceneRegistryContext is missing');
  return registry;
}
