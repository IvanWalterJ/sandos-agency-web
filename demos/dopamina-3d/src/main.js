import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

import { buildWordmark } from './scene/buildWordmark.js';
import { buildCharacter } from './scene/buildCharacter.js';
import { CharacterAnimator, DANCE_MODES } from './scene/animator.js';
import { DopamineParticles } from './scene/particles.js';
import { BeatAudio } from './scene/beatAudio.js';

function createSoftStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x887855);

  const topCard = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 10),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.38, 1.32), side: THREE.DoubleSide })
  );
  topCard.position.set(0, 10, 4);
  topCard.rotation.x = Math.PI * 0.42;
  envScene.add(topCard);

  const sideCard = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 1.05, 0.95), side: THREE.DoubleSide })
  );
  sideCard.position.set(-10, 4, 4);
  sideCard.lookAt(0, 0, 0);
  envScene.add(sideCard);

  const rt = pmrem.fromScene(envScene, 0.06);
  pmrem.dispose();
  return rt;
}

function init() {
  const stageContainer = document.getElementById('stage-container');
  const canvas = document.getElementById('scene-canvas');

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const YELLOW_BG = new THREE.Color(0xf5c525);
  const DARK_BG = new THREE.Color(0x131318);
  scene.background = YELLOW_BG.clone();

  const envRT = createSoftStudioEnv(renderer);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.45;

  const camera = new THREE.PerspectiveCamera(
    34,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0.55, 2.95, 10.6);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.target.set(0, 2.22, 0);
  controls.minDistance = 4.2;
  controls.maxDistance = 16;
  controls.maxPolarAngle = Math.PI * 0.51;
  controls.update();

  // Studio Lighting
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0xc99c18, 1.15);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.55);
  keyLight.position.set(4.5, 8.8, 6.8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 25;
  keyLight.shadow.camera.left = -5;
  keyLight.shadow.camera.right = 5;
  keyLight.shadow.camera.top = 6;
  keyLight.shadow.camera.bottom = -2;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.015;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xffffff, 0.72);
  rimLight.position.set(-5.2, 4.5, -5.0);
  scene.add(rimLight);

  // Seamless shadow-catching floor + optional dark studio spotlight disk
  const shadowFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 36),
    new THREE.ShadowMaterial({ opacity: 0.2 })
  );
  shadowFloor.rotation.x = -Math.PI / 2;
  shadowFloor.receiveShadow = true;
  scene.add(shadowFloor);

  const darkFloorMat = new THREE.MeshStandardMaterial({
    color: 0x1b1a1d,
    roughness: 0.78,
    metalness: 0.1,
  });
  const darkFloor = new THREE.Mesh(new THREE.CircleGeometry(7.5, 48), darkFloorMat);
  darkFloor.rotation.x = -Math.PI / 2;
  darkFloor.position.y = -0.004;
  darkFloor.receiveShadow = true;
  darkFloor.visible = false;
  scene.add(darkFloor);

  // Assemble Wordmark + Character standing on D O P A
  const wordmark = buildWordmark();
  scene.add(wordmark.group);

  const character = buildCharacter();
  character.root.position.set(0, wordmark.topY - 0.012, 0);
  scene.add(character.root);

  const particles = new DopamineParticles(scene);
  const beatAudio = new BeatAudio();

  const crownWorld = new THREE.Vector3();
  function fireDopamineBurst() {
    character.brainGroup.getWorldPosition(crownWorld);
    crownWorld.y += 0.48;
    particles.burst(crownWorld, 28);
  }

  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = reduceMotionQuery.matches;

  const animator = new CharacterAnimator(character, fireDopamineBurst);
  if (prefersReducedMotion) {
    animator.setMode('pose');
    animator.setPlaying(false);
  }

  // HUD Elements
  const danceTitleEl = document.getElementById('dance-title');
  const btnPlayPause = document.getElementById('btn-play-pause');
  const dancePills = Array.from(document.querySelectorAll('.dance-pill'));
  const btnOutline = document.getElementById('btn-outline');
  const btnTheme = document.getElementById('btn-theme');
  const btnCamMode = document.getElementById('btn-cam-mode');
  const btnMusic = document.getElementById('btn-music');
  const btnBurst = document.getElementById('btn-burst');

  let outlineEnabled = true;
  let darkTheme = false;
  let dynamicCam = false;
  let dynamicCamAngle = 0;

  function syncPlayUI() {
    btnPlayPause.textContent = animator.isPlaying ? 'Pausar' : 'Reproducir';
    btnPlayPause.setAttribute(
      'aria-label',
      animator.isPlaying ? 'Pausar animación del personaje' : 'Reproducir animación del personaje'
    );
  }

  function syncDanceUI(mode) {
    danceTitleEl.textContent = DANCE_MODES[mode].label;
    dancePills.forEach((pill) => {
      pill.classList.toggle('is-active', pill.dataset.dance === mode);
    });
  }

  function setDance(mode) {
    animator.setMode(mode);
    syncDanceUI(mode);
    if (!animator.isPlaying && !prefersReducedMotion) {
      animator.setPlaying(true);
      syncPlayUI();
    }
  }

  syncPlayUI();
  syncDanceUI(animator.mode);

  btnPlayPause.addEventListener('click', () => {
    animator.setPlaying(!animator.isPlaying);
    syncPlayUI();
  });

  dancePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      setDance(pill.dataset.dance);
    });
  });

  btnOutline.addEventListener('click', () => {
    outlineEnabled = !outlineEnabled;
    for (const o of character.outlines) {
      o.visible = outlineEnabled;
    }
    btnOutline.classList.toggle('is-active', outlineEnabled);
    btnOutline.setAttribute('aria-pressed', String(outlineEnabled));
  });

  btnTheme.addEventListener('click', () => {
    darkTheme = !darkTheme;
    scene.background.copy(darkTheme ? DARK_BG : YELLOW_BG);
    document.body.style.backgroundColor = darkTheme ? '#131318' : '#f5c525';
    hemiLight.groundColor.setHex(darkTheme ? 0x222028 : 0xc99c18);
    hemiLight.intensity = darkTheme ? 0.85 : 1.15;
    darkFloor.visible = darkTheme;
    shadowFloor.material.opacity = darkTheme ? 0.45 : 0.2;
    wordmark.material.color.setHex(darkTheme ? 0xf2eee6 : 0x181715);
    btnTheme.textContent = darkTheme ? 'Fondo: Oscuro' : 'Fondo: Amarillo';
    btnTheme.classList.toggle('is-active', darkTheme);
  });

  btnCamMode.addEventListener('click', () => {
    dynamicCam = !dynamicCam;
    btnCamMode.textContent = dynamicCam ? 'Cámara: Dinámica' : 'Cámara: Órbita';
    btnCamMode.classList.toggle('is-active', dynamicCam);
  });

  controls.addEventListener('start', () => {
    if (dynamicCam) {
      dynamicCam = false;
      btnCamMode.textContent = 'Cámara: Órbita';
      btnCamMode.classList.remove('is-active');
    }
  });

  btnMusic.addEventListener('click', () => {
    const active = beatAudio.toggle();
    btnMusic.classList.toggle('is-active', active);
    btnMusic.setAttribute('aria-pressed', String(active));
    if (active && !animator.isPlaying) {
      animator.setPlaying(true);
      syncPlayUI();
    }
  });

  function triggerBurstAction() {
    animator.triggerDopaminePop();
    fireDopamineBurst();
  }

  btnBurst.addEventListener('click', triggerBurstAction);

  // Keyboard shortcuts
  const danceOrder = ['groove', 'disco', 'jump', 'shuffle', 'pose'];
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      animator.setPlaying(!animator.isPlaying);
      syncPlayUI();
    } else if (e.key >= '1' && e.key <= '5') {
      setDance(danceOrder[Number(e.key) - 1]);
    } else if (e.key === 'b' || e.key === 'B') {
      triggerBurstAction();
    }
  });

  // Pointer eye-tracking + click-to-pop raycast
  const raycaster = new THREE.Raycaster();
  const pointerDownPos = new THREE.Vector2();
  const pointerNDC = new THREE.Vector2();

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    animator.pointerNDC.copy(pointerNDC);
  });

  canvas.addEventListener('pointerdown', (e) => {
    pointerDownPos.set(e.clientX, e.clientY);
  });

  canvas.addEventListener('pointerup', (e) => {
    const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (moved > 6) return;
    const rect = canvas.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(character.hitTargets, false);
    if (hits.length > 0) {
      triggerBurstAction();
    }
  });

  reduceMotionQuery.addEventListener('change', (e) => {
    prefersReducedMotion = e.matches;
    if (prefersReducedMotion) {
      animator.setPlaying(false);
      beatAudio.stop();
      btnMusic.classList.remove('is-active');
      btnMusic.setAttribute('aria-pressed', 'false');
      syncPlayUI();
    }
  });

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
  });

  // Efficient Background Processing: pause render loop when off-screen or hidden
  let rafId = null;
  let isOffScreen = false;
  let isTabHidden = document.hidden;
  let lastTime = performance.now();
  const dynCamTarget = new THREE.Vector3();

  function renderFrame(now) {
    if (isOffScreen || isTabHidden) {
      rafId = null;
      return;
    }

    const rawDt = Number.isFinite(now) ? (now - lastTime) * 0.001 : 0.016;
    const dt = Math.max(0, Math.min(rawDt, 0.05));
    lastTime = now;

    const allowMotion = !prefersReducedMotion;
    animator.update(dt, allowMotion);
    particles.update(dt);
    beatAudio.update(animator.getBeatPhase(), animator.isPlaying && allowMotion);

    if (dynamicCam && allowMotion && animator.isPlaying) {
      dynamicCamAngle += dt * 0.65;
      dynCamTarget.set(
        Math.sin(dynamicCamAngle) * 3.1,
        2.95 + Math.sin(dynamicCamAngle * 2) * 0.32,
        10.2 + Math.cos(dynamicCamAngle) * 0.6
      );
      const camDamp = 1 - Math.exp(-dt * 3.0);
      camera.position.lerp(dynCamTarget, camDamp);
    }

    controls.update();
    renderer.render(scene, camera);

    rafId = requestAnimationFrame(renderFrame);
  }

  function startLoop() {
    if (rafId !== null || isOffScreen || isTabHidden) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(renderFrame);
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  stageContainer.addEventListener('contentvisibilityautostatechange', (event) => {
    isOffScreen = event.skipped;
    if (isOffScreen) stopLoop();
    else startLoop();
  });

  if (!('contentVisibility' in document.documentElement.style)) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isOffScreen = !entry.isIntersecting;
          if (isOffScreen) stopLoop();
          else startLoop();
        });
      },
      { rootMargin: '200px' }
    );
    observer.observe(stageContainer);
  }

  document.addEventListener('visibilitychange', () => {
    isTabHidden = document.hidden;
    if (isTabHidden) stopLoop();
    else startLoop();
  });

  // Render first frame cleanly, then start loop
  animator.update(0.016, !prefersReducedMotion);
  renderer.render(scene, camera);
  startLoop();
}

init();
