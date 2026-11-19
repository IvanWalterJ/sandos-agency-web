import * as THREE from 'three';

function createLetterD(w, h) {
  const s = new THREE.Shape();
  const r = h * 0.5;
  const cx = w - r;
  const slitTop = h * 0.61;
  const slitBot = h * 0.39;
  const slitEnd = w * 0.52;

  s.moveTo(0, 0);
  s.lineTo(cx, 0);
  s.absarc(cx, r, r, -Math.PI * 0.5, Math.PI * 0.5, false);
  s.lineTo(0, h);
  s.lineTo(0, slitTop);
  s.lineTo(slitEnd, slitTop);
  s.absarc(slitEnd, r, (slitTop - slitBot) * 0.5, Math.PI * 0.5, -Math.PI * 0.5, true);
  s.lineTo(0, slitBot);
  s.closePath();
  return s;
}

function createLetterO(w, h) {
  const s = new THREE.Shape();
  const r = h * 0.5;
  const cx = w * 0.5;
  s.absarc(cx, r, r, 0, Math.PI * 2, false);

  const hole = new THREE.Path();
  hole.absarc(cx, r, r * 0.16, 0, Math.PI * 2, true);
  s.holes.push(hole);
  return s;
}

function createLetterP(w, h) {
  const s = new THREE.Shape();
  const bowlR = h * 0.34;
  const bowlCy = h - bowlR;
  const bowlCx = w - bowlR;

  s.moveTo(0, 0);
  s.lineTo(w * 0.44, 0);
  s.lineTo(w * 0.44, h * 0.32);
  s.lineTo(bowlCx, h * 0.32);
  s.absarc(bowlCx, bowlCy, bowlR, -Math.PI * 0.5, Math.PI * 0.5, false);
  s.lineTo(0, h);
  s.closePath();

  const hole = new THREE.Path();
  hole.absarc(w * 0.46, h * 0.66, h * 0.065, 0, Math.PI * 2, true);
  s.holes.push(hole);
  return s;
}

function createLetterA(w, h) {
  const s = new THREE.Shape();
  const topHalf = w * 0.25;
  const midX = w * 0.5;

  s.moveTo(0, 0);
  s.lineTo(w * 0.41, 0);
  s.lineTo(midX, h * 0.2);
  s.lineTo(w * 0.59, 0);
  s.lineTo(w, 0);
  s.lineTo(midX + topHalf, h);
  s.lineTo(midX - topHalf, h);
  s.closePath();

  const hole = new THREE.Path();
  hole.absarc(midX, h * 0.54, h * 0.06, 0, Math.PI * 2, true);
  s.holes.push(hole);
  return s;
}

function createLetterM(w, h) {
  const s = new THREE.Shape();
  const slitW = w * 0.095;
  const slitH = h * 0.46;
  const leg1 = w * 0.33;
  const leg2 = w * 0.67;

  s.moveTo(0, 0);
  s.lineTo(leg1 - slitW * 0.5, 0);
  s.lineTo(leg1 - slitW * 0.5, slitH);
  s.lineTo(leg1 + slitW * 0.5, slitH);
  s.lineTo(leg1 + slitW * 0.5, 0);
  s.lineTo(leg2 - slitW * 0.5, 0);
  s.lineTo(leg2 - slitW * 0.5, slitH);
  s.lineTo(leg2 + slitW * 0.5, slitH);
  s.lineTo(leg2 + slitW * 0.5, 0);
  s.lineTo(w, 0);
  s.lineTo(w, h);
  s.lineTo(w * 0.58, h);
  s.lineTo(w * 0.5, h * 0.84);
  s.lineTo(w * 0.42, h);
  s.lineTo(0, h);
  s.closePath();
  return s;
}

function createLetterI(w, h) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(w, 0);
  s.lineTo(w, h);
  s.lineTo(0, h);
  s.closePath();
  return s;
}

function createLetterN(w, h) {
  const s = new THREE.Shape();
  // Bold geometric N with wide diagonal V-notches so it reads unmistakably as N
  s.moveTo(0, 0);
  s.lineTo(w * 0.35, 0);
  s.lineTo(w * 0.35, h * 0.44);
  s.lineTo(w * 0.62, 0);
  s.lineTo(w, 0);
  s.lineTo(w, h);
  s.lineTo(w * 0.65, h);
  s.lineTo(w * 0.65, h * 0.56);
  s.lineTo(w * 0.38, h);
  s.lineTo(0, h);
  s.closePath();
  return s;
}

function buildRow(letters, yPos, gap, extrudeOpts, material) {
  const rowGroup = new THREE.Group();
  const totalWidth =
    letters.reduce((sum, item) => sum + item.w, 0) + gap * (letters.length - 1);

  let cursorX = -totalWidth * 0.5;
  for (const item of letters) {
    const geo = new THREE.ExtrudeGeometry(item.shape, extrudeOpts);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(cursorX, yPos, 0);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    rowGroup.add(mesh);
    cursorX += item.w + gap;
  }

  return rowGroup;
}

/**
 * Builds the 3D chunky stacked DOPAMINA pedestal wordmark matching the uploaded graphic.
 */
export function buildWordmark() {
  const group = new THREE.Group();

  const material = new THREE.MeshStandardMaterial({
    color: 0x181715,
    roughness: 0.36,
    metalness: 0.08,
  });

  const depth = 0.72;
  const extrudeOpts = {
    depth,
    bevelEnabled: true,
    bevelSize: 0.012,
    bevelThickness: 0.014,
    bevelSegments: 3,
    curveSegments: 24,
  };

  const h = 1.02;
  const rowGap = 0.08;
  const letterGap = 0.068;

  // Row 1: D O P A
  const topLetters = [
    { w: 0.88, shape: createLetterD(0.88, h) },
    { w: 0.96, shape: createLetterO(0.96, h) },
    { w: 0.84, shape: createLetterP(0.84, h) },
    { w: 0.92, shape: createLetterA(0.92, h) },
  ];

  // Row 2: M I N A
  const bottomLetters = [
    { w: 1.08, shape: createLetterM(1.08, h) },
    { w: 0.5, shape: createLetterI(0.5, h) },
    { w: 1.02, shape: createLetterN(1.02, h) },
    { w: 0.96, shape: createLetterA(0.96, h) },
  ];

  const topRow = buildRow(topLetters, h + rowGap + 0.014, letterGap, extrudeOpts, material);
  const bottomRow = buildRow(bottomLetters, 0.014, letterGap, extrudeOpts, material);

  group.add(bottomRow);
  group.add(topRow);

  // Center depth around z = 0
  group.position.z = -depth * 0.5;
  group.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(group);
  const topY = box.max.y;

  return {
    group,
    topY,
    material,
  };
}
