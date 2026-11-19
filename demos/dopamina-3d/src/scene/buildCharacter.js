import * as THREE from 'three';
import { attachOutline } from './outline.js';
import { RubberHoseLimb } from './rubberHose.js';

function createBrainTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Juicy bubblegum pink base
  ctx.fillStyle = '#f584a8';
  ctx.fillRect(0, 0, size, size);

  // Subtle top highlight + bottom warm blush gradient
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, 'rgba(255, 195, 216, 0.25)');
  grad.addColorStop(0.55, 'rgba(245, 132, 168, 0)');
  grad.addColorStop(1, 'rgba(190, 72, 114, 0.22)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Cartoon sulcus squiggle strokes around cheeks, sides, and back (keeping front center clear for face)
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const drawSulcus = (pts, width = 7, color = '#2a1820') => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const xc = (pts[i][0] + pts[i + 1][0]) * 0.5;
      const yc = (pts[i][1] + pts[i + 1][1]) * 0.5;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], xc, yc);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last[0], last[1]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };

  // Left & right cheek/temple brain creases (SphereGeometry UV center is x=512..768 depending on rotation;
  // we rotate sphere Y by -PI/2 so u=0.5 faces +Z front!)
  // Front face area sits around u=0.40..0.60, v=0.35..0.68 -> x: 410..614, y: 320..660
  const leftCreases = [
    [[350, 440], [395, 430], [420, 465]],
    [[325, 535], [375, 520], [405, 565]],
    [[370, 620], [415, 635], [440, 605]],
    [[260, 380], [305, 420], [270, 480]],
    [[210, 490], [260, 525], [225, 585]],
  ];
  const rightCreases = [
    [[675, 440], [630, 430], [605, 465]],
    [[700, 535], [650, 520], [620, 565]],
    [[655, 620], [610, 635], [585, 605]],
    [[765, 380], [720, 420], [755, 480]],
    [[815, 490], [765, 525], [800, 585]],
  ];
  const backCreases = [
    [[70, 400], [120, 450], [90, 520], [150, 560]],
    [[950, 410], [900, 465], [935, 530], [875, 570]],
    [[140, 320], [190, 355], [160, 415]],
    [[885, 320], [835, 355], [865, 415]],
    [[40, 590], [110, 630], [160, 590]],
    [[980, 590], [910, 630], [860, 590]],
  ];

  for (const c of [...leftCreases, ...rightCreases, ...backCreases]) {
    drawSulcus(c, 8, 'rgba(182, 62, 102, 0.55)');
    drawSulcus(c, 4.5, '#1b1618');
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createPiePupilGeometry(radius, depth) {
  const shape = new THREE.Shape();
  // Pac-man style pupil with classic upper-right triangular pie wedge cutout
  const startAngle = 0.72;
  const endAngle = Math.PI * 2 - 0.12;
  shape.moveTo(0, 0);
  shape.absarc(0, 0, radius, startAngle, endAngle, false);
  shape.lineTo(0, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: 0.005,
    bevelThickness: 0.005,
    bevelSegments: 2,
    curveSegments: 28,
  });
  geo.center();
  return geo;
}

function createCurvedSmileGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.22, 0.045);
  shape.quadraticCurveTo(0, -0.025, 0.22, 0.045);
  shape.quadraticCurveTo(0.18, -0.14, 0, -0.155);
  shape.quadraticCurveTo(-0.18, -0.14, -0.22, 0.045);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.05,
    bevelEnabled: true,
    bevelSize: 0.006,
    bevelThickness: 0.006,
    bevelSegments: 2,
    curveSegments: 24,
  });
  geo.center();
  return geo;
}

function createTeethGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.195, 0.036);
  shape.quadraticCurveTo(0, -0.022, 0.195, 0.036);
  shape.quadraticCurveTo(0, -0.068, -0.195, 0.036);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.04,
    bevelEnabled: false,
    curveSegments: 20,
  });
  geo.center();
  return geo;
}

