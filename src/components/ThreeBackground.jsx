import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

/**
 * Minimalist interactive WebGL background: a floating wireframe icosahedron +
 * torus knot and a soft particle field in light green / gray tones that
 * gently follows the mouse. Fully cleaned up on unmount (no leaks).
 */
export default function ThreeBackground() {
  const mountRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // --- Renderer (created first so we can fail soft if WebGL is off) ---
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      // No WebGL support (e.g. hardware acceleration disabled) — render
      // nothing instead of crashing the app.
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.z = 9;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // --- Wireframe icosahedron ------------------------------------------
    const icoGeo = new THREE.IcosahedronGeometry(1.7, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x4ade80,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    ico.position.set(2.2, 0.7, 0);
    group.add(ico);

    // --- Wireframe torus knot (gray) ------------------------------------
    const knotGeo = new THREE.TorusKnotGeometry(0.7, 0.22, 96, 16);
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0x525252,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    knot.position.set(-2.4, -0.9, -1);
    group.add(knot);

    // --- Particle field --------------------------------------------------
    const particleCount = 220;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );
    const particlesMat = new THREE.PointsMaterial({
      color: 0x4ade80,
      size: 0.035,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    group.add(particles);

    // --- Mouse parallax --------------------------------------------------
    const mouse = { x: 0, y: 0 };
    const onMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // --- Render loop -----------------------------------------------------
    let raf = null;
    const clock = new THREE.Clock();

    const tick = () => {
      const t = clock.getElapsedTime();

      ico.rotation.y += 0.0016;
      ico.rotation.x += 0.0008;
      knot.rotation.y -= 0.0012;
      knot.rotation.z += 0.0006;
      particles.rotation.y += 0.0004;

      // Ease group toward the mouse for a gentle, organic drift.
      const targetX = mouse.x * 0.35;
      const targetY = mouse.y * 0.2;
      group.rotation.y += (targetX - group.rotation.y) * 0.04;
      group.rotation.x += (targetY - group.rotation.x) * 0.04;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };

    if (reduced) {
      renderer.render(scene, camera); // single static frame, no loop
    } else {
      raf = requestAnimationFrame(tick);
    }

    // --- Cleanup ---------------------------------------------------------
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      if (raf) cancelAnimationFrame(raf);

      [icoGeo, knotGeo, particlesGeo].forEach((g) => g.dispose());
      [icoMat, knotMat, particlesMat].forEach((m) => m.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [reduced]);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}
