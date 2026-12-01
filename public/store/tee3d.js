/* ==========================================================================
   FoGGy // STORE — Oversized 3D Streetwear T-Shirt Hero (GPU Cloth Shaders)
   - Real Blender garment (/assets/tee.glb) sculpted to men's oversized boxy cut
   - Vivid true #FEED01 yellow chest logo (no washed-out tone-mapping bleach)
   - 100% GPU vertex shader wind crease flutter + raycasted cursor touch ripples
     (zero CPU vertex loops / zero stutter, locked 60-144 FPS)
   - Slow ambient rotation + scroll acceleration/direction reversal + drag
   ========================================================================== */

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const FOGGY_SYMBOL_PATH =
  'M0,108.86l54.6,54.43H0v217.71h54.6v-217.71l54.6,54.43h109.29v-54.43H54.6V54.43h436.8v108.86h-163.89v54.43h109.29l54.6-54.43v217.71h54.6v-217.71h-54.6l54.6-54.43v-54.43L491.4,0H54.6L0,54.43v54.43Z';

const MAX_RIPPLES = 8;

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

// Sculpt loaded male tee once on load into a boxy drop-shoulder men's oversized streetwear cut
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

    const ny = (y - minY) / height;
    const nx = Math.abs(x) / maxAbsX;

    const lowerTorso = 1 - smoothstep(0.18, 0.72, ny);
    const waistRegion = Math.exp(-Math.pow((ny - 0.34) / 0.24, 2));
    x *= 1.13 + lowerTorso * 0.08 + waistRegion * 0.08;

    const sleeveMask = smoothstep(0.46, 0.78, nx) * smoothstep(0.32, 0.62, ny);
    if (sleeveMask > 0.001) {
      x += Math.sign(x) * sleeveMask * 0.036;
      y -= sleeveMask * 0.042;
      z *= 1 + sleeveMask * 0.14;
    }

    z *= 1.07 + lowerTorso * 0.06 + waistRegion * 0.05;
    pos.setXYZ(i, x, y, z);
  }

  pos.needsUpdate = true;
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
}