function createBrowMesh(material, outlines) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.125, -0.02, 0),
    new THREE.Vector3(-0.04, 0.035, 0.02),
    new THREE.Vector3(0.05, 0.04, 0.02),
    new THREE.Vector3(0.13, -0.01, 0),
  ]);
  const geo = new THREE.TubeGeometry(curve, 14, 0.036, 10, false);
  const mesh = new THREE.Mesh(geo, material);

  // Rounded end caps so brow never looks hollow
  const capGeo = new THREE.SphereGeometry(0.036, 10, 10);
  const capA = new THREE.Mesh(capGeo, material);
  capA.position.set(-0.125, -0.02, 0);
  const capB = new THREE.Mesh(capGeo, material);
  capB.position.set(0.13, -0.01, 0);

  const group = new THREE.Group();
  group.add(mesh, capA, capB);
  // Subtle dark material already; no heavy outline needed on black brow
  void outlines;
  return group;
}

function createGrenadeBlockRing({
  radiusTop,
  radiusBot,
  height,
  segments,
  yellowMat,
  darkMat,
  outlines,
}) {
  const group = new THREE.Group();
  const midRadius = (radiusTop + radiusBot) * 0.5;
  const tilt = Math.atan2(radiusBot - radiusTop, height);
  const blockW = ((Math.PI * 2 * midRadius) / segments) * 0.84;

  // Inner dark charcoal core creates crisp recessed black seams between yellow blocks
  const coreGeo = new THREE.CylinderGeometry(
    radiusTop * 0.94,
    radiusBot * 0.94,
    height * 1.02,
    24
  );
  const coreMesh = new THREE.Mesh(coreGeo, darkMat);
  coreMesh.castShadow = true;
  group.add(coreMesh);

  const blockShape = new THREE.Shape();
  const bw = blockW * 0.5;
  const bh = height * 0.44;
  const br = 0.035;
  blockShape.moveTo(-bw + br, -bh);
  blockShape.lineTo(bw - br, -bh);
  blockShape.quadraticCurveTo(bw, -bh, bw, -bh + br);
  blockShape.lineTo(bw, bh - br);
  blockShape.quadraticCurveTo(bw, bh, bw - br, bh);
  blockShape.lineTo(-bw + br, bh);
  blockShape.quadraticCurveTo(-bw, bh, -bw, bh - br);
  blockShape.lineTo(-bw, -bh + br);
  blockShape.quadraticCurveTo(-bw, -bh, -bw + br, -bh);

  const blockGeo = new THREE.ExtrudeGeometry(blockShape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelSize: 0.02,
    bevelThickness: 0.02,
    bevelSegments: 2,
  });
  blockGeo.center();

  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2 + Math.PI / segments;
    const holder = new THREE.Group();
    holder.rotation.y = angle;

    const block = new THREE.Mesh(blockGeo, yellowMat);
    block.position.set(0, 0, midRadius * 0.94);
    block.rotation.x = -tilt;
    block.castShadow = true;
    block.receiveShadow = true;
    attachOutline(block, 0.018, outlines);

    holder.add(block);
    group.add(holder);
  }

  return group;
}

