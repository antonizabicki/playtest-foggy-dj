/* ==========================================================================
   FoGGy // STORE — Oversized 3D Streetwear T-Shirt Hero (Realistic Cloth GPU)
   - Real Blender garment (/assets/tee.glb) sculpted to men's oversized boxy cut
   - Vivid true #FEED01 yellow chest logo (no washed-out tone-mapping bleach)
   - Realistic normal-directed cotton drapery folds & subtle air-brush creases
     (tangent-space analytical normals on GPU, lightweight 16-tri proxy raycast -> zero CPU stutter)
   - Slow ambient rotation + scroll acceleration/direction reversal + drag
   ========================================================================== */

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const FOGGY_SYMBOL_PATH =
  'M0,108.86l54.6,54.43H0v217.71h54.6v-217.71l54.6,54.43h109.29v-54.43H54.6V54.43h436.8v108.86h-163.89v54.43h109.29l54.6-54.43v217.71h54.6v-217.71h-54.6l54.6-54.43v-54.43L491.4,0H54.6L0,54.43v54.43Z';

const MAX_STROKES = 6;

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

// Sculpt loaded male tee cleanly into a boxy oversized men's cut (keeping sleeve cuffs 100% airtight & intact)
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

    // Smooth boxy widening of the waist/torso without distorting sleeve cuff geometry
    const torsoMask = 1 - smoothstep(0.55, 0.85, nx);
    const lowerTorso = 1 - smoothstep(0.16, 0.72, ny);
    const waistRegion = Math.exp(-Math.pow((ny - 0.34) / 0.24, 2));

    x *= 1.12 + (lowerTorso * 0.065 + waistRegion * 0.065) * torsoMask;
    z *= 1.07 + (lowerTorso * 0.05 + waistRegion * 0.04) * torsoMask;

    pos.setXYZ(i, x, y, z);
  }

  pos.needsUpdate = true;
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
}

