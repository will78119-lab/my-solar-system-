export type QualityTier = 'low' | 'medium' | 'high';

export interface QualitySettings {
  tier: QualityTier;
  maxTextureWidth: number;
  maxDpr: number;
  starCount: number;
  shadowMapSize: number;
  starSegments: number;
  sphereDetail: { high: number; medium: number; low: number };
  bloom: boolean;
}

interface NavigatorWithMemory extends Navigator {
  deviceMemory?: number;
}

export function detectQuality(): QualitySettings {
  const cores =
    typeof navigator !== 'undefined' && typeof navigator.hardwareConcurrency === 'number'
      ? navigator.hardwareConcurrency
      : 8;
  const memory =
    typeof navigator !== 'undefined'
      ? ((navigator as NavigatorWithMemory).deviceMemory ?? 8)
      : 8;
  const coarsePointer =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;

  let tier: QualityTier = 'medium';
  if (cores <= 4 || memory <= 4) tier = 'low';
  else if (cores >= 8 && memory >= 8) tier = 'high';

  if (tier === 'low') {
    return {
      tier,
      maxTextureWidth: 512,
      maxDpr: 1,
      starCount: 1500,
      shadowMapSize: 512,
      starSegments: 5,
      sphereDetail: { high: 40, medium: 24, low: 14 },
      bloom: true,
    };
  }

  if (tier === 'medium') {
    return {
      tier,
      maxTextureWidth: 1024,
      maxDpr: coarsePointer ? 1.25 : 1.5,
      starCount: 2800,
      shadowMapSize: 1024,
      starSegments: 7,
      sphereDetail: { high: 56, medium: 32, low: 18 },
      bloom: true,
    };
  }

  return {
    tier,
    maxTextureWidth: 2048,
    maxDpr: coarsePointer ? 1.25 : 1.75,
    starCount: 4500,
    shadowMapSize: 1024,
    starSegments: 8,
    sphereDetail: { high: 72, medium: 44, low: 24 },
    bloom: true,
  };
}