function createGlove(isPointingRight, yellowMat, darkMat, outlines) {
  const hand = new THREE.Group();

  // Wrist cuff collar
  const cuffGeo = new THREE.CylinderGeometry(0.115, 0.095, 0.11, 16);
  const cuff = new THREE.Mesh(cuffGeo, yellowMat);
  cuff.position.y = 0.02;
  cuff.castShadow = true;
  attachOutline(cuff, 0.017, outlines);
  hand.add(cuff);

  // Dark cuff opening ring
  const cuffRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.095, 0.016, 10, 20),
    darkMat
  );
  cuffRim.rotation.x = Math.PI * 0.5;
  cuffRim.position.y = -0.03;
  hand.add(cuffRim);

  // Plump glove palm
  const palmGeo = new THREE.SphereGeometry(0.145, 18, 16);
  palmGeo.scale(1.05, 0.95, 0.8);
  const palm = new THREE.Mesh(palmGeo, yellowMat);
  palm.position.y = 0.14;
  palm.castShadow = true;
  attachOutline(palm, 0.018, outlines);
  hand.add(palm);

  // Classic 3 cartoon stitch lines on back of palm
  for (let i = -1; i <= 1; i++) {
    const stitch = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.01, 0.05, 4, 8),
      darkMat
    );
    stitch.position.set(i * 0.04, 0.14, 0.108);
    stitch.rotation.z = -i * 0.15;
    hand.add(stitch);
  }

  if (isPointingRight) {
    // Pointing index finger extending straight upward!
    const indexFinger = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.044, 0.22, 8, 12),
      yellowMat
    );
    indexFinger.position.set(0.045, 0.32, 0.01);
    indexFinger.rotation.z = -0.06;
    indexFinger.castShadow = true;
    attachOutline(indexFinger, 0.015, outlines);
    hand.add(indexFinger);

    // Three curled fingers + thumb tucked neatly against palm
    const curledPositions = [
      [-0.035, 0.23, 0.055],
      [-0.085, 0.205, 0.045],
      [-0.125, 0.17, 0.025],
    ];
    for (const [fx, fy, fz] of curledPositions) {
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 12), yellowMat);
      f.scale.set(0.95, 1.15, 0.95);
      f.position.set(fx, fy, fz);
      attachOutline(f, 0.014, outlines);
      hand.add(f);
    }

    const thumb = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.042, 0.075, 6, 10),
      yellowMat
    );
    thumb.position.set(0.115, 0.18, 0.075);
    thumb.rotation.z = 0.6;
    thumb.rotation.x = 0.4;
    attachOutline(thumb, 0.014, outlines);
    hand.add(thumb);
  } else {
    // Closed expressive cartoon fist / hip hand
    for (let i = 0; i < 4; i++) {
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 12), yellowMat);
      f.scale.set(0.95, 1.1, 0.95);
      f.position.set(-0.075 + i * 0.052, 0.22 - Math.abs(i - 1.5) * 0.01, 0.055);
      attachOutline(f, 0.014, outlines);
      hand.add(f);
    }
    const thumb = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.042, 0.07, 6, 10),
      yellowMat
    );
    thumb.position.set(-0.12, 0.165, 0.07);
    thumb.rotation.z = -0.65;
    attachOutline(thumb, 0.014, outlines);
    hand.add(thumb);
  }

  return hand;
}

function createCartoonShoe(yellowMat, darkMat, outlines) {
  const foot = new THREE.Group();

  // Sole sits cleanly with bottom at local y = 0
  const soleGeo = new THREE.CapsuleGeometry(0.14, 0.24, 10, 16);
  soleGeo.rotateX(Math.PI * 0.5);
  soleGeo.scale(1.02, 0.24, 1.12);
  const sole = new THREE.Mesh(soleGeo, darkMat);
  sole.position.set(0, 0.032, 0.08);
  sole.castShadow = true;
  sole.receiveShadow = true;
  foot.add(sole);

  // Upper yellow shoe body
  const upperGeo = new THREE.CapsuleGeometry(0.145, 0.22, 10, 18);
  upperGeo.rotateX(Math.PI * 0.5);
  upperGeo.scale(1.0, 0.85, 1.1);
  const upper = new THREE.Mesh(upperGeo, yellowMat);
  upper.position.set(0, 0.115, 0.08);
  upper.castShadow = true;
  upper.receiveShadow = true;
  attachOutline(upper, 0.02, outlines);
  foot.add(upper);

  // Chunky bulbous toe cap
  const toeGeo = new THREE.SphereGeometry(0.15, 16, 14);
  toeGeo.scale(1.04, 0.82, 1.02);
  const toe = new THREE.Mesh(toeGeo, yellowMat);
  toe.position.set(0, 0.125, 0.21);
  toe.castShadow = true;
  attachOutline(toe, 0.02, outlines);
  foot.add(toe);

  // Ankle collar cuff
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.105, 0.036, 10, 20),
    yellowMat
  );
  collar.rotation.x = Math.PI * 0.5;
  collar.position.set(0, 0.22, -0.02);
  attachOutline(collar, 0.016, outlines);
  foot.add(collar);

  return foot;
}

/**
 * Sculpts the 3D DOPAMINA brain-grenade cartoon mascot with articulated rubber-hose limbs,
 * secondary physics pull-pin ring, blinking pie-cut pupils, and ink outlines.
 */
