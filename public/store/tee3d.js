/* ==========================================================================
   FoGGy // STORE — Oversized 3D Streetwear T-Shirt Hero (Three.js + GLTFLoader)
   - Loads real Blender garment (/assets/tee.glb) & sculpts men's oversized boxy fit
   - Vivid true #FEED01 yellow chest logo (no washed-out tone-mapping bleach)
   - Organic multi-harmonic wind flutter in cloth creases/hem (structured shoulders)
   - Slow ambient rotation + scroll acceleration/direction reversal + interactive drag
   ========================================================================== */

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const FOGGY_SYMBOL_PATH =
  'M0,108.86l54.6,54.43H0v217.71h54.6v-217.71l54.6,54.43h109.29v-54.43H54.6V54.43h436.8v108.86h-163.89v54.43h109.29l54.6-54.43v217.71h54.6v-217.71h-54.6l54.6-54.43v-54.43L491.4,0H54.6L0,54.43v54.43Z';

function createLogoDecalTexture() {
  const w = 1024;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, w, h);

  const sym = new Path2D(FOGGY_SYMBOL_PATH);
  const padX = 112;
  const scale = (w - padX * 2) / 546;
  const symW = 546 * scale;
  const symH = 381 * scale;

  ctx.save();
  ctx.translate((w - symW) / 2, (h - symH) / 2);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#feed01';
  ctx.fill(sym);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createCottonMicroBump() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let x = 0; x < size; x += 2) {
    const v = 119 + ((x * 23) % 18);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, 0, 1, size);
  }
  for (let y = 0; y < size; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.065)' : 'rgba(0,0,0,0.065)';
    ctx.fillRect(0, y, size, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  return tex;
}

function smoothstep(edge0, edge1, x) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Sculpt the loaded male tee into a heavier, boxy, drop-shoulder men's oversized streetwear cut
function sculptOversizedStreetFit(geometry) {
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const minY = box.min.y;
  const maxY = box.max.y;
  const height = maxY - minY;
  const maxAbsX = Math.max(Math.abs(box.min.x), Math.abs(box.max.x));

  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const ny = (y - minY) / height; // 0 = bottom hem, 1 = collar/shoulders
    const absX = Math.abs(x);
    const nx = absX / maxAbsX; // 0 = center, 1 = outer sleeve tips

    // 1. Boxy straight oversized torso (remove slim waist taper, add heavy boxy drape)
    const lowerTorso = 1 - smoothstep(0.18, 0.72, ny);
    const waistRegion = Math.exp(-Math.pow((ny - 0.34) / 0.24, 2));
    const widthBoost = 1.13 + lowerTorso * 0.08 + waistRegion * 0.08;
    x *= widthBoost;

    // 2. Dropped wider streetwear sleeves (outer X > 0.56 in upper half)
    const sleeveMask = smoothstep(0.46, 0.78, nx) * smoothstep(0.32, 0.62, ny);
    if (sleeveMask > 0.001) {
      // Extend sleeves outward & slightly downward like a boxy drop-shoulder tee
      x += Math.sign(x) * sleeveMask * 0.036;
      y -= sleeveMask * 0.042;
      // Looser wider sleeve opening
      z *= 1 + sleeveMask * 0.14;
    }

    // 3. Fuller boxy chest & back drape depth
    const depthBoost = 1.07 + lowerTorso * 0.06 + waistRegion * 0.05;
    z *= depthBoost;

    pos.setXYZ(i, x, y, z);
  }

  pos.needsUpdate = true;
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
}

