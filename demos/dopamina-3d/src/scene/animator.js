import * as THREE from 'three';

export const DANCE_MODES = {
  groove: { label: '01 · Groove & Bounce' },
  disco: { label: '02 · Disco Fever' },
  jump: { label: '03 · Salto 360°' },
  shuffle: { label: '04 · Shuffle & Flow' },
  pose: { label: '05 · Pose Original' },
};

/**
 * Procedural 118 BPM character dance choreographer + secondary spring-pendulum physics,
 * eye tracking, periodic blinking, and interactive dopamine burst reactions.
 */
export class CharacterAnimator {
  constructor(rig, onJumpApexBurst = null) {
    this.rig = rig;
    this.onJumpApexBurst = onJumpApexBurst;

    this.mode = 'groove';
    this.isPlaying = true;
    this.time = 0;
    this.bpm = 118;

    // Smoothed rig pose state (prevents pops when switching dances)
    this.state = {
      spinY: 0,
      bodyX: 0,
      bodyY: 0.72,
      bodyZ: 0,
      bodyRotX: 0,
      bodyRotY: 0,
      bodyRotZ: 0,
      squashY: 1,
      headTiltZ: 0,
      headNodX: 0,
      headYawY: 0,
      helmetPop: 0,
      helmetTilt: -0.22,
      leftHandPos: new THREE.Vector3(-0.92, 0.96, 0.12),
      rightHandPos: new THREE.Vector3(0.84, 0.6, 0.08),
      leftHandRot: new THREE.Euler(0, 0, 0.18),
      rightHandRot: new THREE.Euler(0, 0, -2.1),
      leftFootPos: new THREE.Vector3(-0.34, 0, 0.06),
      rightFootPos: new THREE.Vector3(0.32, 0, -0.02),
      leftFootRot: new THREE.Euler(0, 0.25, 0),
      rightFootRot: new THREE.Euler(0, -0.25, 0),
    };

    // Secondary physics state for grenade pull-pin ring
    this.ringAngleZ = 0;
    this.ringVelZ = 0;
    this.ringAngleX = 0;
    this.ringVelX = 0;
    this.prevBodyX = 0;
    this.prevBodyY = 0.72;
    this.prevRotY = 0;

    // Eye tracking & blinking
    this.pointerNDC = new THREE.Vector2(0, 0);
    this.blinkTimer = 2.4;
    this.blinkProgress = 0; // 0 = open, >0 = blinking
    this.popTimer = 0;
    this.jumpApexFired = false;

    // Scratch vectors (zero GC allocations per frame)
    this._sL = new THREE.Vector3();
    this._sR = new THREE.Vector3();
    this._hL = new THREE.Vector3();
    this._hR = new THREE.Vector3();
    this._armCtrlL = new THREE.Vector3();
    this._armCtrlR = new THREE.Vector3();
    this._legCtrlL = new THREE.Vector3();
    this._legCtrlR = new THREE.Vector3();
    this._legEndL = new THREE.Vector3();
    this._legEndR = new THREE.Vector3();
    this._worldTmp = new THREE.Vector3();
    this._upVec = new THREE.Vector3(0, 1, 0);
    this._dirVec = new THREE.Vector3();
    this._targetLeftHand = new THREE.Vector3();
    this._targetRightHand = new THREE.Vector3();
    this._targetLeftFoot = new THREE.Vector3();
    this._targetRightFoot = new THREE.Vector3();
    this._targetLeftHandRot = new THREE.Euler();
    this._targetRightHandRot = new THREE.Euler();
    this._targetLeftFootRot = new THREE.Euler();
    this._targetRightFootRot = new THREE.Euler();
  }

  setMode(mode) {
    if (DANCE_MODES[mode]) {
      this.mode = mode;
      this.jumpApexFired = false;
    }
  }

  setPlaying(playing) {
    this.isPlaying = playing;
  }

  triggerDopaminePop() {
    this.popTimer = 0.75;
    this.ringVelZ += 9.5;
    this.ringVelX += 6.0;
  }

  getBeatPhase() {
    return this.time * (this.bpm / 60);
  }

