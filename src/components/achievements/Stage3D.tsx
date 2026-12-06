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

function makeRenderer(container: HTMLDivElement): THREE.WebGLRenderer | null {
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
    return null;
  }

  if (!renderer.getContext()) {
    renderer.dispose();
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  const width = container.clientWidth || 400;
  const height = container.clientHeight || 400;
  renderer.setSize(width, height, false);
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";
  container.appendChild(renderer.domElement);
  return renderer;
}

export default function Stage3D({ category }: Stage3DProps) {
  const backHostRef = useRef<HTMLDivElement>(null);
  const frontHostRef = useRef<HTMLDivElement>(null);
  const primaryMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const accentMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const [webglUnavailable] = useState(() => {
    if (typeof document === "undefined") return false;
    try {
      const canvas = document.createElement("canvas");
      return !(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const hex = CATEGORY_META[category].threeColor;
    const accent = hex === 0x20c7bd ? 0x087f73 : 0x20c7bd;
    for (const mat of primaryMatsRef.current) mat.color.setHex(hex);
    for (const mat of accentMatsRef.current) mat.color.setHex(accent);
  }, [category]);

  useEffect(() => {
    if (webglUnavailable) return;
    const backHost = backHostRef.current;
    const frontHost = frontHostRef.current;
    if (!backHost || !frontHost) return;

    const backRenderer = makeRenderer(backHost);
    const frontRenderer = makeRenderer(frontHost);
    if (!backRenderer || !frontRenderer) {
      backRenderer?.dispose();
      frontRenderer?.dispose();
      return;
    }

    const width = backHost.clientWidth || 400;
    const height = backHost.clientHeight || 400;

    const backScene = new THREE.Scene();
    const frontScene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0.15, 6.2);

    const bundles: MeshBundle[] = [];
    const outlineMat = new THREE.MeshBasicMaterial({
      color: 0x090e13,
      side: THREE.BackSide,
    });

    const makePrimary = () =>
      new THREE.MeshStandardMaterial({
        color: CATEGORY_META[category].threeColor,
        flatShading: true,
        roughness: 0.35,
        metalness: 0.2,
      });
    const makeAccent = () =>
      new THREE.MeshStandardMaterial({
        color:
          CATEGORY_META[category].threeColor === 0x20c7bd
            ? 0x087f73
            : 0x20c7bd,
        flatShading: true,
        roughness: 0.3,
        metalness: 0.35,
      });

    const backPrimary = makePrimary();
    const backAccent = makeAccent();
    const frontPrimary = makePrimary();
    const frontAccent = makeAccent();
    primaryMatsRef.current = [backPrimary, frontPrimary];
    accentMatsRef.current = [backAccent, frontAccent];

    const inkMat = new THREE.MeshStandardMaterial({
      color: 0x14232b,
      flatShading: true,
      roughness: 0.5,
      metalness: 0.15,
    });

    // Separate outlines per GL context
    const backOutline = outlineMat;
    const frontOutline = outlineMat.clone();

    const addLights = (scene: THREE.Scene) => {
      const ambient = new THREE.AmbientLight(0xffffff, 1.35);
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
      keyLight.position.set(4, 6, 5);
      const rimLight = new THREE.DirectionalLight(0x20c7bd, 0.95);
      rimLight.position.set(-5, -2, -4);
      scene.add(ambient, keyLight, rimLight);
    };
    addLights(backScene);
    addLights(frontScene);

    const backRoot = new THREE.Group();
    backScene.add(backRoot);
    const frontRoot = new THREE.Group();
    frontScene.add(frontRoot);

    // Central trophy stays behind the carousel
    const trophyGroup = new THREE.Group();
    backRoot.add(trophyGroup);

    const crystalGeo = new THREE.OctahedronGeometry(1.15, 0);
    const crystal = addOutlinedMesh(
      trophyGroup,
      crystalGeo,
      backPrimary,
      backOutline,
      bundles,
      1.06,
    );
    crystal.scale.set(0.88, 1.25, 0.88);
    crystal.position.y = 0.25;

    const baseGeo = new THREE.CylinderGeometry(0.55, 0.78, 0.42, 6);
    const baseMesh = addOutlinedMesh(
      trophyGroup,
      baseGeo,
      inkMat,
      backOutline,
      bundles,
      1.07,
    );
    baseMesh.position.y = -1.15;

    const ringGeo = new THREE.TorusGeometry(1.65, 0.08, 6, 18);
    const ringMesh = addOutlinedMesh(
      trophyGroup,
      ringGeo,
      backAccent,
      backOutline,
      bundles,
      1.12,
    );
    ringMesh.rotation.x = Math.PI * 0.36;
    ringMesh.rotation.y = Math.PI * 0.12;

    // Floaters render on the front layer so they can pass over cards
    const floaters: {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      phase: number;
      yAmp: number;
      zBias: number;
    }[] = [];

    const floaterSpecs = [
      {
        geo: new THREE.TetrahedronGeometry(0.38, 0),
        mat: frontAccent,
        radius: 2.55,
        speed: 0.45,
        phase: 0.2,
        yAmp: 0.7,
        zBias: 0.85,
      },
      {
        geo: new THREE.IcosahedronGeometry(0.32, 0),
        mat: frontPrimary,
        radius: 2.75,
        speed: -0.35,
        phase: 2.1,
        yAmp: 0.85,
        zBias: 1.05,
      },
      {
        geo: new THREE.BoxGeometry(0.4, 0.4, 0.4),
        mat: frontAccent,
        radius: 2.4,
        speed: 0.3,
        phase: 4.0,
        yAmp: 0.55,
        zBias: 0.7,
      },
    ];

    for (const spec of floaterSpecs) {
      const m = addOutlinedMesh(
        frontRoot,
        spec.geo,
        spec.mat,
        frontOutline,
        bundles,
        1.1,
      );
      floaters.push({
        mesh: m,
        radius: spec.radius,
        speed: spec.speed,
        phase: spec.phase,
        yAmp: spec.yAmp,
        zBias: spec.zBias,
      });
    }

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      pointer.targetX = nx * 0.28;
      pointer.targetY = -ny * 0.2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resizeBoth = (w: number, h: number) => {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      backRenderer.setSize(w, h, false);
      frontRenderer.setSize(w, h, false);
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      resizeBoth(
        Math.max(entry.contentRect.width, 1),
        Math.max(entry.contentRect.height, 1),
      );
    });
    resizeObserver.observe(backHost);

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
        // Push floaters toward the camera so they clearly skim in front of cards
        f.mesh.position.set(
          Math.cos(angle) * f.radius,
          Math.sin(elapsed * 0.9 + f.phase) * f.yAmp,
          Math.sin(angle) * f.radius * 0.7 + f.zBias,
        );
        f.mesh.rotation.x += dt * 0.7;
        f.mesh.rotation.y += dt * 0.9;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;
      backRoot.rotation.y = pointer.x;
      backRoot.rotation.x = pointer.y;
      frontRoot.rotation.y = pointer.x;
      frontRoot.rotation.x = pointer.y;

      backRenderer.render(backScene, camera);
      frontRenderer.render(frontScene, camera);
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
    intersectionObserver.observe(backHost);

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

      primaryMatsRef.current = [];
      accentMatsRef.current = [];

      for (const b of bundles) {
        b.geometry.dispose();
        for (const m of b.materials) m.dispose();
      }
      backOutline.dispose();
      frontOutline.dispose();
      backRenderer.dispose();
      frontRenderer.dispose();

      if (backRenderer.domElement.parentNode === backHost) {
        backHost.removeChild(backRenderer.domElement);
      }
      if (frontRenderer.domElement.parentNode === frontHost) {
        frontHost.removeChild(frontRenderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (webglUnavailable) {
    return (
      <>
        <div className={styles.stage3dBack} aria-hidden="true">
          <div className={styles.fallback}>
            <div className={styles.fallbackRing} />
            <div
              className={styles.fallbackDiamond}
              style={{ backgroundColor: CATEGORY_META[category].bgVar }}
            />
          </div>
        </div>
        <div className={styles.stage3dFront} aria-hidden="true">
          <div className={styles.fallbackFloaters}>
            <span className={styles.fallbackFloaterA} />
            <span className={styles.fallbackFloaterB} />
            <span className={styles.fallbackFloaterC} />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className={styles.stage3dBack} aria-hidden="true">
        <div ref={backHostRef} className={styles.canvasHost} />
      </div>
      <div className={styles.stage3dFront} aria-hidden="true">
        <div ref={frontHostRef} className={styles.canvasHost} />
      </div>
    </>
  );
}
