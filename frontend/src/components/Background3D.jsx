import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Vanilla Three.js gaming-style background.
 * Avoids @react-three/fiber JSX primitives entirely so dev-tool attribute
 * injectors (like visual-edits) can't break the reconciler.
 */
const Background3D = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);

    const camera = new THREE.PerspectiveCamera(65, width / height, 0.1, 200);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    mount.appendChild(renderer.domElement);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    const amber = new THREE.PointLight(0xffb800, 1.5, 80);
    amber.position.set(5, 5, 5);
    scene.add(amber);
    const cyan = new THREE.PointLight(0x00f0ff, 0.9, 80);
    cyan.position.set(-5, -3, -2);
    scene.add(cyan);

    // Starfield
    const starGeo = new THREE.BufferGeometry();
    const starCount = 2500;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 30 + Math.random() * 30;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    starGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.08,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.85,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Amber wireframe icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(2.4, 1);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0xffb800,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
      emissive: 0xffb800,
      emissiveIntensity: 0.4,
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    ico.position.set(3.4, 0.4, -2);
    scene.add(ico);

    // Cyan torus ring
    const torusGeo = new THREE.TorusGeometry(2.8, 0.03, 14, 90);
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.5,
    });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    torus.position.set(-3.4, -0.8, -3);
    torus.rotation.set(0.6, 0.4, 0);
    scene.add(torus);

    // Animate
    const clock = new THREE.Clock();
    let frameId;
    const tick = () => {
      const dt = clock.getDelta();
      const t = clock.elapsedTime;

      ico.rotation.x += dt * 0.08;
      ico.rotation.y += dt * 0.06;
      ico.position.y = 0.4 + Math.sin(t * 0.3) * 0.18;

      torus.rotation.x += dt * 0.1;
      torus.rotation.z -= dt * 0.05;

      stars.rotation.y += dt * 0.01;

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
      renderer.dispose();
      starGeo.dispose();
      starMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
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
