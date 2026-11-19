import * as THREE from 'three';

/**
 * Reusable 3D geometric dopamine confetti/spark pool bursting from the character's crown.
 */
export class DopamineParticles {
  constructor(parent) {
    this.group = new THREE.Group();
    parent.add(this.group);

    this.items = [];
    const sphereGeo = new THREE.SphereGeometry(0.088, 10, 10);
    const starGeo = new THREE.OctahedronGeometry(0.11, 0);
    const pillGeo = new THREE.CapsuleGeometry(0.044, 0.11, 4, 8);

    const pinkMat = new THREE.MeshStandardMaterial({
      color: 0xf483a6,
      roughness: 0.28,
      emissive: 0xf483a6,
      emissiveIntensity: 0.22,
    });
    const yellowMat = new THREE.MeshStandardMaterial({
      color: 0xf7c623,
      roughness: 0.26,
      emissive: 0xf7c623,
      emissiveIntensity: 0.22,
    });
    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
      emissive: 0xffffff,
      emissiveIntensity: 0.25,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x171615,
      roughness: 0.35,
    });

    const geos = [sphereGeo, starGeo, pillGeo];
    const mats = [pinkMat, yellowMat, whiteMat, darkMat];

    for (let i = 0; i < 42; i++) {
      const mesh = new THREE.Mesh(geos[i % geos.length], mats[i % mats.length]);
      mesh.visible = false;
      this.group.add(mesh);
      this.items.push({
        mesh,
        vel: new THREE.Vector3(),
        spin: new THREE.Vector3(),
        life: 0,
        maxLife: 1,
      });
    }
  }

  burst(origin, count = 26) {
    let spawned = 0;
    for (const item of this.items) {
      if (item.life <= 0) {
        item.mesh.visible = true;
        const angle = Math.random() * Math.PI * 2;
        const radialOffset = 0.48 + Math.random() * 0.34;
        item.mesh.position.set(
          origin.x + Math.cos(angle) * radialOffset,
          origin.y + 0.18 + Math.random() * 0.25,
          origin.z + Math.sin(angle) * radialOffset
        );
        const speed = 1.9 + Math.random() * 2.9;
        item.vel.set(
          Math.cos(angle) * speed,
          2.4 + Math.random() * 3.1,
          Math.sin(angle) * speed
        );
        item.spin.set(
          (Math.random() - 0.5) * 11,
          (Math.random() - 0.5) * 11,
          (Math.random() - 0.5) * 11
        );
        item.maxLife = 0.75 + Math.random() * 0.55;
        item.life = item.maxLife;
        item.mesh.scale.setScalar(1);
        spawned++;
        if (spawned >= count) break;
      }
    }
  }

  update(dt) {
    for (const item of this.items) {
      if (item.life <= 0) continue;
      item.life -= dt;
      if (item.life <= 0) {
        item.mesh.visible = false;
        continue;
      }
      item.vel.y -= 7.8 * dt;
      item.mesh.position.addScaledVector(item.vel, dt);
      item.mesh.rotation.x += item.spin.x * dt;
      item.mesh.rotation.y += item.spin.y * dt;
      item.mesh.rotation.z += item.spin.z * dt;

      const t = item.life / item.maxLife;
      item.mesh.scale.setScalar(Math.min(1, t * 1.6));
    }
  }
}
