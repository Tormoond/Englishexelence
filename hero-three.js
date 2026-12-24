/*
 * Hero intro animation (three.js) — "from a drop"
 *
 * 1) Photo: a small living drop appears in the middle of the photo frame and grows;
 *    inside it the photo zooms out from close-up to its normal framing.
 * 2) Mint shape behind the photo: grows the same way from a drop (WebGL colour fill).
 * 3) Outlines (spark, note, arrow, speech bubbles, badge): one by one a coloured drop
 *    "splashes" on each element's spot and the element zooms out of it (scale/opacity
 *    are driven from the same three.js render loop).
 *
 * The real DOM elements stay in the page: they are the fallback and take over at the end,
 * then every canvas/renderer is disposed. index.html adds html.hero-anim-pending before
 * first paint (only when motion is allowed); if anything fails, the static hero shows.
 */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';

// colours are passed through untouched (raw sRGB), so they match the CSS exactly
THREE.ColorManagement.enabled = false;

const root = document.documentElement;
const showStatic = () => root.classList.remove('hero-anim-pending');

/* ---------- timeline (ms) ---------- */
const PHOTO = { start: 0, grow: 1500, zoom: 1900 };
const SHAPE = { start: 800, grow: 1200 };
const ITEMS = [
  // selector, colour of its splash drop
  ['.spark-hero', '#3fbf6b'],
  ['.hand-note', '#b9ecc9'],
  ['.hand-arrow', '#b9ecc9'],
  ['.bubble-b', '#3fbf6b'],
  ['.bubble-a', '#b9ecc9'],
  ['.hero-badge', '#3fbf6b'],
];
const ITEM_START = 1500;
const ITEM_GAP = 160;
const SPLASH_GROW = 420;
const SPLASH_FADE = 320;
const ITEM_ZOOM = 650;
const ITEM_DELAY = 170; // element starts zooming this long after its splash
const SPLASH_ALPHA = 0.55; // splashes are light: the element is the star, the drop is the cue

/* ---------- easing ---------- */
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);
const easeOutBack = (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };

/* ---------- drop shader (photo, mint fill and splashes share it) ---------- */
const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  uniform sampler2D uTex;
  uniform float uUseTex;   // 1 = photo, 0 = flat colour
  uniform vec3  uColor;
  uniform float uP;        // eased growth 0 -> 1
  uniform float uT;        // seconds, for the wobble
  uniform float uAspect;   // width / height of the quad
  uniform float uMaxR;     // radius that fully covers the quad
  uniform float uFade;     // overall alpha
  uniform float uZoom;     // photo zoom (1 = normal framing)
  uniform vec2  uScale;    // object-fit: cover scale
  uniform vec2  uOffset;   // object-fit: cover offset
  varying vec2 vUv;

  void main() {
    vec2 q = vUv - 0.5;
    q.x *= uAspect;                       // keep the drop round in pixels
    float r = length(q);
    float a = atan(q.y, q.x);

    float rad = uMaxR * uP;
    // living edge: a few sine waves, calmer as the drop grows
    float wob = (0.035 * sin(a * 3.0 + uT * 5.0)
               + 0.020 * sin(a * 5.0 - uT * 7.0)
               + 0.012 * sin(a * 8.0 + uT * 3.0)) * (1.0 - 0.85 * uP);
    float edge = rad + wob * min(1.0, rad * 6.0);
    float mask = 1.0 - smoothstep(edge - 0.006, edge + 0.006, r);

    vec3 col = uColor;
    if (uUseTex > 0.5) {
      vec2 uv = (vUv - 0.5) / uZoom + 0.5;
      col = texture2D(uTex, uv * uScale + uOffset).rgb;
    }
    // glossy rim of the drop while it is still small
    float rim = smoothstep(edge - 0.05, edge, r) * mask;
    col = mix(col, vec3(1.0), rim * 0.35 * (1.0 - uP));

    float alpha = mask * uFade;
    gl_FragColor = vec4(col * alpha, alpha);   // premultiplied
  }
