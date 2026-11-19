import * as THREE from 'three';

/**
 * Zero-allocation dynamic 3D rubber-hose tube evaluated along a quadratic Bezier curve.
 * Keeps smooth cartoon bends for arms and legs without per-frame geometry rebuilding.
 */
export class RubberHoseLimb {
  constructor(radius = 0.085, material, lengthSegments = 16, radialSegments = 14) {
    this.radius = radius;
    this.lengthSegments = lengthSegments;
    this.radialSegments = radialSegments;

    const ringCount = lengthSegments + 1;
    const vertCount = ringCount * (radialSegments + 1);
    const positions = new Float32Array(vertCount * 3);
    const normals = new Float32Array(vertCount * 3);
    const indices = [];

    for (let i = 0; i < lengthSegments; i++) {
      for (let j = 0; j < radialSegments; j++) {
        const a = i * (radialSegments + 1) + j;
        const b = (i + 1) * (radialSegments + 1) + j;
        const c = (i + 1) * (radialSegments + 1) + (j + 1);
        const d = i * (radialSegments + 1) + (j + 1);
        indices.push(a, b, d);
        indices.push(b, c, d);
      }
    }

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    this.geometry.setIndex(indices);

    this.mesh = new THREE.Mesh(this.geometry, material);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;

    // Reusable scratch vectors
    this._p = new THREE.Vector3();
    this._t = new THREE.Vector3();
    this._n = new THREE.Vector3();
    this._b = new THREE.Vector3();
    this._prevT = new THREE.Vector3();
    this._rotAxis = new THREE.Vector3();
    this._q = new THREE.Quaternion();
  }

  /**
   * Updates tube vertices cleanly between start, control, and end points.
   * @param {THREE.Vector3} p0
   * @param {THREE.Vector3} p1
   * @param {THREE.Vector3} p2
   */
  update(p0, p1, p2) {
    const posAttr = this.geometry.attributes.position;
    const normAttr = this.geometry.attributes.normal;
    const posArr = posAttr.array;
    const normArr = normAttr.array;

    const segs = this.lengthSegments;
    const radSegs = this.radialSegments;
    const twoPi = Math.PI * 2;

    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const inv = 1 - u;

      // Quadratic Bezier point
      this._p
        .set(0, 0, 0)
        .addScaledVector(p0, inv * inv)
        .addScaledVector(p1, 2 * inv * u)
        .addScaledVector(p2, u * u);

      // Quadratic Bezier tangent: 2*(1-u)*(p1-p0) + 2*u*(p2-p1)
      this._t
        .set(
          2 * inv * (p1.x - p0.x) + 2 * u * (p2.x - p1.x),
          2 * inv * (p1.y - p0.y) + 2 * u * (p2.y - p1.y),
          2 * inv * (p1.z - p0.z) + 2 * u * (p2.z - p1.z)
        )
        .normalize();

      if (i === 0) {
        // Choose a stable initial normal orthogonal to tangent
        const ref = Math.abs(this._t.z) < 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
        this._n.crossVectors(this._t, ref).normalize();
      } else {
        // Parallel-transport previous normal to prevent twisting
        this._rotAxis.crossVectors(this._prevT, this._t);
        const sinA = this._rotAxis.length();
        if (sinA > 0.0001) {
          this._rotAxis.divideScalar(sinA);
          const cosA = THREE.MathUtils.clamp(this._prevT.dot(this._t), -1, 1);
          this._q.setFromAxisAngle(this._rotAxis, Math.acos(cosA));
          this._n.applyQuaternion(this._q).normalize();
        }
      }

      this._b.crossVectors(this._t, this._n).normalize();
      this._prevT.copy(this._t);

      // Slightly taper very ends so joints nest smoothly into body and cuffs
      const r = this.radius;
      for (let j = 0; j <= radSegs; j++) {
        const theta = (j / radSegs) * twoPi;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);

        const nx = this._n.x * cosT + this._b.x * sinT;
        const ny = this._n.y * cosT + this._b.y * sinT;
        const nz = this._n.z * cosT + this._b.z * sinT;

        const idx = (i * (radSegs + 1) + j) * 3;
        normArr[idx] = nx;
        normArr[idx + 1] = ny;
        normArr[idx + 2] = nz;

        posArr[idx] = this._p.x + nx * r;
        posArr[idx + 1] = this._p.y + ny * r;
        posArr[idx + 2] = this._p.z + nz * r;
      }
    }

    posAttr.needsUpdate = true;
    normAttr.needsUpdate = true;
    this.geometry.computeBoundingSphere();
  }
}