// Organic micro-breeze displacement on cloth creases/drape (shoulders/collar stay grounded & structured)
function applyWindCreaseFlutter(geom, basePos, meta, tSec, windStrength) {
  const pos = geom.attributes.position;
  const { minY, height, maxAbsX } = meta;

  for (let i = 0; i < pos.count; i++) {
    const bx = basePos[i * 3];
    const by = basePos[i * 3 + 1];
    const bz = basePos[i * 3 + 2];

    const ny = (by - minY) / height; // 0 = hem, 1 = collar
    const nx = Math.abs(bx) / maxAbsX;

    // Collar & upper chest stay structured; lower drape & sleeve cuffs catch gentle breeze ripples
    const hemWeight = Math.pow(1 - smoothstep(0.0, 0.76, ny), 1.55);
    const cuffWeight = smoothstep(0.62, 0.96, nx) * smoothstep(0.28, 0.62, ny) * 0.55;
    const weight = Math.min(1, hemWeight + cuffWeight);

    if (weight < 0.002) {
      pos.setXYZ(i, bx, by, bz);
      continue;
    }

    // Multi-frequency travelling cloth crease harmonics (realistic subtle fabric ripples, NOT cartoon wavy bending)
    const ripple1 = Math.sin(bx * 19.0 - by * 8.5 + tSec * 2.45 + bz * 11.0);
    const ripple2 = Math.sin(bx * 31.0 + by * 15.0 - tSec * 3.6 + 1.4) * 0.45;
    const ripple3 = Math.cos(by * 22.0 - tSec * 1.9 + bx * 12.0) * 0.35;
    const breeze = (ripple1 + ripple2 + ripple3) * 0.0046 * windStrength * weight;

    // Gentle local cloth fold shift mostly perpendicular to fabric surface
    const sideShift = Math.sin(by * 14.0 + tSec * 2.1 + bx * 9.0) * 0.0022 * windStrength * weight;

    pos.setXYZ(i, bx + sideShift * Math.sign(bx || 1), by + breeze * 0.25, bz + breeze);
  }
  pos.needsUpdate = true;
}