`;

function dropMaterial({ tex = null, color = '#b9ecc9' } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTex: { value: tex },
      uUseTex: { value: tex ? 1 : 0 },
      uColor: { value: new THREE.Color(color) },
      uP: { value: 0 },
      uT: { value: 0 },
      uAspect: { value: 1 },
      uMaxR: { value: 0.75 },
      uFade: { value: 1 },
      uZoom: { value: 1 },
      uScale: { value: new THREE.Vector2(1, 1) },
      uOffset: { value: new THREE.Vector2(0, 0) },
    },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
  });
}

function makeRenderer(container, className) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, premultipliedAlpha: true }); // drop edges are already smoothed in the shader
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); // a soft drop needs no 2x/3x pixels
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.className = className;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);
  return renderer;
}

/* A full-size layer inside a container (the container's CSS border-radius clips it). */
function makeFillLayer(container, material) {
  const renderer = makeRenderer(container, 'hero-canvas');
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0, 1);
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material));
  const size = () => {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    material.uniforms.uAspect.value = aspect;
    material.uniforms.uMaxR.value = Math.sqrt((aspect / 2) ** 2 + 0.25) + 0.06; // corner + wobble
    return { w, h };
  };
  size();
  return { renderer, scene, camera, size, material };
}

/* ---------- main ---------- */
async function main() {
  // injected from <head>, so it may run before the page is parsed
  if (document.readyState === "loading") await new Promise((r) => document.addEventListener("DOMContentLoaded", r, { once: true }));
  if (!root.classList.contains("hero-anim-pending")) return; // intro skipped or timed out
  const visual = document.querySelector('.hero-visual');
  const box = visual && visual.querySelector('.hero-photo');
  const img = box && box.querySelector('img');
  const shape = visual && visual.querySelector('.hero-shape');
  if (!box || !img || !shape) return showStatic();

  const probe = document.createElement('canvas');
  if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) return showStatic();

  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin('anonymous');
  const tex = await loader.loadAsync(img.currentSrc || img.src);
  tex.colorSpace = THREE.NoColorSpace; // raw sRGB in/out: same colours as the <img>
  tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;

  // the safety timer in index.html may already have shown the static hero
  if (!root.classList.contains('hero-anim-pending')) { tex.dispose(); return; }
  window.__heroAnimStarted = true;

  /* layer 1: photo drop inside the blob-clipped photo frame */
  const photoMat = dropMaterial({ tex });
  const photo = makeFillLayer(box, photoMat);
  const fitPhoto = () => {
    const { w, h } = photo.size();
    const imgA = tex.image.width / tex.image.height;
    const boxA = w / h;
    const sx = imgA > boxA ? boxA / imgA : 1;
    const sy = imgA > boxA ? 1 : imgA / boxA;
    const pos = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
    const px = isNaN(pos[0]) ? 0.5 : pos[0];
    const py = isNaN(pos[1]) ? 0.5 : pos[1];
    photoMat.uniforms.uScale.value.set(sx, sy);
    photoMat.uniforms.uOffset.value.set((1 - sx) * px, (1 - sy) * (1 - py)); // uv y points up
  };
  fitPhoto();

  /* layer 2: mint drop inside the mint shape */
  const shapeMat = dropMaterial({ color: getComputedStyle(shape).backgroundColor || '#b9ecc9' });
  const mint = makeFillLayer(shape, shapeMat);

  /* layer 3: splash drops for the small outlines (overlay larger than the visual) */
  const splashR = makeRenderer(visual, 'hero-splash');
  const splashScene = new THREE.Scene();
  const splashCam = new THREE.OrthographicCamera(0, 1, 0, 1, -10, 10); // y down, pixel units
  const items = ITEMS.map(([sel, color], i) => {
    const el = visual.querySelector(sel);
    if (!el) return null;
    const mat = dropMaterial({ color });
    mat.uniforms.uMaxR.value = 0.5;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
    mesh.visible = false;
    splashScene.add(mesh);
    el.style.opacity = '0';
    return { el, mat, mesh, start: ITEM_START + i * ITEM_GAP, done: false };
  }).filter(Boolean);

  const layoutSplash = () => {
    const ov = splashR.domElement.getBoundingClientRect();
    splashR.setSize(ov.width, ov.height, false);
    splashCam.right = ov.width; splashCam.bottom = ov.height; splashCam.updateProjectionMatrix();
    items.forEach((it) => {
      const r = it.el.getBoundingClientRect();
      const d = Math.max(r.width, r.height) * 1.08;
      it.mesh.position.set(r.left + r.width / 2 - ov.left, r.top + r.height / 2 - ov.top, 0);
      it.mesh.scale.set(d, d, 1);
    });
  };
  layoutSplash();

  const onResize = () => { fitPhoto(); mint.size(); layoutSplash(); };
  window.addEventListener('resize', onResize);

  /* hand-over state: DOM versions hidden, WebGL draws them */
  box.classList.add('hero-img-hidden');
  shape.classList.add('hero-shape-hidden');
  showStatic(); // pending class off; the pieces above are hidden individually

  const t0 = performance.now();
  let photoHanded = false, shapeHanded = false;
  const END = ITEM_START + (items.length - 1) * ITEM_GAP + ITEM_DELAY + ITEM_ZOOM;

  const frame = (now) => {
    const t = now - t0;
    const secs = t / 1000;

    /* photo: drop grows, photo zooms from close-up to normal framing */
    photoMat.uniforms.uT.value = secs;
    photoMat.uniforms.uP.value = easeOutCubic(clamp01((t - PHOTO.start) / PHOTO.grow));
    photoMat.uniforms.uZoom.value = 1 + 0.7 * (1 - easeOutCubic(clamp01((t - PHOTO.start) / PHOTO.zoom)));
    if (!photoHanded) photo.renderer.render(photo.scene, photo.camera);
    if (!photoHanded && t >= PHOTO.zoom) {
      photoHanded = true;
      box.classList.remove('hero-img-hidden'); // crisp <img> fades in over the identical last frame
    }

    /* mint shape */
    shapeMat.uniforms.uT.value = secs;
    shapeMat.uniforms.uP.value = easeOutCubic(clamp01((t - SHAPE.start) / SHAPE.grow));
    if (!shapeHanded) mint.renderer.render(mint.scene, mint.camera);
    if (!shapeHanded && t >= SHAPE.start + SHAPE.grow) {
      shapeHanded = true;
      shape.classList.remove('hero-shape-hidden');
    }

    /* outlines: splash drop, then the element zooms out of it */
    items.forEach((it) => {
      const local = t - it.start;
      it.mat.uniforms.uT.value = secs;
      it.mat.uniforms.uP.value = easeOutCubic(clamp01(local / SPLASH_GROW));
      const fade = 1 - clamp01((local - SPLASH_GROW + 60) / SPLASH_FADE);
      it.mat.uniforms.uFade.value = fade * SPLASH_ALPHA;
      it.mesh.visible = local > 0 && fade > 0;
      if (it.done) return;
      const k = clamp01((local - ITEM_DELAY) / ITEM_ZOOM);
      if (k <= 0) return;
      it.el.style.opacity = String(clamp01(k * 2.2));
      it.el.style.scale = String(0.15 + 0.85 * easeOutBack(k));
      if (k >= 1) { it.el.style.opacity = ''; it.el.style.scale = ''; it.done = true; }
    });
    splashR.render(splashScene, splashCam);

    if (t < END + 50) { requestAnimationFrame(frame); return; }

    /* everything is back to plain DOM: free the GPU */
    setTimeout(() => {
      window.removeEventListener('resize', onResize);
      [photo, mint].forEach((l) => { l.renderer.domElement.remove(); l.material.dispose(); l.renderer.dispose(); });
      items.forEach((it) => { it.mat.dispose(); it.mesh.geometry.dispose(); });
      splashR.domElement.remove();
      splashR.dispose();
      tex.dispose();
    }, 500);
  };
  requestAnimationFrame(frame);
}

main().catch(() => {
  // anything went wrong: make sure every piece is visible again
  document.querySelectorAll('.hero-visual [style]').forEach((el) => { el.style.opacity = ''; el.style.scale = ''; });
  document.querySelectorAll('.hero-img-hidden, .hero-shape-hidden').forEach((el) => el.classList.remove('hero-img-hidden', 'hero-shape-hidden'));
  showStatic();
});
