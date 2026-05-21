import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Premium, restrained 3D backdrop for Textly.
 * - Soft starfield
 * - One slow wireframe icosahedron (amber)
 * - Subtle orbiting cyan ring
 * - Pointer parallax for depth
 * Uses vanilla three.js to avoid R3F + visual-edits attribute clashes.
 */
const Background3D = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w0 = window.innerWidth;
    const h0 = window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);
    scene.fog = new THREE.FogExp2(0x050505, 0.025);

    const camera = new THREE.PerspectiveCamera(60, w0 / h0, 0.1, 200);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(w0, h0);
    mount.appendChild(renderer.domElement);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const amber = new THREE.PointLight(0xffb800, 1.4, 80);
    amber.position.set(6, 4, 6);
    scene.add(amber);
    const cyan = new THREE.PointLight(0x00f0ff, 0.7, 80);
    cyan.position.set(-6, -3, -2);
    scene.add(cyan);

    // Starfield
    const starCount = 1800;
    const starGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    const speeds = new Float32Array(starCount);
    for (let i = 0; i < starCount; i++) {
      const r = 18 + Math.random() * 40;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      speeds[i] = 0.4 + Math.random() * 0.8;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.06,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Amber wireframe icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(2.4, 1);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0xffb800,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
      emissive: 0xffb800,
      emissiveIntensity: 0.35,
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    ico.position.set(4.2, 0.6, -3);
    scene.add(ico);

    // Inner solid (subtle) — gives the ico a glow core
    const coreGeo = new THREE.IcosahedronGeometry(2.05, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xffb800,
      transparent: true,
      opacity: 0.04,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    core.position.copy(ico.position);
    scene.add(core);

    // Cyan orbital ring (very thin)
    const ringGroup = new THREE.Group();
    ringGroup.position.set(-4.4, -0.8, -4);
    const torusGeo = new THREE.TorusGeometry(2.8, 0.018, 16, 120);
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.4,
    });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    torus.rotation.set(0.6, 0.4, 0);
    ringGroup.add(torus);
    scene.add(ringGroup);

    // Pointer parallax
    const pointer = { x: 0, y: 0 };
    const onPointer = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer);

    // Animate
    const clock = new THREE.Clock();
    let frameId;
    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      ico.rotation.x += dt * 0.08;
      ico.rotation.y += dt * 0.05;
      ico.position.y = 0.6 + Math.sin(t * 0.35) * 0.18;
      core.rotation.copy(ico.rotation);
      core.position.copy(ico.position);

      ringGroup.rotation.y += dt * 0.06;
      torus.rotation.x += dt * 0.09;

      stars.rotation.y += dt * 0.01;

      // Parallax
      camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.04;
      camera.position.y += (-pointer.y * 0.4 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(tick);
    };
    tick();

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      [starGeo, starMat, icoGeo, icoMat, coreGeo, coreMat, torusGeo, torusMat].forEach((d) => d.dispose && d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none"
      data-testid="background-3d-canvas"
      aria-hidden
    >
      <div ref={mountRef} className="w-full h-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, rgba(5,5,5,0.55) 65%, #050505 100%)",
        }}
      />
    </div>
  );
};

export default Background3D;
