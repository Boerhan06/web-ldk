"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function Mosque3DScene({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 360;

    // Scene
    const scene = new THREE.Scene();

    // Camera (Isometric-feel low-FOV perspective for natural miniature depth)
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
    camera.position.set(8.2, 6.8, 8.8);
    camera.lookAt(0, 0.85, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Studio Lighting (Warm & Soft)
    const ambient = new THREE.AmbientLight(0xfff5ea, 1.35);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xffffff, 0xffe3c7, 0.75);
    scene.add(hemi);

    const dirLight = new THREE.DirectionalLight(0xfff6eb, 2.1);
    dirLight.position.set(7, 13, 8);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 2;
    dirLight.shadow.camera.far = 30;
    dirLight.shadow.camera.left = -5.5;
    dirLight.shadow.camera.right = 5.5;
    dirLight.shadow.camera.top = 5.5;
    dirLight.shadow.camera.bottom = -5.5;
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0xffb669, 0.7);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    // Materials (Harmonized with 60-30-10 Palette)
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0xd49263,
      roughness: 0.68,
      metalness: 0.04,
    });
    const woodDarkMat = new THREE.MeshStandardMaterial({
      color: 0xb67142,
      roughness: 0.75,
    });
    const marbleMat = new THREE.MeshStandardMaterial({
      color: 0xfffaf4,
      roughness: 0.35,
      metalness: 0.05,
    });
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xfffdf9,
      roughness: 0.45,
      metalness: 0.02,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xffe3c7,
      roughness: 0.5,
    });
    const domeMainMat = new THREE.MeshStandardMaterial({
      color: 0xff6600,
      roughness: 0.32,
      metalness: 0.16,
    });
    const domeSubMat = new THREE.MeshStandardMaterial({
      color: 0xff7c36,
      roughness: 0.36,
      metalness: 0.14,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffb669,
      roughness: 0.25,
      metalness: 0.65,
    });
    const doorWoodMat = new THREE.MeshStandardMaterial({
      color: 0x7a4222,
      roughness: 0.6,
    });
    const darkEspressoMat = new THREE.MeshStandardMaterial({
      color: 0x2b1d14,
      roughness: 0.5,
      metalness: 0.2,
    });
    const lanternGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffe8b6,
      emissive: 0xffb669,
      emissiveIntensity: 1.8,
      roughness: 0.2,
    });
    const shrubMat = new THREE.MeshStandardMaterial({
      color: 0xd98a4e,
      roughness: 0.85,
    });

    // Root diorama group
    const root = new THREE.Group();
    scene.add(root);

    const addShadow = (mesh: THREE.Mesh) => {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    };

    // 1. WOODEN PLINTH BASE (2 layered slabs like the reference diorama)
    const lowerBase = addShadow(
      new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.34, 5.6), woodDarkMat)
    );
    lowerBase.position.y = -0.34;
    root.add(lowerBase);

    const upperBase = addShadow(
      new THREE.Mesh(new THREE.BoxGeometry(5.45, 0.22, 5.45), woodMat)
    );
    upperBase.position.y = -0.06;
    root.add(upperBase);

    // 2. COURTYARD MARBLE DECK
    const courtyard = addShadow(
      new THREE.Mesh(new THREE.BoxGeometry(4.85, 0.1, 4.85), marbleMat)
    );
    courtyard.position.y = 0.08;
    root.add(courtyard);

    // Decorative front mosaic tile on courtyard
    const mosaicBorder = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.025, 0.72),
      goldMat
    );
    mosaicBorder.position.set(0, 0.135, 1.78);
    root.add(mosaicBorder);

    const mosaicInner = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 0.03, 0.56),
      domeSubMat
    );
    mosaicInner.position.set(0, 0.138, 1.78);
    root.add(mosaicInner);

    // 3. FRONT ENTRANCE STEPS
    for (let i = 0; i < 3; i++) {
      const step = addShadow(
        new THREE.Mesh(
          new THREE.BoxGeometry(1.8 - i * 0.16, 0.09, 0.5 - i * 0.12),
          marbleMat
        )
      );
      step.position.set(0, 0.16 + i * 0.08, 1.18 - i * 0.1);
      root.add(step);
    }

    // 4. MAIN MOSQUE HALL
    const hallPlinth = addShadow(
      new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.18, 2.55), trimMat)
    );
    hallPlinth.position.set(0, 0.22, -0.15);
    root.add(hallPlinth);

    const hallBody = addShadow(
      new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.48, 2.35), wallMat)
    );
    hallBody.position.set(0, 1.05, -0.15);
    root.add(hallBody);

    // Roof cornice parapet
    const cornice = addShadow(
      new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.14, 2.52), trimMat)
    );
    cornice.position.set(0, 1.84, -0.15);
    root.add(cornice);

    // Front portal projection
    const portal = addShadow(
      new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.64, 0.22), wallMat)
    );
    portal.position.set(0, 1.12, 1.04);
    root.add(portal);

    // Main arched wooden door
    const doorBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.72, 0.08),
      doorWoodMat
    );
    doorBase.position.set(0, 0.68, 1.15);
    root.add(doorBase);

    const doorArch = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.08, 20),
      doorWoodMat
    );
    doorArch.rotation.x = Math.PI / 2;
    doorArch.position.set(0, 1.04, 1.15);
    root.add(doorArch);

    // Side & front arched windows
    const addArchWindow = (
      x: number,
      y: number,
      z: number,
      rotY = 0
    ) => {
      const g = new THREE.Group();
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.56, 0.05),
        doorWoodMat
      );
      const arch = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.16, 0.05, 16),
        doorWoodMat
      );
      arch.rotation.x = Math.PI / 2;
      arch.position.y = 0.28;
      g.add(frame, arch);
      g.position.set(x, y, z);
      g.rotation.y = rotY;
      root.add(g);
    };

    // Front flanking windows
    addArchWindow(-0.88, 0.92, 1.03, 0);
    addArchWindow(0.88, 0.92, 1.03, 0);
    // Left & right side windows
    for (const zOff of [-0.75, -0.15, 0.45]) {
      addArchWindow(-1.33, 0.92, zOff, Math.PI / 2);
      addArchWindow(1.33, 0.92, zOff, Math.PI / 2);
    }

    // 5. CENTRAL DRUM + SCULPTED MAIN DOME + CRESCENT FINIAL
    const drum = addShadow(
      new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.88, 0.54, 32), wallMat)
    );
    drum.position.set(0, 2.16, -0.15);
    root.add(drum);

    const drumRing = addShadow(
      new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.08, 32), trimMat)
    );
    drumRing.position.set(0, 2.45, -0.15);
    root.add(drumRing);

    // Miniature windows around drum
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const win = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.24, 0.05),
        doorWoodMat
      );
      win.position.set(
        Math.cos(angle) * 0.86,
        2.16,
        -0.15 + Math.sin(angle) * 0.86
      );
      win.lookAt(0, 2.16, -0.15);
      root.add(win);
    }

    // Sculpted onion-hemisphere main dome using LatheGeometry
    const domePoints: THREE.Vector2[] = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const angle = t * (Math.PI * 0.52);
      const r = Math.sin(Math.PI * 0.5 - angle * 0.95) * 0.94;
      const y = Math.sin(angle) * 1.08;
      domePoints.push(new THREE.Vector2(Math.max(0.01, r), y));
    }
    domePoints.push(new THREE.Vector2(0, 1.15));
    const mainDomeGeo = new THREE.LatheGeometry(domePoints, 36);
    const mainDome = addShadow(new THREE.Mesh(mainDomeGeo, domeMainMat));
    mainDome.position.set(0, 2.46, -0.15);
    root.add(mainDome);

    // Finial mast + crescent on top of main dome
    const finialShaft = addShadow(
      new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.42, 12), goldMat)
    );
    finialShaft.position.set(0, 3.74, -0.15);
    root.add(finialShaft);

    const crescent = addShadow(
      new THREE.Mesh(
        new THREE.TorusGeometry(0.13, 0.028, 12, 24, Math.PI * 1.35),
        goldMat
      )
    );
    crescent.position.set(0, 4.02, -0.15);
    crescent.rotation.z = Math.PI * 0.72;
    root.add(crescent);

    // 6. 4 CORNER MINI DOMES
    const cornerPositions: [number, number][] = [
      [-1.02, -1.02],
      [1.02, -1.02],
      [-1.02, 0.72],
      [1.02, 0.72],
    ];
    for (const [cx, cz] of cornerPositions) {
      const miniDrum = addShadow(
        new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.29, 0.16, 20), trimMat)
      );
      miniDrum.position.set(cx, 1.98, cz);
      root.add(miniDrum);

      const miniDome = addShadow(
        new THREE.Mesh(
          new THREE.SphereGeometry(0.28, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55),
          domeSubMat
        )
      );
      miniDome.position.set(cx, 2.04, cz);
      root.add(miniDome);

      const miniTip = new THREE.Mesh(
        new THREE.ConeGeometry(0.03, 0.16, 10),
        goldMat
      );
      miniTip.position.set(cx, 2.38, cz);
      root.add(miniTip);
    }

    // 7. 2 TALL TWIN MINARETS (Left & Right)
    const buildMinaret = (x: number, z: number) => {
      const g = new THREE.Group();
      const base = addShadow(
        new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.48, 0.56), trimMat)
      );
      base.position.y = 0.36;
      g.add(base);

      const shaft1 = addShadow(
        new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.24, 1.85, 20), wallMat)
      );
      shaft1.position.y = 1.5;
      g.add(shaft1);

      const balc1 = addShadow(
        new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.16, 20), trimMat)
      );
      balc1.position.y = 2.45;
      g.add(balc1);

      const shaft2 = addShadow(
        new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 1.05, 20), wallMat)
      );
      shaft2.position.y = 3.05;
      g.add(shaft2);

      const balc2 = addShadow(
        new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.21, 0.14, 20), trimMat)
      );
      balc2.position.y = 3.6;
      g.add(balc2);

      const lantern = addShadow(
        new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.38, 16), wallMat)
      );
      lantern.position.y = 3.85;
      g.add(lantern);

      const spire = addShadow(
        new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.68, 20), domeMainMat)
      );
      spire.position.y = 4.38;
      g.add(spire);

      const tip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.025, 0.3, 10),
        goldMat
      );
      tip.position.y = 4.82;
      g.add(tip);

      g.position.set(x, 0, z);
      root.add(g);
    };

    buildMinaret(-1.82, -0.82);
    buildMinaret(1.82, -0.82);

    // 8. VINTAGE COURTYARD STREET LAMP (Front-left)
    const lampGroup = new THREE.Group();
    const lampBase = addShadow(
      new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.18, 12), darkEspressoMat)
    );
    lampBase.position.y = 0.22;
    lampGroup.add(lampBase);

    const lampPole = addShadow(
      new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 1.35, 10), darkEspressoMat)
    );
    lampPole.position.y = 0.96;
    lampGroup.add(lampPole);

    const lampGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.08, 0.22, 6),
      lanternGlowMat
    );
    lampGlass.position.y = 1.72;
    lampGroup.add(lampGlass);

    const lampCap = addShadow(
      new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.15, 6), darkEspressoMat)
    );
    lampCap.position.y = 1.9;
    lampGroup.add(lampCap);

    const lampLight = new THREE.PointLight(0xffb669, 1.4, 3.6);
    lampLight.position.set(0, 1.72, 0);
    lampGroup.add(lampLight);

    lampGroup.position.set(-1.72, 0, 1.52);
    root.add(lampGroup);

    // 9. NEAT SIDE PLANTER SHRUBS (Warm terracotta-amber ornamental balls)
    const shrubGeo = new THREE.DodecahedronGeometry(0.12, 1);
    for (let i = 0; i < 6; i++) {
      const zPos = -1.6 + i * 0.62;
      const leftShrub = addShadow(new THREE.Mesh(shrubGeo, shrubMat));
      leftShrub.position.set(-2.22, 0.22, zPos);
      root.add(leftShrub);

      const rightShrub = addShadow(new THREE.Mesh(shrubGeo, shrubMat));
      rightShrub.position.set(2.22, 0.22, zPos);
      root.add(rightShrub);
    }

    // Center vertical offset
    root.position.y = -0.75;
    root.rotation.y = -0.35;

    // Interactive Drag Rotation State
    let isPointerDown = false;
    let lastX = 0;
    let targetRotY = -0.35;
    let currentRotY = -0.35;
    let animId = 0;

    const onPointerDown = (e: PointerEvent) => {
      isPointerDown = true;
      lastX = e.clientX;
      setDragging(true);
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isPointerDown) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      targetRotY += dx * 0.009;
    };

    const onPointerUp = (e: PointerEvent) => {
      isPointerDown = false;
      setDragging(false);
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointercancel", onPointerUp);

    // ResizeObserver for crisp responsiveness
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nw = entry.contentRect.width;
        const nh = entry.contentRect.height;
        if (nw > 0 && nh > 0) {
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        }
      }
    });
    ro.observe(container);

    // Animation loop
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isPointerDown) {
        targetRotY += 0.0028;
      }
      currentRotY += (targetRotY - currentRotY) * 0.09;
      root.rotation.y = currentRotY;
      root.position.y = -0.75 + Math.sin(t * 1.4) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointercancel", onPointerUp);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl md:rounded-[2rem] border border-[#FFCC9F] bg-gradient-to-b from-[#FFE3C7]/60 via-[#FFE3C7]/25 to-white ${className}`}
    >
      <div
        ref={mountRef}
        aria-label="Model 3D Masjid LDK Fokus Salam"
        className={`h-[260px] w-full md:h-[400px] touch-pan-y ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      />
      <div className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-[#FFCC9F] bg-white/90 px-3 py-1 text-[10px] md:text-[11px] font-bold text-[#7A5C45]">
        Geser untuk putar 3D
      </div>
    </div>
  );
}
