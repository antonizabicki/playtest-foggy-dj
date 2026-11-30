/* ==========================================================================
   FoGGy // STORE — Seamless Sculpted 3D Boxy T-Shirt Hero (Three.js)
   - Exact anatomical boxy oversized silhouette matching FoGGy mockup
   - Seamless shoulder-to-sleeve armhole transition (zero protruding seams)
   - Planar chest & back UVs with crisp #FEED01 FoGGy emblem + cotton weave
   - Slow ambient rotation + scroll-reactive speed & direction reversal + drag
   ========================================================================== */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const FOGGY_SYMBOL_PATH =
  'M0,108.86l54.6,54.43H0v217.71h54.6v-217.71l54.6,54.43h109.29v-54.43H54.6V54.43h436.8v108.86h-163.89v54.43h109.29l54.6-54.43v217.71h54.6v-217.71h-54.6l54.6-54.43v-54.43L491.4,0H54.6L0,54.43v54.43Z';

// Shared garment dimensions (exact seam alignment between torso, sleeves & collar)
const G = {
  hemY: -1.08,
  neckHalfW: 0.32,
  shoulderHalfW: 0.80,
  hemHalfW: 0.75,
  collarTopY: 1.00,
  shoulderEdgeY: 0.84,
  armBotY: 0.28,
  frontNeckDip: 0.16,
  backNeckDip: 0.035,
  torsoDepth: 0.23,
  armDepth: 0.195
};