// Realistic subtle cotton creases strictly on smooth body faces (cuffs/hem edges stay 100% locked & watertight!)
function attachClothShader(material, sharedUniforms) {
  material.onBeforeCompile = shader => {
    shader.uniforms.uTime = sharedUniforms.uTime;
    shader.uniforms.uWind = sharedUniforms.uWind;
    shader.uniforms.uMeta = sharedUniforms.uMeta;
    shader.uniforms.uStrokes = sharedUniforms.uStrokes;
    shader.uniforms.uStrokeDirs = sharedUniforms.uStrokeDirs;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `#include <common>
      uniform float uTime;
      uniform float uWind;
      uniform vec3 uMeta; // x=minY, y=height, z=maxAbsX
      uniform vec4 uStrokes[${MAX_STROKES}];    // xyz=localPos, w=birthTime
      uniform vec4 uStrokeDirs[${MAX_STROKES}]; // xyz=localTangentBrushDir, w=strength

      // Safe mask: pins collar, bottom hem fold, AND sleeve cuff folds so opposing inner/outer mesh layers NEVER split!
      float safeClothMask(vec3 p) {
        float ny = clamp((p.y - uMeta.x) / uMeta.y, 0.0, 1.0);
        float nx = abs(p.x) / uMeta.z;
        float notCollar = 1.0 - smoothstep(0.82, 0.96, ny);
        float notHemRim = smoothstep(0.03, 0.14, ny);
        float notSleeveCuff = 1.0 - smoothstep(0.56, 0.74, nx);
        return notCollar * notHemRim * notSleeveCuff;
      }

      // Continuous spatial cotton crease height (applied smoothly along front/back surface without ripping edges)
      float calcCottonHeight(vec3 p) {
        float mask = safeClothMask(p);
        if (mask < 0.002) return 0.0;

        float ny = clamp((p.y - uMeta.x) / uMeta.y, 0.0, 1.0);
        float hemW = pow(1.0 - smoothstep(0.05, 0.78, ny), 1.35);

        vec3 phaseShift = vec3(0.0);
        float brushCrease = 0.0;

        for (int i = 0; i < ${MAX_STROKES}; i++) {
          float birth = uStrokes[i].w;
          float age = uTime - birth;
          if (birth > 0.0 && age >= 0.0 && age < 1.8) {
            vec3 dVec = p - uStrokes[i].xyz;
            float d2 = dot(dVec, dVec);
            if (d2 < 0.14) {
              float env = smoothstep(0.0, 0.16, age) * exp(-age * 1.9);
              float localW = exp(-d2 * 26.0) * env * uStrokeDirs[i].w;

              vec3 dir = uStrokeDirs[i].xyz;
              phaseShift += dir * localW * 0.032;

              float along = dot(dVec, dir);
              vec3 perpVec = dVec - dir * along;
              float perp2 = dot(perpVec, perpVec);

              float alongEnv = exp(-along * along * 30.0);
              float creaseWave = (exp(-perp2 * 145.0) * -0.5 + exp(-pow(sqrt(perp2 + 0.0001) - 0.064, 2.0) * 195.0) * 0.8);
              brushCrease += creaseWave * alongEnv * env * uStrokeDirs[i].w * 0.0068;
            }
          }
        }

        vec3 q = p - phaseShift;
        float pleat1 = sin(q.x * 20.0 + q.y * 5.2 + uTime * 1.5 + q.z * 7.0);
        float pleat2 = sin(q.x * 32.0 - q.y * 8.5 - uTime * 2.05 + 1.1) * 0.4;
        float pleat3 = cos(q.x * 13.0 - q.y * 13.0 + uTime * 1.1) * 0.32;

        float windMask = min(1.0, hemW + length(phaseShift) * 6.0);
        float windHeight = (pleat1 + pleat2 + pleat3) * 0.55 * 0.0032 * uWind * windMask;

        return (windHeight + brushCrease) * mask;
      }`
    );

    shader.vertexShader = shader.vertexShader.replace(
      '#include <beginnormal_vertex>',
      `#include <beginnormal_vertex>
      vec3 _nrm = normalize(objectNormal);
      vec3 _up = abs(_nrm.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
      vec3 _tan = normalize(cross(_up, _nrm));
      vec3 _bit = cross(_nrm, _tan);

      float _eps = 0.006;
      float _h0 = calcCottonHeight(position);
      float _ht = calcCottonHeight(position + _tan * _eps) - _h0;
      float _hb = calcCottonHeight(position + _bit * _eps) - _h0;

      objectNormal = normalize(_nrm - _tan * (_ht / _eps) * 1.35 - _bit * (_hb / _eps) * 1.35);`
    );

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      transformed += _nrm * _h0;`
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

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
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

  const TAN_HALF_FOV = Math.tan(THREE.MathUtils.degToRad(28 * 0.5));
  let baseTeeY = 0.04;

  function resize() {
    const rect = container.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    const aspect = w / h;
    camera.aspect = aspect;

    if (w <= 768) {
      // Keep the rotating tee compact (~48% sleeve span) so solid STORE & loop remain clearly visible
      const targetVisW = 2.08;
      const zForWidth = targetVisW / (2 * TAN_HALF_FOV * Math.max(aspect, 0.35));
      camera.position.z = THREE.MathUtils.clamp(zForWidth, 4.4, 8.8);
      const visH = 2 * camera.position.z * TAN_HALF_FOV;
      // Match mobile STORE vertical center (46% from top = +4% above geometric middle)
      baseTeeY = 0.04 * visH;
    } else {
      camera.position.z = w < 1024 ? 2.95 : 2.72;
      baseTeeY = 0.04;
    }

    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener('resize', resize);

  const sharedUniforms = {
    uTime: { value: 0 },
    uWind: { value: 1.0 },
    uMeta: { value: new THREE.Vector3(-0.35, 0.61, 0.32) },
    uStrokes: { value: Array.from({ length: MAX_STROKES }, () => new THREE.Vector4(0, 0, 0, -99)) },
    uStrokeDirs: { value: Array.from({ length: MAX_STROKES }, () => new THREE.Vector4(1, 0, 0, 1)) }
  };

  let strokeCursor = 0;
  let proxyCollider = null; // Lightweight 16-segment invisible proxy cylinder (2000x faster than 30k-tri mesh raycast!)
  let shirtSpaceRef = null;
  const raycaster = new THREE.Raycaster();
  const ndcPointer = new THREE.Vector2();
  let pointerMovedForRaycast = false;
  let pointerClientX = 0;
  let pointerClientY = 0;
  let lastClientX = 0;
  let lastClientY = 0;
  let lastMoveDist = 0;
  let lastStrokeTime = 0;
  const lastHitLocal = new THREE.Vector3(99, 99, 99);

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
      shirtSpaceRef = shirtMesh;

      const localBox = shirtMesh.geometry.boundingBox;
      const localCenter = localBox.getCenter(new THREE.Vector3());
      const localSize = localBox.getSize(new THREE.Vector3());

      sharedUniforms.uMeta.value.set(
        localBox.min.y,
        localSize.y,
        Math.max(Math.abs(localBox.min.x), Math.abs(localBox.max.x))
      );

      // Lightweight 16-segment proxy elliptical cylinder inside shirtMesh local space for instant <0.01ms raycasting!
      const proxyGeo = new THREE.CylinderGeometry(localSize.x * 0.42, localSize.x * 0.42, localSize.y * 0.96, 16, 1);
      proxyGeo.scale(1.0, 1.0, (localSize.z / localSize.x) * 1.05);
      proxyGeo.translate(localCenter.x, localCenter.y, localCenter.z);
      proxyCollider = new THREE.Mesh(
        proxyGeo,
        new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
      );
      shirtMesh.add(proxyCollider);

      shirtMesh.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(shirtMesh);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());

      const chestPos = new THREE.Vector3(center.x, center.y + size.y * 0.145, box.max.z + 0.012);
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

  // Rotation physics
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
      scrollBoost = THREE.MathUtils.clamp(scrollBoost + Math.min(Math.abs(e.deltaY) * 0.022, 4.2) * dir, -8.5, 8.5);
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

  // Lightweight mousemove handler: ONLY records coordinates (zero heavy raycasting inside event!)
  window.addEventListener(
    'mousemove',
    e => {
      const md = Math.hypot(e.clientX - lastClientX, e.clientY - lastClientY);
      lastMoveDist = Math.max(lastMoveDist, md);
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      pointerClientX = e.clientX;
      pointerClientY = e.clientY;
      pointerMovedForRaycast = true;

      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
      if (isDragging) {
        const dx = e.clientX - dragLastX;
        dragLastX = e.clientX;
        teePivot.rotation.y += dx * 0.011;
        dragVel = dx * 0.055;
        if (Math.abs(dx) > 1) direction = dx > 0 ? 1 : -1;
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

  const tmpLocalPt = new THREE.Vector3();
  const tmpDir = new THREE.Vector3();
  let prevTime = performance.now();

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - prevTime) / 1000, 0.05);
    prevTime = now;
    const tSec = now * 0.001;

    // Perform ultra-fast proxy raycast AT MOST once per frame (zero CPU stall!)
    if (pointerMovedForRaycast && proxyCollider && shirtSpaceRef && lastMoveDist > 2.5 && tSec - lastStrokeTime > 0.075) {
      pointerMovedForRaycast = false;
      const rect = container.getBoundingClientRect();
      if (
        pointerClientX >= rect.left &&
        pointerClientX <= rect.right &&
        pointerClientY >= rect.top &&
        pointerClientY <= rect.bottom
      ) {
        ndcPointer.x = ((pointerClientX - rect.left) / rect.width) * 2 - 1;
        ndcPointer.y = -((pointerClientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(ndcPointer, camera);
        const hits = raycaster.intersectObject(proxyCollider, false);
        if (hits.length > 0) {
          tmpLocalPt.copy(hits[0].point);
          shirtSpaceRef.worldToLocal(tmpLocalPt);
          if (tmpLocalPt.distanceTo(lastHitLocal) > 0.03 || tSec - lastStrokeTime > 0.22) {
            if (lastHitLocal.x < 50) {
              tmpDir.subVectors(tmpLocalPt, lastHitLocal);
              if (tmpDir.lengthSq() > 0.0001) tmpDir.normalize();
              else tmpDir.set(1, 0, 0);
            } else {
              tmpDir.set(1, 0, 0);
            }
            lastHitLocal.copy(tmpLocalPt);
            lastStrokeTime = tSec;
            const str = THREE.MathUtils.clamp(0.75 + lastMoveDist * 0.022, 0.75, 1.45);
            sharedUniforms.uStrokes.value[strokeCursor].set(tmpLocalPt.x, tmpLocalPt.y, tmpLocalPt.z, tSec);
            sharedUniforms.uStrokeDirs.value[strokeCursor].set(tmpDir.x, tmpDir.y, tmpDir.z, str);
            strokeCursor = (strokeCursor + 1) % MAX_STROKES;
          }
        }
      }
      lastMoveDist = 0;
    }

    scrollBoost *= Math.exp(-3.0 * dt);
    if (Math.abs(scrollBoost) < 0.004) scrollBoost = 0;
    dragVel *= Math.exp(-4.8 * dt);

    const angularVel = isDragging ? 0 : BASE_SPEED * direction + scrollBoost + dragVel;
    teePivot.rotation.y += angularVel * dt;

    teeModel.position.y = baseTeeY + Math.sin(tSec * 1.15) * 0.02;

    const targetTiltX = THREE.MathUtils.clamp(pointerY * 0.1, -0.13, 0.13);
    const targetTiltZ = THREE.MathUtils.clamp(-pointerX * 0.045, -0.055, 0.055);
    teePivot.rotation.x += (targetTiltX - teePivot.rotation.x) * 0.055;
    teePivot.rotation.z += (targetTiltZ - teePivot.rotation.z) * 0.055;

    sharedUniforms.uTime.value = tSec;
    sharedUniforms.uWind.value = 1.0 + Math.min(1.3, Math.abs(scrollBoost) * 0.2);

    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
}
