import * as THREE from "three";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js";

// ========================================
// VEXORA® — COOL STATION X
// Interactive Three.js concept experience
// ========================================

const canvas = document.getElementById("productCanvas");
const stage = document.getElementById("threeStage");
const loading = document.getElementById("threeLoading");

if (!canvas || !stage) {
  console.warn("VEXORA 3D: Canvas or stage element was not found.");
} else {
  initVexoraScene();
}

function initVexoraScene() {
  const scene = new THREE.Scene();
  scene.background = null;

  const camera = new THREE.PerspectiveCamera(
    35,
    stage.clientWidth / stage.clientHeight,
    0.1,
    100
  );

  camera.position.set(7, 5, 9);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance"
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(stage.clientWidth, stage.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  // -----------------------------
  // MATERIALS
  // -----------------------------

  const blackMaterial = new THREE.MeshStandardMaterial({
    color: 0x181b1d,
    metalness: 0.75,
    roughness: 0.3
  });

  const darkMaterial = new THREE.MeshStandardMaterial({
    color: 0x292d30,
    metalness: 0.6,
    roughness: 0.35
  });

  const limeMaterial = new THREE.MeshStandardMaterial({
    color: 0xc7f36b,
    emissive: 0x526c20,
    emissiveIntensity: 0.8,
    metalness: 0.45,
    roughness: 0.28
  });

  const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x777f80,
    metalness: 0.9,
    roughness: 0.2
  });

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x343b3c,
    metalness: 0.4,
    roughness: 0.12,
    transparent: true,
    opacity: 0.85,
    clearcoat: 1
  });

  // -----------------------------
  // PRODUCT GROUP
  // -----------------------------

  const product = new THREE.Group();
  scene.add(product);

  // Main vertical tower
  const towerGeometry = new THREE.BoxGeometry(2.2, 4.4, 1.5);
  const tower = new THREE.Mesh(towerGeometry, blackMaterial);

  tower.position.y = 2.2;
  tower.castShadow = true;
  tower.receiveShadow = true;
  product.add(tower);

  // Front panel
  const frontPanel = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 4.05, 0.08),
    darkMaterial
  );

  frontPanel.position.set(0, 2.2, 0.79);
  product.add(frontPanel);

  // Top cap
  const topCap = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 0.16, 1.6),
    metalMaterial
  );

  topCap.position.y = 4.43;
  product.add(topCap);

  // Bottom base
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(2.65, 0.25, 1.9),
    blackMaterial
  );

  base.position.y = 0.1;
  product.add(base);

  // Lime accent strip
  const accentStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 3.8, 0.04),
    limeMaterial
  );

  accentStrip.position.set(0.91, 2.2, 0.86);
  product.add(accentStrip);

  // Secondary accent
  const accentStrip2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 2.7, 0.04),
    limeMaterial
  );

  accentStrip2.position.set(-0.91, 2.2, 0.86);
  product.add(accentStrip2);

  // -----------------------------
  // FRONT FAN DETAIL
  // -----------------------------

  const fanGroup = new THREE.Group();
  fanGroup.position.set(0, 2.65, 0.91);
  product.add(fanGroup);

  const fanOuter = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.07, 12, 64),
    limeMaterial
  );

  fanGroup.add(fanOuter);

  const fanInner = new THREE.Mesh(
    new THREE.CylinderGeometry(0.49, 0.49, 0.05, 48),
    blackMaterial
  );

  fanInner.rotation.x = Math.PI / 2;
  fanInner.position.z = 0.01;
  fanGroup.add(fanInner);

  // Fan blades
  const blades = new THREE.Group();
  fanGroup.add(blades);

  for (let i = 0; i < 7; i++) {
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, 0.43, 0.035),
      metalMaterial
    );

    blade.position.y = 0.24;
    blade.rotation.z = (i / 7) * Math.PI * 2;
    blades.add(blade);
  }

  const fanCenter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.1, 32),
    limeMaterial
  );

  fanCenter.rotation.x = Math.PI / 2;
  fanCenter.position.z = 0.08;
  fanGroup.add(fanCenter);

  // -----------------------------
  // DISPLAY DETAILS
  // -----------------------------

  const display = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.42, 0.06),
    glassMaterial
  );

  display.position.set(0, 3.75, 0.88);
  product.add(display);

  const displayLine = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.035, 0.025),
    limeMaterial
  );

  displayLine.position.set(0, 3.76, 0.925);
  product.add(displayLine);

  // Small status lights
  for (let i = 0; i < 3; i++) {
    const light = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 16, 16),
      limeMaterial
    );

    light.position.set(-0.42 + i * 0.42, 1.25, 0.89);
    product.add(light);
  }

  // -----------------------------
  // SIDE DETAILS
  // -----------------------------

  const sidePanel = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 3.4, 1.15),
    glassMaterial
  );

  sidePanel.position.set(1.13, 2.3, 0);
  product.add(sidePanel);

  // Small ventilation lines
  for (let i = 0; i < 8; i++) {
    const vent = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, 0.055, 0.7),
      metalMaterial
    );

    vent.position.set(-0.5 + i * 0.14, 0.65, 0.87);
    product.add(vent);
  }

  // -----------------------------
  // HEADSET HOLDER CONCEPT
  // -----------------------------

  const holderStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.85, 24),
    metalMaterial
  );

  holderStem.position.set(-1.35, 3.5, 0);
  product.add(holderStem);

  const holderTop = new THREE.Mesh(
    new THREE.TorusGeometry(0.3, 0.055, 12, 32, Math.PI),
    limeMaterial
  );

  holderTop.rotation.z = Math.PI;
  holderTop.position.set(-1.35, 3.95, 0);
  product.add(holderTop);

  // -----------------------------
  // CONTROLLER DOCK DETAILS
  // -----------------------------

  const dock = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.18, 0.85),
    blackMaterial
  );

  dock.position.set(0, 0.35, 1.1);
  product.add(dock);

  for (let i = 0; i < 2; i++) {
    const chargingPoint = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.08, 24),
      limeMaterial
    );

    chargingPoint.position.set(-0.23 + i * 0.46, 0.48, 1.1);
    product.add(chargingPoint);
  }

  // -----------------------------
  // LIGHTING
  // -----------------------------

  const ambientLight = new THREE.AmbientLight(0xffffff, 1.3);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 3);
  keyLight.position.set(5, 8, 6);
  keyLight.castShadow = true;
  scene.add(keyLight);

  const limeLight = new THREE.PointLight(0xc7f36b, 35, 12);
  limeLight.position.set(-4, 3, 3);
  scene.add(limeLight);

  const rimLight = new THREE.PointLight(0x8ca6ff, 20, 12);
  rimLight.position.set(4, 2, -4);
  scene.add(rimLight);

  // -----------------------------
  // FLOOR / SHADOW
  // -----------------------------

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4.5, 64),
    new THREE.MeshBasicMaterial({
      color: 0xc7f36b,
      transparent: true,
      opacity: 0.045,
      side: THREE.DoubleSide
    })
  );

  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.05;
  scene.add(floor);

  // -----------------------------
  // CONTROLS
  // -----------------------------

  const controls = new OrbitControls(camera, renderer.domElement);

  controls.enableDamping = true;
  controls.dampingFactor = 0.055;
  controls.enablePan = false;
  controls.minDistance = 7;
  controls.maxDistance = 15;
  controls.minPolarAngle = 0.7;
  controls.maxPolarAngle = 2.1;
  controls.target.set(0, 2.1, 0);
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.1;

  // Prevent page scrolling while interacting with the model
  canvas.addEventListener("pointerdown", () => {
    controls.autoRotate = false;
  });

  canvas.addEventListener("pointerup", () => {
    controls.autoRotate = true;
  });

  // -----------------------------
  // RESPONSIVE RESIZING
  // -----------------------------

  function resizeScene() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  const resizeObserver = new ResizeObserver(resizeScene);
  resizeObserver.observe(stage);

  window.addEventListener("resize", resizeScene);

  // -----------------------------
  // ANIMATION LOOP
  // -----------------------------

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    // Gentle floating motion
    product.position.y = Math.sin(elapsed * 1.2) * 0.08;

    // Slow fan rotation
    blades.rotation.z = elapsed * 1.8;

    // Slight movement in the lime light
    limeLight.intensity = 30 + Math.sin(elapsed * 2) * 5;

    controls.update();
    renderer.render(scene, camera);
  }

  animate();

  // -----------------------------
  // LOADING COMPLETE
  // -----------------------------

  if (loading) {
    loading.style.opacity = "0";

    setTimeout(() => {
      loading.style.display = "none";
      stage.classList.add("three-ready");
    }, 500);
  }

  console.log("VEXORA 3D EXPERIENCE INITIALIZED.");
}