export function initHeroTee3D(onSnapshotReady) {
  const container = document.getElementById('hero-3d-canvas');
  if (!container) return;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 30);
  camera.position.set(0, 0.0, 2.72);

  // Soft studio environment for realistic matte black cotton folds
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.5;

  const hemi = new THREE.HemisphereLight(0xf4f6ff, 0x141416, 0.72);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
  keyLight.position.set(-2.2, 2.8, 3.2);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xe4e8ff, 0.62);
  fillLight.position.set(2.4, -0.4, 2.5);
  scene.add(fillLight);

  const rimBack = new THREE.DirectionalLight(0xfff4a8, 1.05);
  rimBack.position.set(1.8, 1.8, -3.0);
  scene.add(rimBack);

  const rimLeft = new THREE.DirectionalLight(0xffffff, 0.75);
  rimLeft.position.set(-2.5, 1.0, -2.5);
  scene.add(rimLeft);

  const teePivot = new THREE.Group();
  const teeModel = new THREE.Group();
  teePivot.add(teeModel);
  scene.add(teePivot);

  function resize() {
    const rect = container.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    camera.aspect = w / h;
    camera.position.z = w < 640 ? 3.35 : w < 1024 ? 2.95 : 2.72;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener('resize', resize);

  const loader = new GLTFLoader();
  const cottonBump = createCottonMicroBump();
  const logoTex = createLogoDecalTexture();

  // References for real-time wind crease animation
  let animatedShirtGeo = null;
  let animatedShirtBase = null;
  let animatedDecalGeo = null;
  let animatedDecalBase = null;
  let clothMeta = null;

  loader.load(
    '/assets/tee.glb',
    gltf => {
      const root = gltf.scene;
      let shirtMesh = null;

      root.traverse(obj => {
        if (obj.isMesh) {
          shirtMesh = obj;
          // Deform base mesh into oversized boxy men's streetwear cut
          sculptOversizedStreetFit(obj.geometry);

          const origMat = obj.material;
          obj.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color('#161618'),
            aoMap: origMat?.aoMap || null,
            aoMapIntensity: 0.78,
            bumpMap: cottonBump,
            bumpScale: 0.0026,
            roughness: 0.93,
            metalness: 0.02,
            side: THREE.DoubleSide
          });
        }
      });

      if (!shirtMesh) return;

      shirtMesh.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(shirtMesh);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());

      // Conformal chest logo decal with TRUE vivid #FEED01 yellow (zero tone-mapping washout!)
      const chestPos = new THREE.Vector3(
        center.x,
        center.y + size.y * 0.145,
        box.max.z + 0.012
      );
      const chestOrient = new THREE.Euler(0, 0, 0);
      const chestSize = new THREE.Vector3(size.x * 0.195, size.x * 0.195 * (768 / 1024), 0.2);

      const decalGeo = new DecalGeometry(shirtMesh, chestPos, chestOrient, chestSize);
      const decalMat = new THREE.MeshStandardMaterial({
        map: logoTex,
        color: new THREE.Color('#feed01'),
        emissive: new THREE.Color('#feed01'),
        emissiveMap: logoTex,
        emissiveIntensity: 0.62,
        transparent: true,
        roughness: 0.95,
        metalness: 0.0,
        envMapIntensity: 0.04,
        toneMapped: false,
        depthTest: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4
      });
      const decalMesh = new THREE.Mesh(decalGeo, decalMat);

      // Save base sculpted vertex buffers for smooth real-time wind crease ripples
      animatedShirtGeo = shirtMesh.geometry;
      animatedShirtBase = new Float32Array(animatedShirtGeo.attributes.position.array);
      animatedDecalGeo = decalGeo;
      animatedDecalBase = new Float32Array(decalGeo.attributes.position.array);

      const localBox = shirtMesh.geometry.boundingBox;
      clothMeta = {
        minY: localBox.min.y,
        height: localBox.max.y - localBox.min.y,
        maxAbsX: Math.max(Math.abs(localBox.min.x), Math.abs(localBox.max.x))
      };

      const assembly = new THREE.Group();
      assembly.add(root);
      assembly.add(decalMesh);
      assembly.position.set(-center.x, -center.y, -center.z);

      const normScale = 1.06 / size.y;
      const wrapper = new THREE.Group();
      wrapper.scale.setScalar(normScale);
      wrapper.add(assembly);
      teeModel.add(wrapper);

      // Capture crisp front studio snapshot for the FOGGY TEE product card
      if (typeof onSnapshotReady === 'function') {
        try {
          const snapSize = 640;
          const snapRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
          snapRenderer.setSize(snapSize, snapSize);
          snapRenderer.toneMapping = THREE.ACESFilmicToneMapping;
          snapRenderer.toneMappingExposure = 1.12;

          const snapCam = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
          snapCam.position.set(0, 0.0, 2.58);
          teePivot.rotation.set(0.03, -0.05, 0);
          teeModel.position.y = 0;
          snapRenderer.render(scene, snapCam);
          const dataUrl = snapRenderer.domElement.toDataURL('image/png');
          snapRenderer.dispose();
          onSnapshotReady(dataUrl);
        } catch {
          // Graceful fallback
        }
      }

      teePivot.rotation.y = -0.14;
      container.classList.add('ready');
    },
    undefined,
    err => console.error('Failed to load /assets/tee.glb:', err)
  );

  // Rotation physics: slow idle + scroll acceleration/direction reversal + drag
  const BASE_SPEED = 0.26;
  let direction = 1;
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
      direction = dir;
      const impulse = Math.min(Math.abs(e.deltaY) * 0.022, 4.2) * dir;
      scrollBoost = THREE.MathUtils.clamp(scrollBoost + impulse, -8.5, 8.5);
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
      direction = dir;
      scrollBoost = THREE.MathUtils.clamp(scrollBoost + dy * 0.028, -8.5, 8.5);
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
      dragVel = dx * 0.055;
      if (Math.abs(dx) > 1) direction = dx > 0 ? 1 : -1;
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

  let prevTime = performance.now();
  let normalFrame = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - prevTime) / 1000, 0.05);
    prevTime = now;

    scrollBoost *= Math.exp(-3.0 * dt);
    if (Math.abs(scrollBoost) < 0.004) scrollBoost = 0;
    dragVel *= Math.exp(-4.8 * dt);

    const angularVel = isDragging ? 0 : BASE_SPEED * direction + scrollBoost + dragVel;
    teePivot.rotation.y += angularVel * dt;

    const tSec = now * 0.001;
    teeModel.position.y = 0.04 + Math.sin(tSec * 1.15) * 0.02;

    const targetTiltX = THREE.MathUtils.clamp(pointerY * 0.11, -0.14, 0.14);
    const targetTiltZ = THREE.MathUtils.clamp(-pointerX * 0.05, -0.06, 0.06);
    teePivot.rotation.x += (targetTiltX - teePivot.rotation.x) * 0.055;
    teePivot.rotation.z += (targetTiltZ - teePivot.rotation.z) * 0.055;

    // Animate organic wind ripples in the cloth creases (intensifies slightly when spinning faster!)
    if (animatedShirtGeo && clothMeta) {
      const windStrength = 1.0 + Math.min(1.4, Math.abs(scrollBoost) * 0.22);
      applyWindCreaseFlutter(animatedShirtGeo, animatedShirtBase, clothMeta, tSec, windStrength);
      if (animatedDecalGeo && animatedDecalBase) {
        applyWindCreaseFlutter(animatedDecalGeo, animatedDecalBase, clothMeta, tSec, windStrength);
      }
      // Refresh normals every 2nd frame for smooth soft-cloth light shimmer at 60fps
      normalFrame = (normalFrame + 1) % 2;
      if (normalFrame === 0) animatedShirtGeo.computeVertexNormals();
    }

    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
}