  update(dt, allowMotion = true) {
    const clampedDt = Number.isFinite(dt) ? Math.max(0, Math.min(dt, 0.05)) : 0.016;

    if (this.isPlaying && allowMotion) {
      this.time += clampedDt;
    }
    if (this.popTimer > 0) {
      this.popTimer = Math.max(0, this.popTimer - clampedDt);
    }

    const beat = this.getBeatPhase();
    const tau = beat * Math.PI * 2;
    const halfTau = beat * Math.PI; // half-speed for alternating steps

    // Target pose variables
    let tSpinY = 0;
    let tBodyX = 0;
    let tBodyY = 0.72;
    let tBodyZ = 0;
    let tBodyRotX = 0;
    let tBodyRotY = 0;
    let tBodyRotZ = 0;
    let tSquashY = 1;
    let tHeadTiltZ = 0;
    let tHeadNodX = 0;
    let tHeadYawY = 0;
    let tHelmetPop = 0;
    let tHelmetTilt = -0.22;

    if (this.mode === 'groove') {
      // Bouncy 118 BPM groove + hip sway + pumping pointing finger
      const bounce = Math.abs(Math.sin(beat * Math.PI));
      const sway = Math.sin(halfTau);
      tBodyX = sway * 0.14;
      tBodyY = 0.67 + bounce * 0.13;
      tBodyRotZ = sway * 0.1;
      tBodyRotY = Math.sin(halfTau) * 0.18;
      tSquashY = 0.94 + bounce * 0.09;

      tHeadTiltZ = -sway * 0.13;
      tHeadNodX = Math.sin(tau) * 0.1;
      tHeadYawY = -sway * 0.12;
      tHelmetPop = Math.max(0, Math.sin(tau - 0.5)) * 0.045;
      tHelmetTilt = -0.22 + sway * 0.06;

      // Right hand (viewer's left) pumps upward to the beat
      this._targetLeftHand.set(-0.92 + sway * 0.1, 1.02 + bounce * 0.28, 0.14);
      this._targetLeftHandRot.set(0, 0.12, 0.22 - sway * 0.2);

      // Left hand (viewer's right) bounces off hip / snaps
      this._targetRightHand.set(0.84 + sway * 0.08, 0.62 + bounce * 0.12, 0.12);
      this._targetRightHandRot.set(0.15, -0.2, -2.0 + Math.sin(tau) * 0.25);

      // Alternating toe/foot taps on D O P A
      const tapL = Math.max(0, Math.sin(halfTau));
      const tapR = Math.max(0, -Math.sin(halfTau));
      this._targetLeftFoot.set(-0.35 + sway * 0.04, tapL * 0.075, 0.08);
      this._targetRightFoot.set(0.35 + sway * 0.04, tapR * 0.075, -0.02);
      this._targetLeftFootRot.set(-tapL * 0.25, 0.26, 0);
      this._targetRightFootRot.set(-tapR * 0.25, -0.24, 0);
    } else if (this.mode === 'disco') {
      // Sweeping diagonal Saturday Night Fever finger point!
      const swing = Math.sin(halfTau);
      const pulse = Math.abs(Math.sin(tau));
      tBodyX = swing * 0.18;
      tBodyY = 0.68 + pulse * 0.12;
      tBodyRotY = swing * 0.42;
      tBodyRotZ = swing * 0.16;
      tBodyRotX = 0.06;
      tSquashY = 0.95 + pulse * 0.08;

      tHeadTiltZ = -swing * 0.16;
      tHeadYawY = -swing * 0.18;
      tHeadNodX = Math.cos(tau) * 0.08;
      tHelmetPop = pulse * 0.05;
      tHelmetTilt = -0.22 + swing * 0.1;

      // Sweeping high-diagonal finger point across chest!
      const pointHigh = (swing + 1) * 0.5;
      this._targetLeftHand.set(
        THREE.MathUtils.lerp(-0.98, 0.35, 1 - pointHigh),
        THREE.MathUtils.lerp(0.62, 1.48, pointHigh),
        0.24
      );
      this._targetLeftHandRot.set(0.1, 0, THREE.MathUtils.lerp(-0.35, 0.42, pointHigh));

      this._targetRightHand.set(0.84, 0.58 + (1 - pointHigh) * 0.22, 0.08);
      this._targetRightHandRot.set(0, 0, -2.05 + swing * 0.35);

      const stepL = Math.max(0, swing) * 0.11;
      const stepR = Math.max(0, -swing) * 0.11;
      this._targetLeftFoot.set(-0.38, stepL, 0.09);
      this._targetRightFoot.set(0.38, stepR, -0.03);
      this._targetLeftFootRot.set(-stepL * 1.4, 0.32, 0);
      this._targetRightFootRot.set(-stepR * 1.4, -0.32, 0);
    } else if (this.mode === 'jump') {
      // 4-beat cycle: crouch -> explosive 360 mid-air spin -> lid pop -> bouncy landing
      const cycle = ((beat % 4) + 4) % 4;
      const p = cycle / 4; // 0..1

      if (p < 0.22) {
        // Anticipation crouch
        const c = Math.sin((p / 0.22) * Math.PI * 0.5);
        tBodyY = 0.72 - c * 0.22;
        tSquashY = 1 - c * 0.2;
        tBodyRotX = c * 0.18;
        this._targetLeftHand.set(-0.85, 0.75 - c * 0.2, 0.18);
        this._targetRightHand.set(0.85, 0.55 - c * 0.15, 0.12);
        this._targetLeftHandRot.set(0, 0, 0.45);
        this._targetRightHandRot.set(0, 0, -2.35);
        this._targetLeftFoot.set(-0.36, 0, 0.08);
        this._targetRightFoot.set(0.36, 0, -0.02);
        this._targetLeftFootRot.set(0, 0.3, 0);
        this._targetRightFootRot.set(0, -0.3, 0);
        this.jumpApexFired = false;
      } else if (p < 0.72) {
        // Airborne 360 spin + lid pop!
        const air = (p - 0.22) / 0.5; // 0..1
        const arc = Math.sin(air * Math.PI);
        tBodyY = 0.72 + arc * 1.05;
        tSpinY = air * Math.PI * 2;
        tSquashY = 1 + (1 - Math.abs(air - 0.5) * 2) * 0.12;
        tHelmetPop = arc * 0.28;
        tHelmetTilt = -0.22 - arc * 0.18;

        if (air > 0.45 && !this.jumpApexFired) {
          this.jumpApexFired = true;
          this.onJumpApexBurst?.();
        }

        // Star celebratory arms in air
        this._targetLeftHand.set(-0.98, 1.35 + arc * 0.75, 0.15);
        this._targetRightHand.set(0.95, 1.15 + arc * 0.65, 0.12);
        this._targetLeftHandRot.set(0, 0, 0.42);
        this._targetRightHandRot.set(0, 0, -0.55);

        // Kicked cartoon feet in mid-air
        this._targetLeftFoot.set(-0.42, arc * 0.78, 0.16);
        this._targetRightFoot.set(0.42, arc * 0.68, -0.08);
        this._targetLeftFootRot.set(0.45 * arc, 0.28, 0);
        this._targetRightFootRot.set(0.35 * arc, -0.28, 0);
      } else {
        // Elastic landing recovery
        const land = (p - 0.72) / 0.28;
        const rebound = Math.sin(land * Math.PI);
        tBodyY = 0.72 - rebound * 0.15;
        tSquashY = 1 - rebound * 0.14;
        tSpinY = Math.PI * 2;
        this._targetLeftHand.set(-0.92, 0.96 - rebound * 0.15, 0.14);
        this._targetRightHand.set(0.84, 0.62 - rebound * 0.1, 0.1);
        this._targetLeftHandRot.set(0, 0, 0.18);
        this._targetRightHandRot.set(0, 0, -2.05);
        this._targetLeftFoot.set(-0.35, 0, 0.08);
        this._targetRightFoot.set(0.35, 0, -0.02);
        this._targetLeftFootRot.set(0, 0.26, 0);
        this._targetRightFootRot.set(0, -0.26, 0);
      }
    } else if (this.mode === 'shuffle') {
      // Smooth lateral footwork across D O P A + shoulder roll
      const glide = Math.sin(beat * Math.PI * 0.5);
      const stepFreq = Math.abs(Math.sin(beat * Math.PI));
      tBodyX = glide * 0.55;
      tBodyY = 0.68 + stepFreq * 0.1;
      tBodyRotZ = -Math.cos(beat * Math.PI * 0.5) * 0.12;
      tBodyRotY = glide * 0.22;
      tHeadTiltZ = Math.cos(beat * Math.PI * 0.5) * 0.14;
      tHeadNodX = Math.sin(tau) * 0.09;
      tHelmetPop = stepFreq * 0.035;

      this._targetLeftHand.set(tBodyX - 0.9, 1.0 + stepFreq * 0.18, 0.16);
      this._targetLeftHandRot.set(0, 0, 0.18 + Math.sin(tau) * 0.2);
      this._targetRightHand.set(tBodyX + 0.86, 0.72 + Math.cos(tau) * 0.16, 0.14);
      this._targetRightHandRot.set(0.2, 0, -1.75 + Math.sin(tau) * 0.35);

      const liftL = Math.max(0, Math.sin(tau));
      const liftR = Math.max(0, -Math.sin(tau));
      this._targetLeftFoot.set(tBodyX - 0.32, liftL * 0.14, 0.08);
      this._targetRightFoot.set(tBodyX + 0.32, liftR * 0.14, -0.02);
      this._targetLeftFootRot.set(-liftL * 0.28, 0.22, 0);
      this._targetRightFootRot.set(-liftR * 0.28, -0.22, 0);
    } else {
      // 05 · Pose Original (faithful silhouette + subtle alive breathing)
      const breath = allowMotion ? Math.sin(this.time * 2.2) * 0.018 : 0;
      tBodyY = 0.72 + breath;
      tBodyRotZ = 0.03;
      tHeadTiltZ = 0.04;
      tHelmetTilt = -0.22;

      this._targetLeftHand.set(-0.92, 0.96 + breath, 0.12);
      this._targetLeftHandRot.set(0, 0.08, 0.18);

      // Left hand (viewer's right) resting sassy on hip
      this._targetRightHand.set(0.67, 0.62 + breath, 0.04);
      this._targetRightHandRot.set(0, 0, -2.25);

      this._targetLeftFoot.set(-0.34, 0, 0.08);
      this._targetRightFoot.set(0.32, 0, -0.02);
      this._targetLeftFootRot.set(0, 0.28, 0);
      this._targetRightFootRot.set(0, -0.24, 0);
    }

    // Add interactive Dopamine Pop overlay reaction!
    if (this.popTimer > 0) {
      const pt = 1 - this.popTimer / 0.75; // 0..1
      const burstWave = Math.sin(pt * Math.PI);
      tBodyY += burstWave * 0.38;
      tHelmetPop += burstWave * 0.34;
      tSquashY += Math.sin(pt * Math.PI * 2) * 0.14;
      tHeadTiltZ += Math.sin(pt * Math.PI * 4) * 0.16 * (1 - pt);
    }

    // Smoothly damp state toward target pose
    const k = 1 - Math.exp(-clampedDt * 13);
    const s = this.state;

    // Handle 360° wrap cleanly on landing or leaving jump mode
    if (s.spinY > Math.PI * 1.85 && tSpinY < 0.2) {
      s.spinY -= Math.PI * 2;
    }
    s.spinY = THREE.MathUtils.lerp(s.spinY, tSpinY, k);

    s.bodyX = THREE.MathUtils.lerp(s.bodyX, tBodyX, k);
    s.bodyY = THREE.MathUtils.lerp(s.bodyY, tBodyY, k);
    s.bodyZ = THREE.MathUtils.lerp(s.bodyZ, tBodyZ, k);
    s.bodyRotX = THREE.MathUtils.lerp(s.bodyRotX, tBodyRotX, k);
    s.bodyRotY = THREE.MathUtils.lerp(s.bodyRotY, tBodyRotY, k);
    s.bodyRotZ = THREE.MathUtils.lerp(s.bodyRotZ, tBodyRotZ, k);
    s.squashY = THREE.MathUtils.lerp(s.squashY, tSquashY, k);
    s.headTiltZ = THREE.MathUtils.lerp(s.headTiltZ, tHeadTiltZ, k);
    s.headNodX = THREE.MathUtils.lerp(s.headNodX, tHeadNodX, k);
    s.headYawY = THREE.MathUtils.lerp(s.headYawY, tHeadYawY, k);
    s.helmetPop = THREE.MathUtils.lerp(s.helmetPop, tHelmetPop, k);
    s.helmetTilt = THREE.MathUtils.lerp(s.helmetTilt, tHelmetTilt, k);

    s.leftHandPos.lerp(this._targetLeftHand, k);
    s.rightHandPos.lerp(this._targetRightHand, k);
    s.leftFootPos.lerp(this._targetLeftFoot, k);
    s.rightFootPos.lerp(this._targetRightFoot, k);

    s.leftHandRot.x = THREE.MathUtils.lerp(s.leftHandRot.x, this._targetLeftHandRot.x, k);
    s.leftHandRot.y = THREE.MathUtils.lerp(s.leftHandRot.y, this._targetLeftHandRot.y, k);
    s.leftHandRot.z = THREE.MathUtils.lerp(s.leftHandRot.z, this._targetLeftHandRot.z, k);

    s.rightHandRot.x = THREE.MathUtils.lerp(s.rightHandRot.x, this._targetRightHandRot.x, k);
    s.rightHandRot.y = THREE.MathUtils.lerp(s.rightHandRot.y, this._targetRightHandRot.y, k);
    s.rightHandRot.z = THREE.MathUtils.lerp(s.rightHandRot.z, this._targetRightHandRot.z, k);

    s.leftFootRot.x = THREE.MathUtils.lerp(s.leftFootRot.x, this._targetLeftFootRot.x, k);
    s.leftFootRot.y = THREE.MathUtils.lerp(s.leftFootRot.y, this._targetLeftFootRot.y, k);
    s.leftFootRot.z = THREE.MathUtils.lerp(s.leftFootRot.z, this._targetLeftFootRot.z, k);

    s.rightFootRot.x = THREE.MathUtils.lerp(s.rightFootRot.x, this._targetRightFootRot.x, k);
    s.rightFootRot.y = THREE.MathUtils.lerp(s.rightFootRot.y, this._targetRightFootRot.y, k);
    s.rightFootRot.z = THREE.MathUtils.lerp(s.rightFootRot.z, this._targetRightFootRot.z, k);

    // Apply transforms to rig
    const {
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
      tonguePivot,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
      pointingHand,
      hipHand,
      leftFoot,
      rightFoot,
    } = this.rig;

    const invSquashXZ = 1 / Math.sqrt(Math.max(0.65, s.squashY));
    root.rotation.y = s.spinY;
    bodyPivot.position.set(s.bodyX, s.bodyY, s.bodyZ);
    bodyPivot.rotation.set(s.bodyRotX, s.bodyRotY, s.bodyRotZ);
    bodyPivot.scale.set(invSquashXZ, s.squashY, invSquashXZ);

    brainGroup.rotation.set(s.headNodX, s.headYawY, s.headTiltZ);
    helmetGroup.position.y = 0.37 + s.helmetPop;
    helmetGroup.rotation.z = s.helmetTilt;

    // Tongue playful wag & expressive brow bounce
    if (allowMotion) {
      const wag = this.isPlaying ? Math.sin(tau) * 0.14 : 0;
      tonguePivot.rotation.z = wag;
      leftBrow.position.y = 0.36 + (this.isPlaying ? Math.abs(Math.sin(tau)) * 0.028 : 0);
      rightBrow.position.y = 0.38 + (this.isPlaying ? Math.abs(Math.cos(tau)) * 0.028 : 0);
    }

    // Periodic blinking (safe even when paused, disabled only under reduced motion)
    if (allowMotion) {
      this.blinkTimer -= clampedDt;
      if (this.blinkTimer <= 0 && this.blinkProgress <= 0) {
        this.blinkProgress = 0.14;
        this.blinkTimer = 2.5 + Math.random() * 2.2;
      }
      if (this.blinkProgress > 0) {
        this.blinkProgress = Math.max(0, this.blinkProgress - clampedDt);
        const b = Math.sin((this.blinkProgress / 0.14) * Math.PI);
        eyeSquashGroup.scale.y = Math.max(0.08, 1 - b * 0.92);
      } else {
        eyeSquashGroup.scale.y = 1;
      }
    } else {
      eyeSquashGroup.scale.y = 1;
    }

    // Cursor pupil tracking
    const targetPX = THREE.MathUtils.clamp(this.pointerNDC.x * 0.032, -0.032, 0.032);
    const targetPY = THREE.MathUtils.clamp(this.pointerNDC.y * 0.038, -0.035, 0.035);
    leftPupil.position.x = THREE.MathUtils.lerp(leftPupil.position.x, 0.025 + targetPX, k);
    leftPupil.position.y = THREE.MathUtils.lerp(leftPupil.position.y, 0.015 + targetPY, k);
    rightPupil.position.x = THREE.MathUtils.lerp(rightPupil.position.x, -0.025 + targetPX, k);
    rightPupil.position.y = THREE.MathUtils.lerp(rightPupil.position.y, 0.015 + targetPY, k);

    // Secondary spring-pendulum physics on the grenade pull-pin ring!
    const dx = (s.bodyX - this.prevBodyX) / Math.max(clampedDt, 0.008);
    const dy = (s.bodyY - this.prevBodyY) / Math.max(clampedDt, 0.008);
    const dYaw = (s.bodyRotY - this.prevRotY) / Math.max(clampedDt, 0.008);
    this.prevBodyX = s.bodyX;
    this.prevBodyY = s.bodyY;
    this.prevRotY = s.bodyRotY;

    if (allowMotion) {
      const springK = 54;
      const damping = 6.2;
      const accelZ = -springK * (this.ringAngleZ + s.headTiltZ * 0.7) - damping * this.ringVelZ - dx * 2.2 + dYaw * 1.4;
      const accelX = -springK * this.ringAngleX - damping * this.ringVelX - dy * 1.8;
      this.ringVelZ += accelZ * clampedDt;
      this.ringVelX += accelX * clampedDt;
      this.ringAngleZ = THREE.MathUtils.clamp(this.ringAngleZ + this.ringVelZ * clampedDt, -0.85, 0.85);
      this.ringAngleX = THREE.MathUtils.clamp(this.ringAngleX + this.ringVelX * clampedDt, -0.65, 0.65);
    }
    pullRingPivot.rotation.set(this.ringAngleX, 0, this.ringAngleZ);

    // Update hands & feet transforms
    pointingHand.position.copy(s.leftHandPos);
    pointingHand.rotation.copy(s.leftHandRot);
    hipHand.position.copy(s.rightHandPos);
    hipHand.rotation.copy(s.rightHandRot);

    leftFoot.position.copy(s.leftFootPos);
    leftFoot.rotation.copy(s.leftFootRot);
    rightFoot.position.copy(s.rightFootPos);
    rightFoot.rotation.copy(s.rightFootRot);

    // Update matrices so rubber-hose limbs lock into body sockets cleanly!
    root.updateMatrixWorld(true);

    // Compute shoulder & hip socket anchors in character.root local space
    this._worldTmp.set(-0.46, 0.2, 0.02);
    bodyPivot.localToWorld(this._worldTmp);
    root.worldToLocal(this._sL.copy(this._worldTmp));

    this._worldTmp.set(0.46, 0.2, 0.02);
    bodyPivot.localToWorld(this._worldTmp);
    root.worldToLocal(this._sR.copy(this._worldTmp));

    this._worldTmp.set(-0.24, -0.22, 0.01);
    bodyPivot.localToWorld(this._worldTmp);
    root.worldToLocal(this._hL.copy(this._worldTmp));

    this._worldTmp.set(0.24, -0.22, 0.01);
    bodyPivot.localToWorld(this._worldTmp);
    root.worldToLocal(this._hR.copy(this._worldTmp));

    // Arm Bezier elbow control points rotated with torso yaw so 360° spins bend naturally
    const cosY = Math.cos(s.bodyRotY);
    const sinY = Math.sin(s.bodyRotY);

    this._armCtrlL.lerpVectors(this._sL, s.leftHandPos, 0.48);
    this._armCtrlL.x += -0.36 * cosY;
    this._armCtrlL.z += 0.36 * sinY;
    this._armCtrlL.y -= 0.16;

    this._armCtrlR.lerpVectors(this._sR, s.rightHandPos, 0.48);
    this._armCtrlR.x += 0.4 * cosY;
    this._armCtrlR.z += -0.4 * sinY;
    this._armCtrlR.y += 0.05;

    leftArm.update(this._sL, this._armCtrlL, s.leftHandPos);
    rightArm.update(this._sR, this._armCtrlR, s.rightHandPos);

    // Leg Bezier knee control points (planted into ankle cuff at y + 0.21)
    this._legEndL.set(s.leftFootPos.x, s.leftFootPos.y + 0.21, s.leftFootPos.z - 0.01);
    this._legEndR.set(s.rightFootPos.x, s.rightFootPos.y + 0.21, s.rightFootPos.z - 0.01);

    this._legCtrlL.lerpVectors(this._hL, this._legEndL, 0.5);
    this._legCtrlL.x += -0.15 * cosY + 0.16 * sinY;
    this._legCtrlL.z += 0.15 * sinY + 0.16 * cosY;

    this._legCtrlR.lerpVectors(this._hR, this._legEndR, 0.5);
    this._legCtrlR.x += 0.15 * cosY + 0.14 * sinY;
    this._legCtrlR.z += -0.15 * sinY + 0.14 * cosY;

    leftLeg.update(this._hL, this._legCtrlL, this._legEndL);
    rightLeg.update(this._hR, this._legCtrlR, this._legEndR);
  }
}
