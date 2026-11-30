/* ==========================================================================
   FoGGy // STORE — Interactive 3D Boxy T-Shirt Hero (Three.js)
   - Sculpted heavyweight boxy oversized tee matching FoGGy mockup
   - Exact #FEED01 FoGGy chest symbol + subtle #BALCONYBOY back mark
   - Slow ambient rotation + scroll-reactive speed & direction reversal
   - Interactive drag-to-rotate + subtle cursor parallax
   ========================================================================== */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const FOGGY_SYMBOL_PATH =
  'M0,108.86l54.6,54.43H0v217.71h54.6v-217.71l54.6,54.43h109.29v-54.43H54.6V54.43h436.8v108.86h-163.89v54.43h109.29l54.6-54.43v217.71h54.6v-217.71h-54.6l54.6-54.43v-54.43L491.4,0H54.6L0,54.43v54.43Z';

function createCottonTextures() {
  // 1. High-res Albedo Texture (2048x1024: front centered at u=0.25, back centered at u=0.75)
  const w = 2048;
  const h = 1024;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = w;
  albedoCanvas.height = h;
  const ctx = albedoCanvas.getContext('2d');

  // Deep heavyweight charcoal-black cotton base
  ctx.fillStyle = '#181819';
  ctx.fillRect(0, 0, w, h);

  // Fine vertical cotton knit weave micro-texture
  for (let x = 0; x < w; x += 3) {
    const shade = 21 + ((x * 17) % 8);
    ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade + 1}, 0.55)`;
    ctx.fillRect(x, 0, 1, h);
  }
  for (let y = 0; y < h; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.014)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(0, y, w, 1);
  }

  // Subtle fabric ambient occlusion near collar, sides, and hem
  const topGrad = ctx.createLinearGradient(0, 0, 0, 210);
  topGrad.addColorStop(0, 'rgba(0,0,0,0.34)');
  topGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, w, 210);

  const botGrad = ctx.createLinearGradient(0, h - 140, 0, h);
  botGrad.addColorStop(0, 'rgba(0,0,0,0)');
  botGrad.addColorStop(1, 'rgba(0,0,0,0.38)');
  ctx.fillStyle = botGrad;
  ctx.fillRect(0, h - 140, w, 140);

  // Subtle twin-needle bottom hem stitch line
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 5]);
  ctx.beginPath();
  ctx.moveTo(0, h - 26);
  ctx.lineTo(w, h - 26);
  ctx.moveTo(0, h - 34);
  ctx.lineTo(w, h - 34);
  ctx.stroke();
  ctx.setLineDash([]);

  // Front chest print: Exact FoGGy yellow emblem (#feed01) centered on front (x = w * 0.25)
  const symbolPath = new Path2D(FOGGY_SYMBOL_PATH);
  ctx.save();
  const frontScale = 0.255;
  const frontSymW = 546 * frontScale;
  const frontSymH = 381 * frontScale;
  const frontCx = w * 0.25;
  const frontCy = h * 0.305;
  ctx.translate(frontCx - frontSymW / 2, frontCy - frontSymH / 2);
  ctx.scale(frontScale, frontScale);
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#feed01';
  ctx.fill(symbolPath);
  ctx.restore();

  // Subtle cotton screenprint texture overlay over the front logo so it sits in the fabric
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = 'rgba(0,0,0,0.045)';
  for (let x = frontCx - 95; x < frontCx + 95; x += 3) {
    ctx.fillRect(x, frontCy - 70, 1, 140);
  }
  ctx.restore();

  // Back print (x = w * 0.75): Minimalist upper-back FoGGy technical mark + small emblem
  const backCx = w * 0.75;
  ctx.save();
  const backScale = 0.13;
  const backSymW = 546 * backScale;
  ctx.translate(backCx - backSymW / 2, h * 0.19);
  ctx.scale(backScale, backScale);
  ctx.fillStyle = '#feed01';
  ctx.fill(symbolPath);
  ctx.restore();

  ctx.save();
  ctx.fillStyle = 'rgba(254, 237, 1, 0.9)';
  ctx.font = '700 26px "Space Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('FOGGY // #BALCONYBOY', backCx, h * 0.315);
  ctx.fillStyle = 'rgba(240, 240, 240, 0.38)';
  ctx.font = '400 17px "Space Mono", monospace';
  ctx.fillText('DROP 01  ·  280 GSM HEAVY COTTON  ·  WARSAW', backCx, h * 0.352);
  ctx.restore();

  // 2. Bump Map (micro cotton knit grain + subtle vertical fabric drape)
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bctx = bumpCanvas.getContext('2d');
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 2) {
    const v = 116 + ((x * 29) % 24);
    bctx.fillStyle = `rgb(${v},${v},${v})`;
    bctx.fillRect(x, 0, 1, 512);
  }
  for (let y = 0; y < 512; y += 3) {
    bctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.09)';
    bctx.fillRect(0, y, 512, 1);
  }

  // 3. Ribbed Collar Bump Map
  const ribCanvas = document.createElement('canvas');
  ribCanvas.width = 512;
  ribCanvas.height = 128;
  const rctx = ribCanvas.getContext('2d');
  for (let x = 0; x < 512; x += 4) {
    rctx.fillStyle = x % 8 === 0 ? '#dcdcdc' : '#4a4a4a';
    rctx.fillRect(x, 0, 4, 128);
  }

  const albedoTex = new THREE.CanvasTexture(albedoCanvas);
  albedoTex.colorSpace = THREE.SRGBColorSpace;
  albedoTex.anisotropy = 8;

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(5, 5);

  const ribBumpTex = new THREE.CanvasTexture(ribCanvas);
  ribBumpTex.wrapS = THREE.RepeatWrapping;
  ribBumpTex.wrapT = THREE.RepeatWrapping;
  ribBumpTex.repeat.set(16, 1);

  return { albedoTex, bumpTex, ribBumpTex };
}

function buildTorsoGeometry() {
  const segU = 96;
  const segV = 64;
  const positions = [];
  const uvs = [];
  const indices = [];

  const H_BOT = -1.16;
  const H_TOP = 1.04;

  // Superellipse helper for flat boxy garment cross-section
  function superCos(a, p) {
    const c = Math.cos(a);
    return Math.sign(c) * Math.pow(Math.abs(c), p);
  }
  function superSin(a, p) {
    const s = Math.sin(a);
    return Math.sign(s) * Math.pow(Math.abs(s), p);
  }

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV; // 0 = bottom hem, 1 = collar/shoulder top

    // Boxy oversized width profile (slight taper at top shoulder slope)
    let rx = 0.77 + 0.08 * Math.sin(v * Math.PI * 0.72);
    let rz = 0.255 + 0.055 * Math.sin(v * Math.PI * 0.85);
    let p = 0.82; // <1 gives boxy rounded-rectangle cross-section

    if (v > 0.78) {
      // Shoulder slope narrowing smoothly into neckline opening
      const t = (v - 0.78) / 0.22;
      const ease = t * t * (3 - 2 * t);
      rx = THREE.MathUtils.lerp(rx, 0.34, ease);
      rz = THREE.MathUtils.lerp(rz, 0.21, ease);
      p = THREE.MathUtils.lerp(0.82, 0.96, ease);
    }

    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU; // 0..1 around torso; front center = 0.25, back center = 0.75
      // Angle: u=0.25 -> theta=0 (+Z front), u=0.75 -> theta=PI (-Z back)
      const theta = (u - 0.25) * Math.PI * 2;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      let x = superSin(theta, p) * rx;
      let z = superCos(theta, p) * rz;

      // Base vertical coordinate
      let y = THREE.MathUtils.lerp(H_BOT, H_TOP, v);

      // Natural shoulder slope + crew neck front dip
      if (v > 0.74) {
        const s = (v - 0.74) / 0.26;
        const easeS = s * s;
        // Outer shoulders slope gently down
        const sideFactor = Math.abs(sinT);
        y -= sideFactor * 0.14 * easeS;
        // Front crew-neck scoop dips lower than back neckline
        const frontFactor = Math.max(0, cosT);
        y -= Math.pow(frontFactor, 1.5) * 0.145 * easeS;
        // Slight back neck dip
        const backFactor = Math.max(0, -cosT);
        y -= Math.pow(backFactor, 2.0) * 0.025 * easeS;
      }

      // Subtle chest contour & natural heavyweight cotton folds
      const chestBulge = Math.exp(-Math.pow((v - 0.62) / 0.22, 2)) * Math.max(0, cosT) * 0.032;
      const foldWave =
        (Math.sin(theta * 5 + 0.6) * 0.011 + Math.sin(theta * 9 - 1.1) * 0.005) *
        (1 - v * 0.62);
      const hemFlare = Math.exp(-v * 7) * 0.014 * Math.cos(theta * 4);

      z += chestBulge + cosT * (foldWave + hemFlare);
      x += sinT * (foldWave * 0.55 + hemFlare);

      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = (iv + 1) * (segU + 1) + iu;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function buildSleeveGeometry(side) {
  // side: -1 for left sleeve, +1 for right sleeve
  const segRing = 40;
  const segLen = 28;
  const positions = [];
  const uvs = [];
  const indices = [];

  const length = 0.88;
  const angle = 0.72; // Dropped boxy half-sleeve downward angle (~41 deg)

  for (let il = 0; il <= segLen; il++) {
    const t = il / segLen; // 0 = shoulder join inside torso, 1 = sleeve cuff
    const rY = THREE.MathUtils.lerp(0.325, 0.225, Math.pow(t, 0.85));
    const rZ = THREE.MathUtils.lerp(0.245, 0.195, Math.pow(t, 0.85));

    // Curved shoulder-to-cuff centerline
    const dist = t * length;
    const cx = side * (0.64 + dist * Math.cos(angle));
    const cy = 0.75 - dist * Math.sin(angle) - 0.055 * t * t;
    const cz = -0.015 * t;

    // Local tangent basis
    const tx = side * Math.cos(angle);
    const ty = -Math.sin(angle) - 0.11 * t;
    const tLen = Math.hypot(tx, ty);
    const nx = -ty / tLen;
    const ny = tx / tLen;

    for (let ir = 0; ir <= segRing; ir++) {
      const u = ir / segRing;
      const phi = u * Math.PI * 2;
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);

      // Subtle organic cloth wrinkle along sleeve
      const wrinkle = 0.008 * Math.sin(phi * 4 + t * 5) * t;
      const localN = (cosP * rY + wrinkle) * (side > 0 ? 1 : -1);
      const localZ = sinP * rZ + wrinkle * 0.6;

      const x = cx + nx * localN;
      const y = cy + ny * localN;
      const z = cz + localZ;

      positions.push(x, y, z);
      uvs.push(u, t);
    }
  }

  for (let il = 0; il < segLen; il++) {
    for (let ir = 0; ir < segRing; ir++) {
      const a = il * (segRing + 1) + ir;
      const b = a + 1;
      const c = (il + 1) * (segRing + 1) + ir;
      const d = c + 1;
      if (side > 0) {
        indices.push(a, c, d);
        indices.push(a, d, b);
      } else {
        indices.push(a, d, c);
        indices.push(a, b, d);
      }
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function buildCollarGeometry() {
  // Sculpted thick 2.8 cm ribbed crew-neck ring matching the exact scooped neckline
  const points = [];
  const steps = 64;
  for (let i = 0; i < steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const x = sinT * 0.345;
    const z = cosT * 0.22;
    const frontDip = Math.pow(Math.max(0, cosT), 1.5) * 0.145;
    const backDip = Math.pow(Math.max(0, -cosT), 2.0) * 0.025;
    const sideDip = Math.abs(sinT) * 0.05;
    const y = 1.035 - frontDip - backDip - sideDip;
    points.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(points, true);
  return new THREE.TubeGeometry(curve, 84, 0.036, 16, true);
}

export function initHeroTee3D() {
  const container = document.getElementById('hero-3d-canvas');
  if (!container) return;

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
  camera.position.set(0, 0.04, 4.75);

  // Studio Lighting (sculpts matte black cotton folds + crisp yellow rim highlight)
  const ambient = new THREE.AmbientLight(0xffffff, 0.72);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xf6f7ff, 2.0);
  keyLight.position.set(-2.6, 3.4, 3.8);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdce2ff, 0.85);
  fillLight.position.set(2.8, -0.8, 2.8);
  scene.add(fillLight);

  // Subtle FoGGy yellow edge rim light
  const rimYellow = new THREE.DirectionalLight(0xfeed01, 1.35);
  rimYellow.position.set(2.4, 2.0, -3.2);
  scene.add(rimYellow);

  const rimCool = new THREE.DirectionalLight(0xffffff, 0.75);
  rimCool.position.set(-2.6, 1.2, -2.8);
  scene.add(rimCool);

  // Build T-Shirt Group
  const { albedoTex, bumpTex, ribBumpTex } = createCottonTextures();

  const torsoOuterMat = new THREE.MeshStandardMaterial({
    map: albedoTex,
    bumpMap: bumpTex,
    bumpScale: 0.012,
    roughness: 0.91,
    metalness: 0.03,
    side: THREE.FrontSide
  });

  const innerFabricMat = new THREE.MeshStandardMaterial({
    color: 0x0a0a0b,
    roughness: 0.96,
    metalness: 0.0,
    side: THREE.BackSide
  });

  const sleeveOuterMat = new THREE.MeshStandardMaterial({
    color: 0x181819,
    bumpMap: bumpTex,
    bumpScale: 0.012,
    roughness: 0.91,
    metalness: 0.03,
    side: THREE.FrontSide
  });

  const collarMat = new THREE.MeshStandardMaterial({
    color: 0x141415,
    bumpMap: ribBumpTex,
    bumpScale: 0.018,
    roughness: 0.88,
    metalness: 0.04
  });

  const teePivot = new THREE.Group();
  const teeModel = new THREE.Group();
  teePivot.add(teeModel);
  scene.add(teePivot);

  const torsoGeo = buildTorsoGeometry();
  teeModel.add(new THREE.Mesh(torsoGeo, torsoOuterMat));
  teeModel.add(new THREE.Mesh(torsoGeo, innerFabricMat));

  const leftSleeveGeo = buildSleeveGeometry(-1);
  teeModel.add(new THREE.Mesh(leftSleeveGeo, sleeveOuterMat));
  teeModel.add(new THREE.Mesh(leftSleeveGeo, innerFabricMat));

  const rightSleeveGeo = buildSleeveGeometry(1);
  teeModel.add(new THREE.Mesh(rightSleeveGeo, sleeveOuterMat));
  teeModel.add(new THREE.Mesh(rightSleeveGeo, innerFabricMat));

  const collarGeo = buildCollarGeometry();
  teeModel.add(new THREE.Mesh(collarGeo, collarMat));

  // Subtle woven yellow neck label peeking inside the back collar
  const tagMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 0.055),
    new THREE.MeshBasicMaterial({ color: 0xfeed01, side: THREE.DoubleSide })
  );
  tagMesh.position.set(0, 0.92, -0.195);
  tagMesh.rotation.x = 0.08;
  teeModel.add(tagMesh);

  // Subtle scale & vertical centering
  teeModel.position.y = 0.02;

  function resize() {
    const rect = container.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    camera.aspect = w / h;
    // Slight zoom adjustment on narrow mobile viewports so sleeves never clip
    camera.position.z = w < 640 ? 5.65 : w < 1024 ? 5.05 : 4.55;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener('resize', resize);

  // Scroll-reactive spin physics + interactive drag + subtle pointer tilt
  const BASE_SPEED = 0.34; // Slow ambient rad/s
  let currentDirection = 1; // +1 forward, -1 reversed on scroll up
  let scrollBoost = 0; // Added angular velocity from scrolling (signed)
  let lastScrollY = window.scrollY;
  let pointerX = 0;
  let pointerY = 0;
  let isDragging = false;
  let dragLastX = 0;
  let dragVel = 0;

  window.addEventListener(
    'wheel',
    e => {
      if (Math.abs(e.deltaY) < 1) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      currentDirection = dir;
      const impulse = Math.min(Math.abs(e.deltaY) * 0.026, 4.8) * dir;
      scrollBoost = THREE.MathUtils.clamp(scrollBoost + impulse, -9.5, 9.5);
    },
    { passive: true }
  );

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      const dy = y - lastScrollY;
      lastScrollY = y;
      if (Math.abs(dy) < 0.5) return;
      const dir = dy > 0 ? 1 : -1;
      currentDirection = dir;
      scrollBoost = THREE.MathUtils.clamp(scrollBoost + dy * 0.032, -9.5, 9.5);
    },
    { passive: true }
  );

  window.addEventListener('mousemove', e => {
    pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    if (isDragging) {
      const dx = e.clientX - dragLastX;
      dragLastX = e.clientX;
      teePivot.rotation.y += dx * 0.011;
      dragVel = dx * 0.06;
      if (Math.abs(dx) > 1) currentDirection = dx > 0 ? 1 : -1;
    }
  });

  container.addEventListener('pointerdown', e => {
    isDragging = true;
    dragLastX = e.clientX;
    dragVel = 0;
  });
  window.addEventListener('pointerup', () => {
    isDragging = false;
  });

  // Expose live spin state for optional debugging / HUD readout
  const speedReadout = document.getElementById('hero-spin-readout');

  let prevTime = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - prevTime) / 1000, 0.05);
    prevTime = now;

    // Decay scroll boost & drag velocity smoothly
    scrollBoost *= Math.exp(-3.2 * dt);
    if (Math.abs(scrollBoost) < 0.005) scrollBoost = 0;
    dragVel *= Math.exp(-5.0 * dt);

    const angularVel = isDragging ? 0 : BASE_SPEED * currentDirection + scrollBoost + dragVel;
    teePivot.rotation.y += angularVel * dt;

    // Gentle floating levitation & subtle mouse-follow tilt
    const tSec = now * 0.001;
    teeModel.position.y = 0.02 + Math.sin(tSec * 1.35) * 0.042;
    const targetTiltX = THREE.MathUtils.clamp(pointerY * 0.14, -0.18, 0.18);
    const targetTiltZ = THREE.MathUtils.clamp(-pointerX * 0.07, -0.09, 0.09);
    teePivot.rotation.x += (targetTiltX - teePivot.rotation.x) * 0.06;
    teePivot.rotation.z += (targetTiltZ - teePivot.rotation.z) * 0.06;

    if (speedReadout) {
      const dirArrow = angularVel >= 0 ? '↻' : '↺';
      const mult = Math.max(1, Math.abs(angularVel) / BASE_SPEED).toFixed(1);
      speedReadout.textContent = `${dirArrow} ${mult}x`;
    }

    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
}