// Inject GPU wind crease flutter + interactive mouse touch cloth ripples into MeshStandardMaterial
function attachClothShader(material, sharedUniforms) {
  material.onBeforeCompile = shader => {
    shader.uniforms.uTime = sharedUniforms.uTime;
    shader.uniforms.uWind = sharedUniforms.uWind;
    shader.uniforms.uMeta = sharedUniforms.uMeta;
    shader.uniforms.uRipples = sharedUniforms.uRipples;
    shader.uniforms.uRippleDirs = sharedUniforms.uRippleDirs;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
      uniform float uTime;
      uniform float uWind;
      uniform vec3 uMeta; // x=minY, y=height, z=maxAbsX
      uniform vec4 uRipples[${MAX_RIPPLES}];    // xyz=localPos, w=birthTime
      uniform vec4 uRippleDirs[${MAX_RIPPLES}]; // xy=localBrushSwipeDir, z=localNormalZ, w=strength

      vec3 calcClothOffset(vec3 p) {
        float ny = clamp((p.y - uMeta.x) / uMeta.y, 0.0, 1.0);
        float nx = abs(p.x) / uMeta.z;

        // Collar top stays grounded; torso & sleeves fold naturally
        float collarPin = 1.0 - smoothstep(0.88, 1.0, ny) * 0.8;

        // Interactive cursor air-stream: shifts ambient wind creases + sculpts smooth new directional fabric folds
        vec2 windPhaseShift = vec2(0.0);
        vec3 foldOff = vec3(0.0);

        for (int i = 0; i < ${MAX_RIPPLES}; i++) {
          float birth = uRipples[i].w;
          float age = uTime - birth;
          if (birth > 0.0 && age >= 0.0 && age < 1.9) {
            vec3 dVec = p - uRipples[i].xyz;
            float d2 = dot(dVec, dVec);
            if (d2 < 0.22) {
              // Smooth envelope: gentle swell in, gradual cloth settle (zero jitter/vibration!)
              float envIn = smoothstep(0.0, 0.22, age);
              float envOut = exp(-age * 1.65);
              float spatial = exp(-d2 * 16.5);
              float str = uRippleDirs[i].w * envIn * envOut * spatial * collarPin;

              vec2 swipe = uRippleDirs[i].xy;
              // Gently push the ambient air-fold phase along the cursor brush direction
              windPhaseShift += swipe * str * 2.4;

              // Sculpt a smooth, elongated cotton crease perpendicular to the brush stroke (one broad crest + soft trough)
              float along = dot(dVec.xy, swipe) - age * 0.14;
              float across = dVec.x * (-swipe.y) + dVec.y * swipe.x;
              float creaseProfile = sin(along * 15.0) * exp(-along * along * 28.0) * exp(-across * across * 14.0);
              float pillowBillow = exp(-d2 * 22.0) * 0.42;

              float zSign = uRippleDirs[i].z >= 0.0 ? 1.0 : -1.0;
              foldOff.z += zSign * (creaseProfile * 0.022 + pillowBillow * 0.011) * str;
              foldOff.xy += swipe * (creaseProfile * 0.008 + pillowBillow * 0.006) * str;
            }
          }
        }

        // Ambient natural air creases (manipulated smoothly by cursor windPhaseShift)
        float hemW = pow(1.0 - smoothstep(0.0, 0.78, ny), 1.45);
        float cuffW = smoothstep(0.60, 0.96, nx) * smoothstep(0.26, 0.62, ny) * 0.55;
        float windW = min(1.0, hemW + cuffW + length(windPhaseShift) * 0.18);

        vec3 off = foldOff;
        if (windW > 0.002) {
          vec2 fp = p.xy - windPhaseShift * 0.08;
          float r1 = sin(fp.x * 16.0 - fp.y * 7.5 + uTime * 2.1 + p.z * 9.0);
          float r2 = sin(fp.x * 26.0 + fp.y * 12.0 - uTime * 2.9 + 1.4) * 0.42;
          float r3 = cos(fp.y * 19.0 - uTime * 1.65 + fp.x * 10.0) * 0.35;
          float breeze = (r1 + r2 + r3) * 0.0046 * uWind * windW;
          float side = sin(fp.y * 12.0 + uTime * 1.85 + fp.x * 8.0) * 0.002 * uWind * windW;
          off.x += side * (p.x >= 0.0 ? 1.0 : -1.0);
          off.y += breeze * 0.22;
          off.z += breeze;
        }

        return off;
      }`
    );

    // Perturb normals analytically on GPU so lighting shimmers crisply over every ripple
    shader.vertexShader = shader.vertexShader.replace(
      '#include <beginnormal_vertex>',
      `#include <beginnormal_vertex>
      float _eps = 0.008;
      vec3 _o0 = calcClothOffset(position);
      vec3 _ox = calcClothOffset(position + vec3(_eps, 0.0, 0.0)) - _o0;
      vec3 _oy = calcClothOffset(position + vec3(0.0, _eps, 0.0)) - _o0;
      objectNormal = normalize(objectNormal - vec3(_ox.z, _oy.z, 0.0) * (1.8 / _eps) * 0.007);`
    );

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      transformed += _o0;`
    );
  };
  material.needsUpdate = true;
}

