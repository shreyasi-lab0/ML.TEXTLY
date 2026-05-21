import * as THREE from "three";

const AMBER = 0xffb800;
const CYAN = 0x00f0ff;
const BG = 0x050505;

export function createScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.FogExp2(BG, 0.025);
  return scene;
}

export function createCamera(w, h) {
  const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 200);
  camera.position.set(0, 0, 8);
  return camera;
}

export function createRenderer(w, h) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(w, h);
  return renderer;
}

export function addLights(scene) {
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const amber = new THREE.PointLight(AMBER, 1.4, 80);
  amber.position.set(6, 4, 6);
  scene.add(amber);
  const cyan = new THREE.PointLight(CYAN, 0.7, 80);
  cyan.position.set(-6, -3, -2);
  scene.add(cyan);
}

export function createStarfield(count = 1800) {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 18 + Math.random() * 40;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.06,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
  });
  return { mesh: new THREE.Points(geo, mat), geo, mat };
}

export function createWireMesh() {
  const geo = new THREE.IcosahedronGeometry(2.4, 1);
  const mat = new THREE.MeshStandardMaterial({
    color: AMBER, wireframe: true, transparent: true, opacity: 0.5,
    emissive: AMBER, emissiveIntensity: 0.35,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(4.2, 0.6, -3);

  const coreGeo = new THREE.IcosahedronGeometry(2.05, 0);
  const coreMat = new THREE.MeshBasicMaterial({
    color: AMBER, transparent: true, opacity: 0.04,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  core.position.copy(mesh.position);

  return { mesh, core, geo, mat, coreGeo, coreMat };
}

export function createRing() {
  const group = new THREE.Group();
  group.position.set(-4.4, -0.8, -4);
  const geo = new THREE.TorusGeometry(2.8, 0.018, 16, 120);
  const mat = new THREE.MeshStandardMaterial({
    color: CYAN, wireframe: true, transparent: true, opacity: 0.4,
    emissive: CYAN, emissiveIntensity: 0.4,
  });
  const torus = new THREE.Mesh(geo, mat);
  torus.rotation.set(0.6, 0.4, 0);
  group.add(torus);
  return { group, torus, geo, mat };
}
