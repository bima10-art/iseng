"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function CakeScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 1.4, 6.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const cakeMaterial = new THREE.MeshStandardMaterial({
      color: "#f4c7c3",
      roughness: 0.55,
      metalness: 0.05
    });
    const creamMaterial = new THREE.MeshStandardMaterial({
      color: "#fff8f0",
      roughness: 0.38
    });
    const berryMaterial = new THREE.MeshStandardMaterial({
      color: "#8e254d",
      roughness: 0.45
    });
    const chocolateMaterial = new THREE.MeshStandardMaterial({
      color: "#3b2a24",
      roughness: 0.5
    });
    const candleMaterial = new THREE.MeshStandardMaterial({
      color: "#f5d77e",
      roughness: 0.42
    });
    const flameMaterial = new THREE.MeshStandardMaterial({
      color: "#ffd36b",
      emissive: "#ff8a3d",
      emissiveIntensity: 1.4,
      roughness: 0.2
    });

    const makeCylinder = (
      radiusTop: number,
      radiusBottom: number,
      height: number,
      y: number,
      material: THREE.Material
    ) => {
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, 96), material);
      mesh.position.y = y;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    };

    makeCylinder(1.7, 1.8, 0.82, -0.7, chocolateMaterial);
    makeCylinder(1.53, 1.62, 0.78, 0.12, cakeMaterial);
    makeCylinder(1.36, 1.45, 0.72, 0.88, creamMaterial);

    const frosting = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.11, 18, 120), creamMaterial);
    frosting.position.y = 1.27;
    frosting.rotation.x = Math.PI / 2;
    frosting.castShadow = true;
    group.add(frosting);

    const lowerFrosting = new THREE.Mesh(new THREE.TorusGeometry(1.64, 0.1, 18, 120), creamMaterial);
    lowerFrosting.position.y = -0.28;
    lowerFrosting.rotation.x = Math.PI / 2;
    lowerFrosting.castShadow = true;
    group.add(lowerFrosting);

    const berryGeometry = new THREE.SphereGeometry(0.13, 24, 18);
    for (let index = 0; index < 18; index += 1) {
      const angle = (index / 18) * Math.PI * 2;
      const berry = new THREE.Mesh(berryGeometry, berryMaterial);
      berry.position.set(Math.cos(angle) * 1.23, 1.43 + Math.sin(index) * 0.03, Math.sin(angle) * 1.23);
      berry.castShadow = true;
      group.add(berry);
    }

    for (let index = 0; index < 3; index += 1) {
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.68, 24), candleMaterial);
      candle.position.set((index - 1) * 0.32, 1.72, index === 1 ? 0.02 : -0.08);
      candle.castShadow = true;
      group.add(candle);

      const flame = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 16), flameMaterial);
      flame.scale.set(0.75, 1.45, 0.75);
      flame.position.set(candle.position.x, 2.12, candle.position.z);
      group.add(flame);
    }

    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(2.12, 2.22, 0.16, 96),
      new THREE.MeshStandardMaterial({ color: "#fff8f0", roughness: 0.35, metalness: 0.08 })
    );
    plate.position.y = -1.2;
    plate.receiveShadow = true;
    group.add(plate);

    const keyLight = new THREE.DirectionalLight("#fff8f0", 3);
    keyLight.position.set(-3, 5, 5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.PointLight("#f4c7c3", 4, 12);
    rimLight.position.set(3, 2.5, 2);
    scene.add(rimLight);

    scene.add(new THREE.AmbientLight("#fff8f0", 1.2));

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove);

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    let frame = 0;
    let animationId = 0;
    const animate = () => {
      frame += 0.01;
      group.rotation.y += (pointer.x * 0.28 + frame - group.rotation.y) * 0.04;
      group.rotation.x += (-pointer.y * 0.12 - group.rotation.x) * 0.04;
      group.position.y = Math.sin(frame * 1.4) * 0.08;
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 -right-36 z-0 w-[92%] opacity-35 sm:-right-20 sm:w-[76%] sm:opacity-45 lg:right-0 lg:w-[58%] lg:opacity-100"
    />
  );
}
