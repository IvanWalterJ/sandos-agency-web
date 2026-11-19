import * as THREE from 'three';

/**
 * Creates a back-face hull extrusion material for crisp 2.5D comic ink silhouettes.
 * @param {number} thickness
 * @param {number} colorHex
 * @returns {THREE.ShaderMaterial}
 */
export function createOutlineMaterial(thickness = 0.026, colorHex = 0x171615) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: {
      uThickness: { value: thickness },
      uColor: { value: new THREE.Color(colorHex) },
    },
    vertexShader: /* glsl */ `
      uniform float uThickness;
      void main() {
        vec3 n = length(normal) > 0.0001 ? normalize(normal) : vec3(0.0, 1.0, 0.0);
        vec3 displaced = position + n * uThickness;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
}

/**
 * Attaches an inverted-hull comic ink outline mesh as a child of the given mesh.
 * @param {THREE.Mesh} mesh
 * @param {number} thickness
 * @param {THREE.Mesh[]} registry
 * @returns {THREE.Mesh}
 */
export function attachOutline(mesh, thickness = 0.025, registry = null) {
  const outlineMat = createOutlineMaterial(thickness, 0x171615);
  const outlineMesh = new THREE.Mesh(mesh.geometry, outlineMat);
  outlineMesh.castShadow = false;
  outlineMesh.receiveShadow = false;
  outlineMesh.raycast = () => {};
  mesh.add(outlineMesh);
  if (registry) {
    registry.push(outlineMesh);
  }
  return outlineMesh;
}
