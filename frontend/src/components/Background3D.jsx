import React, { useEffect, useRef } from "react";
import {
  createScene,
  createCamera,
  createRenderer,
  addLights,
  createStarfield,
  createWireMesh,
  createRing,
} from "@/components/scene/sceneObjects";

/**
 * Premium, restrained 3D backdrop for Textly.
 * Vanilla three.js (avoids R3F + visual-edits attribute clashes).
 */
const VIGNETTE_BG =
  "radial-gradient(ellipse at center, transparent 0%, rgba(5,5,5,0.55) 65%, #050505 100%)";

const setupScene = (mount) => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const scene = createScene();
  const camera = createCamera(w, h);
  const renderer = createRenderer(w, h);
  mount.appendChild(renderer.domElement);
  addLights(scene);
  const starfield = createStarfield(1800);
  const wire = createWireMesh();
  const ring = createRing();
  scene.add(starfield.mesh, wire.mesh, wire.core, ring.group);
  return { scene, camera, renderer, starfield, wire, ring };
};

const disposeScene = (mount, ctx) => {
  const { renderer, starfield, wire, ring } = ctx;
  [
    starfield.geo, starfield.mat,
    wire.geo, wire.mat, wire.coreGeo, wire.coreMat,
    ring.geo, ring.mat,
  ].forEach((d) => d?.dispose?.());
  renderer.dispose();
  if (renderer.domElement.parentNode === mount) {
    mount.removeChild(renderer.domElement);
  }
};

const Background3D = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const ctx = setupScene(mount);
    const { scene, camera, renderer, starfield, wire, ring } = ctx;

    const pointer = { x: 0, y: 0 };
    const onPointer = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("pointermove", onPointer);
    window.addEventListener("resize", onResize);

    const clock = (() => {
      const start = performance.now();
      let last = start;
      return {
        tick() {
          const now = performance.now();
          const dt = Math.min((now - last) / 1000, 0.05);
          last = now;
          return { dt, elapsed: (now - start) / 1000 };
        },
      };
    })();

    let frameId;
    const tick = () => {
      const { dt, elapsed } = clock.tick();
      wire.mesh.rotation.x += dt * 0.08;
      wire.mesh.rotation.y += dt * 0.05;
      wire.mesh.position.y = 0.6 + Math.sin(elapsed * 0.35) * 0.18;
      wire.core.rotation.copy(wire.mesh.rotation);
      wire.core.position.copy(wire.mesh.position);
      ring.group.rotation.y += dt * 0.06;
      ring.torus.rotation.x += dt * 0.09;
      starfield.mesh.rotation.y += dt * 0.01;
      camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.04;
      camera.position.y += (-pointer.y * 0.4 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      disposeScene(mount, ctx);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none"
      data-testid="background-3d-canvas"
      aria-hidden
    >
      <div ref={mountRef} className="w-full h-full" />
      <div className="absolute inset-0" style={{ background: VIGNETTE_BG }} />
    </div>
  );
};

export default Background3D;