function createCottonSurfaceCanvas(isFront) {
  const w = 1024;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Heavyweight matte charcoal-black cotton base
  ctx.fillStyle = '#18181a';
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical knit grain
  for (let x = 0; x < w; x += 2) {
    const shade = 21 + ((x * 19) % 8);
    ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade + 2}, 0.55)`;
    ctx.fillRect(x, 0, 1, h);
  }
  for (let y = 0; y < h; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.015)' : 'rgba(0,0,0,0.075)';
    ctx.fillRect(0, y, w, 1);
  }

  // Subtle garment shading near shoulders & hem
  const topAO = ctx.createLinearGradient(0, 0, 0, 180);
  topAO.addColorStop(0, 'rgba(0,0,0,0.28)');
  topAO.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = topAO;
  ctx.fillRect(0, 0, w, 180);

  const botAO = ctx.createLinearGradient(0, h - 130, 0, h);
  botAO.addColorStop(0, 'rgba(0,0,0,0)');
  botAO.addColorStop(1, 'rgba(0,0,0,0.34)');
  ctx.fillStyle = botAO;
  ctx.fillRect(0, h - 130, w, 130);

  // Twin-needle bottom hem stitching
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(0, h - 22);
  ctx.lineTo(w, h - 22);
  ctx.moveTo(0, h - 30);
  ctx.lineTo(w, h - 30);
  ctx.stroke();
  ctx.setLineDash([]);

  const symbolPath = new Path2D(FOGGY_SYMBOL_PATH);

  if (isFront) {
    // Exact yellow #FEED01 FoGGy chest emblem matching uploaded mockup photo
    ctx.save();
    const scale = 0.295;
    const symW = 546 * scale;
    const symH = 381 * scale;
    const cx = w * 0.5;
    const cy = h * 0.305;
    ctx.translate(cx - symW / 2, cy - symH / 2);
    ctx.scale(scale, scale);
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#feed01';
    ctx.fill(symbolPath);
    ctx.restore();

    // Subtle knit line texture over print so it feels screenprinted into the cotton
    ctx.fillStyle = 'rgba(0,0,0,0.045)';
    for (let x = w * 0.36; x < w * 0.64; x += 3) {
      ctx.fillRect(x, h * 0.22, 1, h * 0.18);
    }
  } else {
    // Clean upper-back print (subtle FoGGy emblem + #BALCONYBOY mark)
    ctx.save();
    const scale = 0.145;
    const symW = 546 * scale;
    ctx.translate(w * 0.5 - symW / 2, h * 0.16);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#feed01';
    ctx.fill(symbolPath);
    ctx.restore();

    ctx.save();
    ctx.fillStyle = 'rgba(254, 237, 1, 0.92)';
    ctx.font = '700 28px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('FOGGY // #BALCONYBOY', w * 0.5, h * 0.285);
    ctx.fillStyle = 'rgba(240, 240, 240, 0.42)';
    ctx.font = '400 18px "Space Mono", monospace';
    ctx.fillText('DROP 01  ·  280 GSM HEAVY COTTON  ·  WARSAW', w * 0.5, h * 0.324);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createBumpTextures() {
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bctx = bumpCanvas.getContext('2d');
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 2) {
    const v = 114 + ((x * 29) % 28);
    bctx.fillStyle = `rgb(${v},${v},${v})`;
    bctx.fillRect(x, 0, 1, 512);
  }
  for (let y = 0; y < 512; y += 3) {
    bctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
    bctx.fillRect(0, y, 512, 1);
  }
  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(4, 4);

  const ribCanvas = document.createElement('canvas');
  ribCanvas.width = 512;
  ribCanvas.height = 128;
  const rctx = ribCanvas.getContext('2d');
  for (let x = 0; x < 512; x += 4) {
    rctx.fillStyle = x % 8 === 0 ? '#e4e4e4' : '#444444';
    rctx.fillRect(x, 0, 4, 128);
  }
  const ribBumpTex = new THREE.CanvasTexture(ribCanvas);
  ribBumpTex.wrapS = THREE.RepeatWrapping;
  ribBumpTex.wrapT = THREE.RepeatWrapping;
  ribBumpTex.repeat.set(18, 1);

  return { bumpTex, ribBumpTex };
}

function topEdgeY(absX, isFront) {
  if (absX <= G.neckHalfW) {
    const r = absX / G.neckHalfW;
    const dip = isFront ? G.frontNeckDip : G.backNeckDip;
    return G.collarTopY - dip * (1 - r * r);
  }
  const t = Math.min(1, (absX - G.neckHalfW) / (G.shoulderHalfW - G.neckHalfW));
  return THREE.MathUtils.lerp(G.collarTopY, G.shoulderEdgeY, t);
}

// Smooth front (+1) or back (-1) sculpted torso panel whose outer edges match the armholes & shoulder seams EXACTLY
function buildTorsoPanelGeometry(sideSign) {
  // sideSign: +1 = front (+Z), -1 = back (-Z)
  const isFront = sideSign > 0;
  const segX = 72;
  const segY = 56;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iy = 0; iy <= segY; iy++) {
    const v = iy / segY; // 0 = hem, 1 = top (collar + shoulder slope)
    for (let ix = 0; ix <= segX; ix++) {
      const u = ix / segX; // 0 = left edge, 1 = right edge
      const s = u * 2 - 1; // -1 .. +1
      const absS = Math.abs(s);

      // Slight boxy widen from hem to shoulder
      const halfW = THREE.MathUtils.lerp(G.hemHalfW, G.shoulderHalfW, Math.pow(v, 0.85));
      const x = s * halfW;
      const absX = Math.abs(x);

      const yTop = topEdgeY(absX, isFront);
      const y = THREE.MathUtils.lerp(G.hemY, yTop, v);

      // Base boxy superellipse depth across X
      const edgeT = Math.min(1, absS);
      let baseZ = Math.pow(Math.max(0, 1 - Math.pow(edgeT, 2.35)), 0.56) * G.torsoDepth;

      // In the armhole zone (y in [armBotY, shoulderEdgeY]), keep the outer edge open as the exact armhole ellipse!
      if (y >= G.armBotY && y <= G.shoulderEdgeY) {
        const armPhase = (y - G.armBotY) / (G.shoulderEdgeY - G.armBotY); // 0..1
        const armOpenZ = Math.sin(armPhase * Math.PI) * G.armDepth;
        // Blend smoothly near the side edge so the armhole opening seamlessly joins the sleeve
        const sideBlend = Math.pow(edgeT, 3.2);
        baseZ = THREE.MathUtils.lerp(baseZ, armOpenZ, sideBlend);
      }

      // Along the top shoulder seam (|x| > neckHalfW, v -> 1), pinch smoothly to z=0 so front & back meet seamlessly
      if (absX > G.neckHalfW) {
        const shT = Math.min(1, (absX - G.neckHalfW) / (G.shoulderHalfW - G.neckHalfW));
        const topPinch = Math.pow(Math.max(0, (v - 0.84) / 0.16), 1.4);
        const seamFade = Math.sqrt(Math.max(0, 1 - topPinch * (0.7 + 0.3 * shT)));
        baseZ *= seamFade;
      } else {
        // Inside neck cutout, smoothly round into the neck opening ellipse
        const neckR = absX / G.neckHalfW;
        const neckOpenZ = Math.sqrt(Math.max(0.08, 1 - neckR * neckR)) * 0.185;
        const neckBlend = Math.pow(Math.max(0, (v - 0.82) / 0.18), 1.5);
        baseZ = THREE.MathUtils.lerp(baseZ, neckOpenZ, neckBlend);
      }

      // Subtle natural chest contour + heavyweight cotton drape folds (zero displacement on seams!)
      const seamMask = (1 - Math.pow(edgeT, 4)) * (1 - Math.pow(v, 6));
      const chest = isFront ? Math.exp(-Math.pow((v - 0.64) / 0.24, 2)) * (1 - edgeT * edgeT) * 0.032 : 0.014 * Math.exp(-Math.pow((v - 0.68) / 0.25, 2)) * (1 - edgeT * edgeT);
      const folds = (Math.sin(s * 7.5 + (isFront ? 0.4 : -0.5)) * 0.011 + Math.cos(s * 13) * 0.004) * (1 - v * 0.55) * seamMask;
      const z = sideSign * (baseZ + chest + folds);

      positions.push(x, y, z);
      // Clean planar UV (mirror horizontal U on back so back text reads left-to-right when viewed from behind!)
      const uvU = isFront ? (x / (G.shoulderHalfW * 2)) + 0.5 : 0.5 - (x / (G.shoulderHalfW * 2));
      const uvV = (y - G.hemY) / (G.collarTopY - G.hemY);
      uvs.push(uvU, uvV);
    }
  }

  for (let iy = 0; iy < segY; iy++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iy * (segX + 1) + ix;
      const b = a + 1;
      const c = (iy + 1) * (segX + 1) + ix;
      const d = c + 1;
      if (isFront) {
        indices.push(a, b, d);
        indices.push(a, d, c);
      } else {
        indices.push(a, d, b);
        indices.push(a, c, d);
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

// Dropped-shoulder boxy half-sleeves starting on the EXACT torso armhole ellipse (y in [0.28, 0.84], x = ±0.80)
function buildSleeveGeometry(side) {
  // side: -1 = left sleeve, +1 = right sleeve
  const segRing = 48;
  const segLen = 28;
  const positions = [];
  const uvs = [];
  const indices = [];

  const armCenterY = (G.armBotY + G.shoulderEdgeY) / 2; // 0.56
  const armRY = (G.shoulderEdgeY - G.armBotY) / 2; // 0.28
  const armRZ = G.armDepth; // 0.195

  // Cuff center & radii (dropped boxy sleeve extending diagonally outward & down, matching uploaded photo)
  const cuffX = side * 1.29;
  const cuffY = 0.09;
  const cuffRY = 0.225;
  const cuffRZ = 0.175;

  // Sleeve axis angle at cuff (~40 deg tilt so cuff opening is perpendicular to the sleeve)
  const cuffTilt = 0.68;

  for (let il = 0; il <= segLen; il++) {
    const t = il / segLen; // 0 = exact torso armhole seam, 1 = sleeve cuff
    const ease = t * t * (3 - 2 * t);

    const cx = THREE.MathUtils.lerp(side * G.shoulderHalfW, cuffX, t);
    const cy = THREE.MathUtils.lerp(armCenterY, cuffY, t) - 0.03 * Math.sin(t * Math.PI);
    const rY = THREE.MathUtils.lerp(armRY, cuffRY, ease);
    const rZ = THREE.MathUtils.lerp(armRZ, cuffRZ, ease);

    // Gradually tilt the ring normal from vertical (at armhole t=0, matches torso wall!) to angled (at cuff t=1)
    const tilt = cuffTilt * Math.pow(t, 0.85);
    const nx = side * Math.sin(tilt);
    const ny = Math.cos(tilt);

    for (let ir = 0; ir <= segRing; ir++) {
      const u = ir / segRing;
      const phi = u * Math.PI * 2; // 0 = top of sleeve, PI = underarm, PI/2 = front (+Z)
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);

      const wrinkle = 0.007 * Math.sin(phi * 4 + t * 4.5) * Math.sin(t * Math.PI);
      const localUp = cosP * rY + wrinkle;
      const localZ = sinP * rZ + wrinkle * 0.5;

      // At t=0: nx=0, ny=1 -> x = ±0.80, y = 0.56 + 0.28*cos(phi), z = 0.195*sin(phi) -> EXACT armhole match!
      const x = cx + nx * localUp;
      const y = cy + ny * localUp;
      const z = localZ;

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
  // Thick 2.8 cm ribbed crew-neck collar following exact front/back neckline curves
  const pts = [];
  const steps = 72;
  for (let i = 0; i < steps; i++) {
    const theta = (i / steps) * Math.PI * 2; // 0 = front (+Z), PI = back (-Z)
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const x = sinT * G.neckHalfW;
    const z = cosT * 0.185;
    const isFront = cosT >= 0;
    const y = topEdgeY(Math.abs(x), isFront) + 0.008;
    pts.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true);
  return new THREE.TubeGeometry(curve, 96, 0.036, 16, true);
}

export function initHeroTee3D() {
  const container = document.getElementById('hero-3d-canvas');
  if (!container) return;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.24;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
  camera.position.set(0, 0.0, 4.8);

  // Studio 3-point + dramatic FoGGy yellow edge rim lighting
  scene.add(new THREE.AmbientLight(0xffffff, 0.78));

  const keyLight = new THREE.DirectionalLight(0xf6f7ff, 2.05);
  keyLight.position.set(-2.4, 3.2, 4.0);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdce2ff, 0.9);
  fillLight.position.set(2.8, -0.5, 3.2);
  scene.add(fillLight);

  const rimYellow = new THREE.DirectionalLight(0xfeed01, 1.5);
  rimYellow.position.set(2.8, 1.8, -3.2);
  scene.add(rimYellow);

  const rimCool = new THREE.DirectionalLight(0xffffff, 0.85);
  rimCool.position.set(-2.8, 1.4, -2.8);
  scene.add(rimCool);

  // Textures & Materials
  const frontTex = createCottonSurfaceCanvas(true);
  const backTex = createCottonSurfaceCanvas(false);
  const { bumpTex, ribBumpTex } = createBumpTextures();

  const frontMat = new THREE.MeshStandardMaterial({
    map: frontTex,
    bumpMap: bumpTex,
    bumpScale: 0.011,
    roughness: 0.9,
    metalness: 0.03,
    side: THREE.FrontSide
  });

  const backMat = new THREE.MeshStandardMaterial({
    map: backTex,
    bumpMap: bumpTex,
    bumpScale: 0.011,
    roughness: 0.9,
    metalness: 0.03,
    side: THREE.FrontSide
  });

  const sleeveMat = new THREE.MeshStandardMaterial({
    color: 0x18181a,
    bumpMap: bumpTex,
    bumpScale: 0.011,
    roughness: 0.9,
    metalness: 0.03,
    side: THREE.FrontSide
  });

  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x09090a,
    roughness: 0.97,
    metalness: 0.0,
    side: THREE.BackSide
  });

  const collarMat = new THREE.MeshStandardMaterial({
    color: 0x141416,
    bumpMap: ribBumpTex,
    bumpScale: 0.018,
    roughness: 0.86,
    metalness: 0.04
  });

  const teePivot = new THREE.Group();
  const teeModel = new THREE.Group();
  teePivot.add(teeModel);
  scene.add(teePivot);

  const frontGeo = buildTorsoPanelGeometry(1);
  teeModel.add(new THREE.Mesh(frontGeo, frontMat));
  teeModel.add(new THREE.Mesh(frontGeo, innerMat));

  const backGeo = buildTorsoPanelGeometry(-1);
  teeModel.add(new THREE.Mesh(backGeo, backMat));
  teeModel.add(new THREE.Mesh(backGeo, innerMat));

  const leftSleeveGeo = buildSleeveGeometry(-1);
  teeModel.add(new THREE.Mesh(leftSleeveGeo, sleeveMat));
  teeModel.add(new THREE.Mesh(leftSleeveGeo, innerMat));

  const rightSleeveGeo = buildSleeveGeometry(1);
  teeModel.add(new THREE.Mesh(rightSleeveGeo, sleeveMat));
  teeModel.add(new THREE.Mesh(rightSleeveGeo, innerMat));

  const collarGeo = buildCollarGeometry();
  teeModel.add(new THREE.Mesh(collarGeo, collarMat));

  // Woven yellow FoGGy inner neck tag
  const tagMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.13, 0.048),
    new THREE.MeshBasicMaterial({ color: 0xfeed01, side: THREE.DoubleSide })
  );
  tagMesh.position.set(0, 0.90, -0.165);
  teeModel.add(tagMesh);

  // Start facing front-right at a flattering hero 3/4 angle showing the chest symbol immediately!
  teePivot.rotation.y = -0.22;

  function resize() {
    const rect = container.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    camera.aspect = w / h;
    camera.position.z = w < 640 ? 5.9 : w < 1024 ? 5.2 : 4.75;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener('resize', resize);

  // Scroll-reactive spin physics + interactive drag + subtle pointer tilt
  const BASE_SPEED = 0.34;
  let currentDirection = 1;
  let scrollBoost = 0;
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
      const impulse = Math.min(Math.abs(e.deltaY) * 0.025, 4.5) * dir;
      scrollBoost = THREE.MathUtils.clamp(scrollBoost + impulse, -9.0, 9.0);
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
      scrollBoost = THREE.MathUtils.clamp(scrollBoost + dy * 0.03, -9.0, 9.0);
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

  const speedReadout = document.getElementById('hero-spin-readout');

  let prevTime = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - prevTime) / 1000, 0.05);
    prevTime = now;

    scrollBoost *= Math.exp(-3.2 * dt);
    if (Math.abs(scrollBoost) < 0.005) scrollBoost = 0;
    dragVel *= Math.exp(-5.0 * dt);

    const angularVel = isDragging ? 0 : BASE_SPEED * currentDirection + scrollBoost + dragVel;
    teePivot.rotation.y += angularVel * dt;

    const tSec = now * 0.001;
    teeModel.position.y = Math.sin(tSec * 1.35) * 0.04;
    const targetTiltX = THREE.MathUtils.clamp(pointerY * 0.13, -0.16, 0.16);
    const targetTiltZ = THREE.MathUtils.clamp(-pointerX * 0.06, -0.08, 0.08);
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