export function initHeroTee3D(onSnapshotReady) {
  const container = document.getElementById('hero-3d-canvas');
  if (!container) return;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 30);
  camera.position.set(0, 0.0, 2.72);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.5;

  scene.add(new THREE.HemisphereLight(0xf4f6ff, 0x141416, 0.72));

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

  // Shared GPU uniforms for both shirt & chest decal (stay 100% locked together!)
  const sharedUniforms = {
    uTime: { value: 0 },
    uWind: { value: 1.0 },
    uMeta: { value: new THREE.Vector3(-0.35, 0.61, 0.32) },
    uRipples: { value: Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector4(0, 0, 0, -99)) },
    uRippleDirs: { value: Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector4(0, 0, 1, 1)) }
  };

  let rippleCursor = 0;
  let shirtMeshRef = null;
  const raycaster = new THREE.Raycaster();
  const ndcPointer = new THREE.Vector2();
  let lastRippleTime = 0;
  const lastHitLocal = new THREE.Vector3(99, 99, 99);
  let lastClientX = 0;
  let lastClientY = 0;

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
          sculptOversizedStreetFit(obj.geometry);
          const origMat = obj.material;
          const fabricMat = new THREE.MeshStandardMaterial({
            color: new THREE.Color('#161618'),
            aoMap: origMat?.aoMap || null,
            aoMapIntensity: 0.78,
            bumpMap: cottonBump,
            bumpScale: 0.0026,
            roughness: 0.93,
            metalness: 0.02,
            side: THREE.DoubleSide
          });
          attachClothShader(fabricMat, sharedUniforms);
          obj.material = fabricMat;
        }
      });

      if (!shirtMesh) return;
      shirtMeshRef = shirtMesh;

      const localBox = shirtMesh.geometry.boundingBox;
      sharedUniforms.uMeta.value.set(
        localBox.min.y,
        localBox.max.y - localBox.min.y,
        Math.max(Math.abs(localBox.min.x), Math.abs(localBox.max.x))
      );

      shirtMesh.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(shirtMesh);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());

      const chestPos = new THREE.Vector3(
        center.x,
        center.y + size.y * 0.145,
        box.max.z + 0.012
      );
      const chestSize = new THREE.Vector3(size.x * 0.195, size.x * 0.195 * (768 / 1024), 0.2);

      const decalGeo = new DecalGeometry(shirtMesh, chestPos, new THREE.Euler(0, 0, 0), chestSize);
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
      attachClothShader(decalMat, sharedUniforms);
      const decalMesh = new THREE.Mesh(decalGeo, decalMat);

      const assembly = new THREE.Group();
      assembly.add(root);
      assembly.add(decalMesh);
      assembly.position.set(-center.x, -center.y, -center.z);

      const normScale = 1.06 / size.y;
      const wrapper = new THREE.Group();
      wrapper.scale.setScalar(normScale);
      wrapper.add(assembly);
      teeModel.add(wrapper);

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

  // Rotation physics: slow idle + scroll acceleration/direction reversal + drag + raycasted ripples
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

  window.addEventListener(
    'mousemove',
    e => {
      const moveX = e.clientX - lastClientX;
      const moveY = e.clientY - lastClientY;
      const moveDist = Math.hypot(moveX, moveY);
      lastClientX = e.clientX;
      lastClientY = e.clientY;

      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
      if (isDragging) {
        const dx = e.clientX - dragLastX;
        dragLastX = e.clientX;
        teePivot.rotation.y += dx * 0.011;
        dragVel = dx * 0.055;
        if (Math.abs(dx) > 1) direction = dx > 0 ? 1 : -1;
      }

      const nowSec = performance.now() * 0.001;
      if (shirtMeshRef && moveDist > 2.0 && nowSec - lastRippleTime > 0.055) {
        const rect = container.getBoundingClientRect();
        if (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        ) {
          ndcPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          ndcPointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(ndcPointer, camera);
          const hits = raycaster.intersectObject(shirtMeshRef, false);
          if (hits.length > 0) {
            const hit = hits[0];
            const localPt = shirtMeshRef.worldToLocal(hit.point.clone());
            if (localPt.distanceTo(lastHitLocal) > 0.025 || nowSec - lastRippleTime > 0.18) {
              // Convert screen swipe vector into mesh-local XY direction so creases fold along the brush stroke
              const prevPt = lastHitLocal.x < 50 ? lastHitLocal : localPt;
              let sdx = localPt.x - prevPt.x;
              let sdy = localPt.y - prevPt.y;
              const slen = Math.hypot(sdx, sdy);
              if (slen > 0.005) {
                sdx /= slen;
                sdy /= slen;
              } else {
                sdx = moveX / moveDist;
                sdy = -moveY / moveDist;
              }
              lastHitLocal.copy(localPt);
              lastRippleTime = nowSec;
              const nz = hit.face ? hit.face.normal.z : 1;
              const str = THREE.MathUtils.clamp(0.7 + moveDist * 0.02, 0.7, 1.55);
              sharedUniforms.uRipples.value[rippleCursor].set(localPt.x, localPt.y, localPt.z, nowSec);
              sharedUniforms.uRippleDirs.value[rippleCursor].set(sdx, sdy, nz, str);
              rippleCursor = (rippleCursor + 1) % MAX_RIPPLES;
            }
          }
        }
      }
    },
    { passive: true }
  );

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

    const tSec = now * 0.001;
    teeModel.position.y = 0.04 + Math.sin(tSec * 1.15) * 0.02;

    const targetTiltX = THREE.MathUtils.clamp(pointerY * 0.11, -0.14, 0.14);
    const targetTiltZ = THREE.MathUtils.clamp(-pointerX * 0.05, -0.06, 0.06);
    teePivot.rotation.x += (targetTiltX - teePivot.rotation.x) * 0.055;
    teePivot.rotation.z += (targetTiltZ - teePivot.rotation.z) * 0.055;

    sharedUniforms.uTime.value = tSec;
    sharedUniforms.uWind.value = 1.0 + Math.min(1.4, Math.abs(scrollBoost) * 0.22);

    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
}
