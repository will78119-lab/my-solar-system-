export const SUN_VERTEX = /* glsl */ `
  varying vec3 vLocalPosition;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vLocalPosition = normalize(position);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const SUN_FRAGMENT = /* glsl */ `
  uniform float uTime;
  varying vec3 vLocalPosition;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(hash(i + vec3(0.0, 0.0, 0.0)), hash(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x),
        f.y
      ),
      mix(
        mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x),
        f.y
      ),
      f.z
    );
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p = p * 2.03 + vec3(1.7, 9.2, 3.1);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec3 p = normalize(vLocalPosition);
    float t = uTime * 0.11;

    float warpA = fbm(p * 2.6 + vec3(0.0, t, 0.0));
    float warpB = fbm(p * 2.6 + vec3(4.2, -t * 0.8, 1.7));
    vec3 warped = p * 3.4 + vec3(warpA - 0.5, 0.0, warpB - 0.5) * 1.35;

    float cells = fbm(warped + vec3(0.0, t * 0.7, 0.0));
    float granules = fbm(p * 15.0 + vec3(warpA * 2.2) + vec3(0.0, t * 1.7, 0.0));
    float filaments = fbm(p * 7.0 + vec3(warpB * 1.8, -t * 0.6, warpA));
    float heat = cells * 0.55 + granules * 0.25 + filaments * 0.2;

    vec3 deep = vec3(0.72, 0.11, 0.01);
    vec3 orange = vec3(1.0, 0.38, 0.035);
    vec3 gold = vec3(1.0, 0.66, 0.16);
    vec3 hot = vec3(1.0, 0.9, 0.62);

    vec3 color = mix(deep, orange, smoothstep(0.24, 0.48, heat));
    color = mix(color, gold, smoothstep(0.45, 0.66, heat));
    color = mix(color, hot, smoothstep(0.64, 0.86, heat) * 0.8);

    // Bright active regions with slightly cooler sunspot-like pockets.
    float activeRegion = smoothstep(0.58, 0.78, fbm(p * 6.0 + vec3(11.0, t * 0.4, 5.0)));
    color += vec3(0.35, 0.18, 0.05) * activeRegion;
    float spots = smoothstep(0.7, 0.82, fbm(p * 9.0 + vec3(-7.0, 3.0, t * 0.3)));
    color *= 1.0 - 0.38 * spots;

    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPosition);
    float facing = clamp(dot(N, V), 0.0, 1.0);
    float limb = mix(0.52, 1.16, pow(facing, 0.55));
    float rim = pow(1.0 - facing, 2.6);
    color *= limb;
    color += vec3(1.0, 0.35, 0.05) * rim * 0.55;

    // HDR output feeds the bloom pass.
    color *= 2.05;
    gl_FragColor = vec4(color, 1.0);
  }
`;

export const FRESNEL_VERTEX = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const FRESNEL_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uPower;
  uniform float uLit;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPosition);
    float rim = pow(clamp(1.0 - abs(dot(N, V)), 0.0, 1.0), uPower);

    float sunLight = 1.0;
    if (uLit > 0.5) {
      vec3 sunDirection = normalize(-vWorldPosition);
      sunLight = mix(0.07, 1.0, smoothstep(-0.35, 0.45, dot(N, sunDirection)));
    }

    float strength = rim * uIntensity * sunLight;
    gl_FragColor = vec4(uColor * strength, clamp(strength, 0.0, 1.0));
  }
`;

export const NIGHT_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const NIGHT_FRAGMENT = /* glsl */ `
  uniform sampler2D uMap;
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 sunDirection = normalize(-vWorldPosition);
    float night = smoothstep(0.14, -0.2, dot(N, sunDirection));
    vec3 tex = texture2D(uMap, vUv).rgb;
    float lum = max(tex.r, max(tex.g, tex.b));
    float lights = smoothstep(0.06, 0.55, lum);
    vec3 color = vec3(1.0, 0.7, 0.36) * lights * night * 1.5;
    gl_FragColor = vec4(color, 1.0);
  }
`;

export const STAR_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.72 + 0.28 * sin(uTime * (0.45 + aPhase * 0.5) + aPhase * 41.0);
    vTwinkle = twinkle;
    vColor = aColor;
    gl_PointSize = aSize * uPixelRatio * twinkle * (420.0 / max(200.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const STAR_FRAGMENT = /* glsl */ `
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec2 centered = gl_PointCoord - 0.5;
    float dist = length(centered) * 2.0;
    float core = smoothstep(1.0, 0.0, dist);
    float halo = pow(core, 3.5);
    float alpha = (core * 0.72 + halo * 0.38) * vTwinkle;
    if (alpha < 0.015) discard;
    gl_FragColor = vec4(vColor * (0.85 + 0.7 * vTwinkle), alpha);
  }
`;
