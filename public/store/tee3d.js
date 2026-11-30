/* ==========================================================================
   FoGGy // STORE — Real Sculpted 3D T-Shirt Hero (Three.js + GLTFLoader)
   - Loads real Blender-sculpted draped garment (/assets/tee.glb)
   - Soft studio RoomEnvironment PBR lighting for airy, natural matte cotton
   - Conformal DecalGeometry projecting the exact #FEED01 FoGGy chest symbol
   - Smooth ambient rotation + scroll-reactive speed & direction reversal + drag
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

  // Subtle cotton screenprint grain so the print sits organically in the fabric
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';
  ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
  for (let x = 0; x < w; x += 4) {
    ctx.fillRect(x, 0, 1, h);
  }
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
    const v = 120 + ((x * 23) % 16);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, 0, 1, size);
  }
  for (let y = 0; y < size; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(0, y, size, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  return tex;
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
  renderer.toneMappingExposure = 1.08;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 30);
  camera.position.set(0, 0.0, 2.35);

  // Soft studio HDRI environment (creates authentic airy cloth shading without harsh plastic glare)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.55;

  // Balanced editorial studio lighting
  const hemi = new THREE.HemisphereLight(0xf4f6ff, 0x161618, 0.75);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
  keyLight.position.set(-2.2, 2.8, 3.2);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xe4e8ff, 0.65);
  fillLight.position.set(2.4, -0.4, 2.5);
  scene.add(fillLight);

  // Subtle rim light separating the dark cotton silhouette cleanly from the dark background & yellow STORE text
  const rimBack = new THREE.DirectionalLight(0xfff7c2, 1.05);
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
    camera.position.z = w < 640 ? 3.2 : w < 1024 ? 2.85 : 2.62;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener('resize', resize);

  // Load real Blender-sculpted draped T-shirt model
  const loader = new GLTFLoader();
  const cottonBump = createCottonMicroBump();
  const logoTex = createLogoDecalTexture();

  loader.load(
    '/assets/tee.glb',
    gltf => {
      const root = gltf.scene;
      let shirtMesh = null;

      root.traverse(obj => {
        if (obj.isMesh) {
          shirtMesh = obj;
          // Preserve baked ambient occlusion / normal details while making fabric deep matte black cotton
          const origMat = obj.material;
          const fabricMat = new THREE.MeshStandardMaterial({
            color: new THREE.Color('#19191b'),
            aoMap: origMat?.aoMap || null,
            aoMapIntensity: 0.75,
            bumpMap: cottonBump,
            bumpScale: 0.0025,
            roughness: 0.92,
            metalness: 0.02,
            side: THREE.DoubleSide
          });
          obj.material = fabricMat;
          obj.geometry.computeVertexNormals();
        }
      });

      if (!shirtMesh) return;

      // Project conformal FoGGy yellow emblem directly onto the real cloth chest geometry
      shirtMesh.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(shirtMesh);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());

      // Upper chest front decal (matching exact placement in user's mockup photo)
      const chestPos = new THREE.Vector3(
        center.x,
        center.y + size.y * 0.145,
        box.max.z + 0.01
      );
      const chestOrient = new THREE.Euler(0, 0, 0);
      const chestSize = new THREE.Vector3(size.x * 0.215, size.x * 0.215 * (768 / 1024), 0.18);

      const decalGeo = new DecalGeometry(shirtMesh, chestPos, chestOrient, chestSize);
      const decalMat = new THREE.MeshStandardMaterial({
        map: logoTex,
        transparent: true,
        roughness: 0.72,
        metalness: 0.02,
        depthTest: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4
      });
      const decalMesh = new THREE.Mesh(decalGeo, decalMat);

      // Center both shirt & decal together in teeModel
      const assembly = new THREE.Group();
      assembly.add(root);
      assembly.add(decalMesh);
      assembly.position.set(-center.x, -center.y, -center.z);

      // Normalize height to ~1.06 world units for airy hero framing
      const normScale = 1.06 / size.y;
      const wrapper = new THREE.Group();
      wrapper.scale.setScalar(normScale);
      wrapper.add(assembly);
      teeModel.add(wrapper);

      // Capture one clean front-on studio snapshot of the real 3D shirt for the TEE product card
      if (typeof onSnapshotReady === 'function') {
        try {
          const snapSize = 640;
          const snapRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
          snapRenderer.setSize(snapSize, snapSize);
          snapRenderer.toneMapping = THREE.ACESFilmicToneMapping;
          snapRenderer.toneMappingExposure = 1.15;

          const snapCam = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
          snapCam.position.set(0, 0.01, 2.35);
          teePivot.rotation.set(0.03, -0.06, 0);
          teeModel.position.y = 0;
          snapRenderer.render(scene, snapCam);
          const dataUrl = snapRenderer.domElement.toDataURL('image/png');
          snapRenderer.dispose();
          onSnapshotReady(dataUrl);
        } catch {
          // Graceful fallback if offscreen snapshot is unavailable
        }
      }

      // Start at a sleek slight front angle
      teePivot.rotation.y = -0.18;
      container.classList.add('ready');
    },
    undefined,
    err => {
      console.error('Failed to load /assets/tee.glb:', err);
    }
  );

  // Smooth slow ambient rotation + scroll acceleration & direction reversal + interactive drag
  const BASE_SPEED = 0.28;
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
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - prevTime) / 1000, 0.05);
    prevTime = now;

    scrollBoost *= Math.exp(-3.0 * dt);
    if (Math.abs(scrollBoost) < 0.004) scrollBoost = 0;
    dragVel *= Math.exp(-4.8 * dt);

    const angularVel = isDragging ? 0 : BASE_SPEED * direction + scrollBoost + dragVel;
    teePivot.rotation.y += angularVel * dt;

    // Gentle airy levitation & soft mouse-follow tilt
    const tSec = now * 0.001;
    teeModel.position.y = 0.045 + Math.sin(tSec * 1.25) * 0.025;
    const targetTiltX = THREE.MathUtils.clamp(pointerY * 0.12, -0.15, 0.15);
    const targetTiltZ = THREE.MathUtils.clamp(-pointerX * 0.05, -0.07, 0.07);
    teePivot.rotation.x += (targetTiltX - teePivot.rotation.x) * 0.055;
    teePivot.rotation.z += (targetTiltZ - teePivot.rotation.z) * 0.055;

    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
}