export function buildCharacter() {
  const root = new THREE.Group();
  const outlines = [];
  const hitTargets = [];

  const yellowVinylMat = new THREE.MeshStandardMaterial({
    color: 0xf7c623,
    roughness: 0.38,
    metalness: 0.03,
    envMapIntensity: 0.3,
  });

  const brainTex = createBrainTexture();
  const pinkBrainMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: brainTex,
    roughness: 0.44,
    metalness: 0.02,
    envMapIntensity: 0.25,
  });

  const pinkLobeMat = new THREE.MeshStandardMaterial({
    color: 0xf584a8,
    roughness: 0.44,
    metalness: 0.02,
    envMapIntensity: 0.25,
  });

  const darkInkMat = new THREE.MeshStandardMaterial({
    color: 0x171615,
    roughness: 0.36,
    metalness: 0.05,
    envMapIntensity: 0.25,
  });

  const whiteEyeMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.16,
    metalness: 0.0,
    envMapIntensity: 0.2,
  });

  const tongueMat = new THREE.MeshStandardMaterial({
    color: 0xee6c8d,
    roughness: 0.34,
    metalness: 0.02,
  });

  // Main upper body pivot (bobs & squashes during dance while shoes plant on DOPAMINA)
  const bodyPivot = new THREE.Group();
  bodyPivot.position.set(0, 0.72, 0);
  root.add(bodyPivot);

  // 1. Lower Grenade Shorts / Cup
  const lowerGrenadeGroup = new THREE.Group();
  lowerGrenadeGroup.position.set(0, -0.1, 0);
  const lowerUpperRing = createGrenadeBlockRing({
    radiusTop: 0.48,
    radiusBot: 0.44,
    height: 0.18,
    segments: 8,
    yellowMat: yellowVinylMat,
    darkMat: darkInkMat,
    outlines,
  });
  lowerUpperRing.position.y = 0.08;

  const lowerBotRing = createGrenadeBlockRing({
    radiusTop: 0.43,
    radiusBot: 0.28,
    height: 0.18,
    segments: 8,
    yellowMat: yellowVinylMat,
    darkMat: darkInkMat,
    outlines,
  });
  lowerBotRing.position.y = -0.11;
  lowerBotRing.rotation.y = Math.PI / 8;

  const pelvisCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 16, 12),
    yellowVinylMat
  );
  pelvisCap.scale.set(1.0, 0.45, 0.95);
  pelvisCap.position.y = -0.19;
  attachOutline(pelvisCap, 0.018, outlines);

  lowerGrenadeGroup.add(lowerUpperRing, lowerBotRing, pelvisCap);
  bodyPivot.add(lowerGrenadeGroup);

  // 2. Pink Brain Head Group
  const brainGroup = new THREE.Group();
  brainGroup.position.set(0, 0.43, 0);
  bodyPivot.add(brainGroup);

  const brainCoreGeo = new THREE.SphereGeometry(0.56, 36, 28);
  brainCoreGeo.scale(1.08, 0.92, 0.96);
  const brainCore = new THREE.Mesh(brainCoreGeo, pinkBrainMat);
  // Rotate -PI/2 so texture front center faces +Z cleanly
  brainCore.rotation.y = -Math.PI * 0.5;
  brainCore.castShadow = true;
  brainCore.receiveShadow = true;
  attachOutline(brainCore, 0.026, outlines);
  brainGroup.add(brainCore);
  hitTargets.push(brainCore);

  // Sculpted 3D cartoon brain lobes tucked organically around cheeks, temples, and rear
  const lobeSpecs = [
    [-0.45, 0.12, 0.06, 0.21, 0.19, 0.21],
    [-0.48, -0.05, -0.04, 0.22, 0.18, 0.22],
    [-0.4, -0.21, 0.06, 0.19, 0.17, 0.19],
    [0.45, 0.12, 0.06, 0.21, 0.19, 0.21],
    [0.48, -0.05, -0.04, 0.22, 0.18, 0.22],
    [0.4, -0.21, 0.06, 0.19, 0.17, 0.19],
    // Rear & side-rear lobes for rich 360 silhouette
    [-0.36, 0.18, -0.34, 0.22, 0.2, 0.22],
    [0.36, 0.18, -0.34, 0.22, 0.2, 0.22],
    [-0.33, -0.14, -0.37, 0.22, 0.2, 0.21],
    [0.33, -0.14, -0.37, 0.22, 0.2, 0.21],
    [0.0, 0.16, -0.47, 0.25, 0.22, 0.21],
    [0.0, -0.14, -0.47, 0.24, 0.21, 0.21],
  ];
  const lobeBaseGeo = new THREE.SphereGeometry(1, 16, 14);
  for (const [lx, ly, lz, sx, sy, sz] of lobeSpecs) {
    const lobe = new THREE.Mesh(lobeBaseGeo, pinkLobeMat);
    lobe.position.set(lx, ly, lz);
    lobe.scale.set(sx, sy, sz);
    lobe.castShadow = true;
    attachOutline(lobe, 0.02, outlines);
    brainGroup.add(lobe);
    hitTargets.push(lobe);
  }

  // 3. Expressive Cartoon Face (+Z front)
  const faceGroup = new THREE.Group();
  faceGroup.position.set(0, 0.0, 0.51);
  brainGroup.add(faceGroup);

  // Blinking squash group wrapping both eyes
  const eyeSquashGroup = new THREE.Group();
  eyeSquashGroup.position.set(0, 0.13, 0);
  faceGroup.add(eyeSquashGroup);

  function buildEye(sideSign) {
    const eye = new THREE.Group();
    eye.position.set(sideSign * 0.148, 0, sideSign === -1 ? 0.01 : 0.004);

    // Black comic eye frame slightly behind sclera
    const frameGeo = new THREE.SphereGeometry(0.155, 22, 18);
    frameGeo.scale(0.95, 1.48, 0.42);
    const frame = new THREE.Mesh(frameGeo, darkInkMat);
    frame.position.z = -0.012;
    eye.add(frame);

    const scleraGeo = new THREE.SphereGeometry(0.142, 22, 18);
    scleraGeo.scale(0.94, 1.45, 0.44);
    const sclera = new THREE.Mesh(scleraGeo, whiteEyeMat);
    eye.add(sclera);

    const pupilPivot = new THREE.Group();
    pupilPivot.position.set(sideSign === -1 ? 0.025 : -0.025, 0.015, 0.056);
    const pupilMesh = new THREE.Mesh(
      createPiePupilGeometry(0.072, 0.024),
      darkInkMat
    );
    pupilPivot.add(pupilMesh);
    eye.add(pupilPivot);

    eyeSquashGroup.add(eye);
    return pupilPivot;
  }

  const leftPupil = buildEye(-1); // viewer's left eye
  const rightPupil = buildEye(1); // viewer's right eye

  // Thick expressive eyebrows
  const leftBrow = createBrowMesh(darkInkMat, outlines);
  leftBrow.position.set(-0.16, 0.36, 0.04);
  leftBrow.rotation.z = 0.24;
  faceGroup.add(leftBrow);

  const rightBrow = createBrowMesh(darkInkMat, outlines);
  rightBrow.position.set(0.16, 0.38, 0.03);
  rightBrow.rotation.z = -0.22;
  faceGroup.add(rightBrow);

  // Grin Mouth + Upper Teeth + Sticking-out Tongue
  const mouthGroup = new THREE.Group();
  mouthGroup.position.set(0, -0.17, 0.02);
  faceGroup.add(mouthGroup);

  const mouthCavity = new THREE.Mesh(createCurvedSmileGeometry(), darkInkMat);
  mouthGroup.add(mouthCavity);

  const teeth = new THREE.Mesh(createTeethGeometry(), whiteEyeMat);
  teeth.position.set(0, 0.035, 0.015);
  mouthGroup.add(teeth);

  const tonguePivot = new THREE.Group();
  tonguePivot.position.set(-0.075, -0.065, 0.028);
  const tongueGeo = new THREE.CapsuleGeometry(0.055, 0.08, 8, 12);
  tongueGeo.scale(1.1, 0.9, 0.48);
  const tongueMesh = new THREE.Mesh(tongueGeo, tongueMat);
  tongueMesh.position.set(-0.018, -0.025, 0.015);
  tongueMesh.rotation.z = 0.55;
  tongueMesh.rotation.x = -0.35;
  attachOutline(tongueMesh, 0.012, outlines);
  tonguePivot.add(tongueMesh);

  // Delicate dark center crease on tongue
  const tongueLine = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.007, 0.05, 4, 8),
    darkInkMat
  );
  tongueLine.position.set(-0.016, -0.02, 0.042);
  tongueLine.rotation.z = 0.55;
  tongueLine.rotation.x = -0.35;
  tonguePivot.add(tongueLine);
  mouthGroup.add(tonguePivot);

  // 4. Tilted Top Pineapple Grenade Helmet + Fuse + Pull-Pin Ring
  const helmetGroup = new THREE.Group();
  helmetGroup.position.set(0.05, 0.37, 0.0);
  helmetGroup.rotation.z = -0.2; // Jaunty tilt seated snugly over eyebrows
  brainGroup.add(helmetGroup);

  const helmetRingBottom = createGrenadeBlockRing({
    radiusTop: 0.44,
    radiusBot: 0.54,
    height: 0.19,
    segments: 9,
    yellowMat: yellowVinylMat,
    darkMat: darkInkMat,
    outlines,
  });
  helmetRingBottom.position.y = 0.08;

  const helmetRingTop = createGrenadeBlockRing({
    radiusTop: 0.31,
    radiusBot: 0.42,
    height: 0.18,
    segments: 8,
    yellowMat: yellowVinylMat,
    darkMat: darkInkMat,
    outlines,
  });
  helmetRingTop.position.y = 0.27;
  helmetRingTop.rotation.y = Math.PI / 8;

  // Top beveled fuse striker cap
  const fuseShape = new THREE.Shape();
  fuseShape.moveTo(-0.18, -0.08);
  fuseShape.lineTo(0.18, -0.08);
  fuseShape.lineTo(0.16, 0.08);
  fuseShape.lineTo(-0.16, 0.08);
  fuseShape.closePath();
  const fuseGeo = new THREE.ExtrudeGeometry(fuseShape, {
    depth: 0.28,
    bevelEnabled: true,
    bevelSize: 0.022,
    bevelThickness: 0.022,
    bevelSegments: 2,
  });
  fuseGeo.center();
  const fuseMesh = new THREE.Mesh(fuseGeo, yellowVinylMat);
  fuseMesh.position.y = 0.44;
  fuseMesh.castShadow = true;
  attachOutline(fuseMesh, 0.018, outlines);

  // Side lug + Pull-Pin Ring with spring-pendulum pivot!
  const pinLug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.11, 12),
    yellowVinylMat
  );
  pinLug.rotation.z = Math.PI * 0.5;
  pinLug.position.set(0.21, 0.42, 0.11);
  attachOutline(pinLug, 0.012, outlines);

  const pullRingPivot = new THREE.Group();
  pullRingPivot.position.set(0.22, 0.42, 0.12);

  const pullRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.23, 0.036, 14, 36),
    yellowVinylMat
  );
  pullRing.position.set(0.09, -0.15, 0);
  pullRing.rotation.y = 0.2;
  pullRing.castShadow = true;
  attachOutline(pullRing, 0.015, outlines);
  pullRingPivot.add(pullRing);

  helmetGroup.add(helmetRingBottom, helmetRingTop, fuseMesh, pinLug, pullRingPivot);
  hitTargets.push(fuseMesh);

  // 5. Rubber-Hose Limbs + Cartoon Gloves + Shoes
  const leftArm = new RubberHoseLimb(0.068, darkInkMat); // Character's right arm (viewer's left, pointing up)
  const rightArm = new RubberHoseLimb(0.068, darkInkMat); // Character's left arm (viewer's right, on hip)
  const leftLeg = new RubberHoseLimb(0.075, darkInkMat);
  const rightLeg = new RubberHoseLimb(0.075, darkInkMat);

  root.add(leftArm.mesh, rightArm.mesh, leftLeg.mesh, rightLeg.mesh);

  // Hands (leftHand = viewer's left / character's right pointing glove; rightHand = viewer's right / hip glove)
  const pointingHand = createGlove(true, yellowVinylMat, darkInkMat, outlines);
  const hipHand = createGlove(false, yellowVinylMat, darkInkMat, outlines);
  root.add(pointingHand, hipHand);

  // Feet (shoes)
  const leftFoot = createCartoonShoe(yellowVinylMat, darkInkMat, outlines); // viewer's left
  const rightFoot = createCartoonShoe(yellowVinylMat, darkInkMat, outlines); // viewer's right
  root.add(leftFoot, rightFoot);

  return {
    root,
    bodyPivot,
    brainGroup,
    helmetGroup,
    pullRingPivot,
    eyeSquashGroup,
    leftPupil,
    rightPupil,
    leftBrow,
    rightBrow,
    mouthGroup,
    tonguePivot,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    pointingHand,
    hipHand,
    leftFoot,
    rightFoot,
    outlines,
    hitTargets,
  };
}
