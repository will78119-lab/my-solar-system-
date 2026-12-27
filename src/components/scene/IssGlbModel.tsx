import { Component, Suspense, useMemo, type ReactNode } from 'react';
import { useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { IssModel } from './stationModels';

/**
 * William's own ISS 3D model (sent as USDZ, converted to GLB preserving
 * geometry/textures/materials; centered with a 0.5-unit truss wingspan to
 * match the procedural model's framing). Meshopt-compressed + WebP
 * textures, ~4.9 MB. Falls back to the procedural ISS while loading and
 * if the model ever fails to load.
 */
function IssGlb() {
  const gltf = useLoader(GLTFLoader, '/models/iss.glb', (loader) => {
    loader.setMeshoptDecoder(MeshoptDecoder);
  });
  const scene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    clone.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach((material) => {
          const standard = material as THREE.MeshStandardMaterial;
          if ('envMapIntensity' in standard) standard.envMapIntensity = 0.85;
          if (standard.map) standard.map.anisotropy = 8;
        });
      }
    });
    return clone;
  }, [gltf]);
  return <primitive object={scene} />;
}

class IssErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <IssModel /> : this.props.children;
  }
}

export function IssGlbModel() {
  return (
    <IssErrorBoundary>
      <Suspense fallback={<IssModel />}>
        <IssGlb />
      </Suspense>
    </IssErrorBoundary>
  );
}
