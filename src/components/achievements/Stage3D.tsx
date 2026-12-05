"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { Category } from "@/lib/achievements/data";
import { CATEGORY_META } from "./categoryMeta";
import styles from "./Stage3D.module.css";

type Stage3DProps = {
  category: Category;
};

type MeshBundle = {
  geometry: THREE.BufferGeometry;
  materials: THREE.Material[];
};

function addOutlinedMesh(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  outlineMaterial: THREE.Material,
  bundles: MeshBundle[],
  scaleOutline = 1.07,
): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  const outline = new THREE.Mesh(geometry, outlineMaterial);
  outline.scale.setScalar(scaleOutline);
  mesh.add(outline);
  parent.add(mesh);
  bundles.push({ geometry, materials: [material] });
  return mesh;
}

export default function Stage3D({ category }: Stage3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const primaryMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const accentMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const [webglUnavailable] = useState(() => {
    if (typeof document === "undefined") return false;
    try {
      const canvas = document.createElement("canvas");
      return !(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      return true;
    }
  });

  // Sync primary crystal color with member's top achievement category
  useEffect(() => {
    const hex = CATEGORY_META[category].threeColor;
    if (primaryMatRef.current) {
      primaryMatRef.current.color.setHex(hex);
    }
    if (accentMatRef.current) {
      accentMatRef.current.color.setHex(
        category === "Competition" ? 0x14b8a6 : 0xf5b82e,
      );
    }
  }, [category]);

  useEffect(() => {
    if (webglUnavailable) return;
    const container = hostRef.current;
    if (!container) return;

    // Strict Mode safety: clear any residual canvas
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const gl = renderer.getContext();
    if (!gl) {
      renderer.dispose();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0.15, 6.2);

    // Lighting for crisp flat-shaded neobrutalist facets
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(4, 6, 5);
    const rimLight = new THREE.DirectionalLight(0x14b8a6, 0.9);
    rimLight.position.set(-5, -2, -4);
    scene.add(ambient, keyLight, rimLight);

    const bundles: MeshBundle[] = [];
    const outlineMat = new THREE.MeshBasicMaterial({
      color: 0x080c12,
      side: THREE.BackSide,
    });

    const primaryMat = new THREE.MeshStandardMaterial({
      color: CATEGORY_META[category].threeColor,
      flatShading: true,
      roughness: 0.35,
      metalness: 0.2,
    });
    primaryMatRef.current = primaryMat;

    const accentMat = new THREE.MeshStandardMaterial({
      color: category === "Competition" ? 0x14b8a6 : 0xf5b82e,
      flatShading: true,
      roughness: 0.3,
      metalness: 0.35,
    });
    accentMatRef.current = accentMat;

    const inkMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      flatShading: true,
      roughness: 0.5,
      metalness: 0.15,
    });

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Central low-poly trophy crystal
    const trophyGroup = new THREE.Group();
    rootGroup.add(trophyGroup);

    const crystalGeo = new THREE.OctahedronGeometry(1.15, 0);
    const crystal = addOutlinedMesh(
      trophyGroup,
      crystalGeo,
      primaryMat,
      outlineMat,
      bundles,
      1.06,
    );
    crystal.scale.set(0.88, 1.25, 0.88);
    crystal.position.y = 0.25;

    // Pedestal base
    const baseGeo = new THREE.CylinderGeometry(0.55, 0.78, 0.42, 6);
    const baseMesh = addOutlinedMesh(
      trophyGroup,
      baseGeo,
      inkMat,
      outlineMat,
      bundles,
      1.07,
    );
    baseMesh.position.y = -1.15;

    // Medal / Halo ring
    const ringGeo = new THREE.TorusGeometry(1.65, 0.08, 6, 18);
    const ringMesh = addOutlinedMesh(
      trophyGroup,
      ringGeo,
      accentMat,
      outlineMat,
      bundles,
      1.12,
    );
    ringMesh.rotation.x = Math.PI * 0.36;
    ringMesh.rotation.y = Math.PI * 0.12;

    // Floating geometric shapes
    const floaters: {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      phase: number;
      yAmp: number;
    }[] = [];

    const floaterSpecs = [
      {
        geo: new THREE.TetrahedronGeometry(0.32, 0),
        mat: accentMat,
        radius: 2.3,
        speed: 0.45,
        phase: 0.2,
        yAmp: 0.5,
      },
      {
        geo: new THREE.IcosahedronGeometry(0.28, 0),
        mat: primaryMat,
        radius: 2.5,
        speed: -0.35,
        phase: 2.1,
        yAmp: 0.65,
      },
      {
        geo: new THREE.BoxGeometry(0.34, 0.34, 0.34),
        mat: accentMat,
        radius: 2.15,
        speed: 0.3,
        phase: 4.0,
        yAmp: 0.4,
      },
    ];

    for (const spec of floaterSpecs) {
      const m = addOutlinedMesh(
        rootGroup,
        spec.geo,
        spec.mat,
        outlineMat,
        bundles,
        1.1,
      );
      floaters.push({
        mesh: m,
        radius: spec.radius,
        speed: spec.speed,
        phase: spec.phase,
        yAmp: spec.yAmp,
      });
    }

    // Pointer parallax state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      pointer.targetX = nx * 0.28;
      pointer.targetY = -ny * 0.2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(container);

    // Visibility & Intersection pausing
    let isTabVisible = !document.hidden;
    let isInView = true;
    let rafId = 0;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (dt: number) => {
      elapsed += dt;
      trophyGroup.rotation.y = elapsed * 0.55;
      ringMesh.rotation.z = elapsed * 0.4;

      for (const f of floaters) {
        const angle = elapsed * f.speed + f.phase;
        f.mesh.position.set(
          Math.cos(angle) * f.radius,
          Math.sin(elapsed * 0.9 + f.phase) * f.yAmp,
          Math.sin(angle) * f.radius * 0.55 - 0.5,
        );
        f.mesh.rotation.x += dt * 0.7;
        f.mesh.rotation.y += dt * 0.9;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;
      rootGroup.rotation.y = pointer.x;
      rootGroup.rotation.x = pointer.y;

      renderer.render(scene, camera);
    };

    const tick = (now: number) => {
      if (!isTabVisible || !isInView) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      renderFrame(dt);
      rafId = requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (prefersReducedMotion) return;
      if (isTabVisible && isInView && rafId === 0) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      } else if ((!isTabVisible || !isInView) && rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    // Initial render (static frame if reduced motion, otherwise starts loop)
    renderFrame(0.016);
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      primaryMatRef.current = null;
      accentMatRef.current = null;

      for (const b of bundles) {
        b.geometry.dispose();
        for (const m of b.materials) m.dispose();
      }
      outlineMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (webglUnavailable) {
    return (
      <div className={styles.stage3d} aria-hidden="true">
        <div className={styles.fallback}>
          <div className={styles.fallbackRing} />
          <div
            className={styles.fallbackDiamond}
            style={{ backgroundColor: CATEGORY_META[category].bgVar }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.stage3d} aria-hidden="true">
      <div ref={hostRef} className={styles.canvasHost} />
    </div>
  );
}
