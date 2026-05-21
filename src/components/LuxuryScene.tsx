"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const gold = "#d4af37";
const paleGold = "#f4e4a6";
const black = "#161616";

function material(color: string, metalness = 0.8, roughness = 0.18) {
  return new THREE.MeshStandardMaterial({ color, metalness, roughness });
}

function mesh(geometry: THREE.BufferGeometry, meshMaterial: THREE.Material) {
  return new THREE.Mesh(geometry, meshMaterial);
}

function createScissors() {
  const group = new THREE.Group();
  const goldMat = material(gold, 0.9, 0.16);
  const steelMat = material(paleGold, 0.86, 0.2);

  const leftRing = mesh(new THREE.TorusGeometry(0.18, 0.025, 16, 48), goldMat);
  leftRing.position.set(-0.28, -0.2, 0);
  leftRing.rotation.x = Math.PI / 2;
  group.add(leftRing);

  const rightRing = leftRing.clone();
  rightRing.position.x = 0.08;
  group.add(rightRing);

  const bladeA = mesh(new THREE.BoxGeometry(0.08, 0.95, 0.035), steelMat);
  bladeA.position.set(-0.04, 0.1, 0);
  bladeA.rotation.z = 0.62;
  group.add(bladeA);

  const bladeB = bladeA.clone();
  bladeB.rotation.z = -0.62;
  group.add(bladeB);

  const pivot = mesh(new THREE.SphereGeometry(0.055, 24, 24), material("#ffffff", 0.7, 0.12));
  pivot.position.set(-0.02, -0.02, 0.035);
  group.add(pivot);

  return group;
}

function createDryer() {
  const group = new THREE.Group();
  const body = mesh(new THREE.CylinderGeometry(0.23, 0.3, 0.74, 36), material(black, 0.7, 0.24));
  body.rotation.z = Math.PI / 2;
  group.add(body);

  const nozzle = mesh(new THREE.ConeGeometry(0.22, 0.52, 36), material(gold, 0.86, 0.16));
  nozzle.position.set(0.5, 0, 0);
  nozzle.rotation.z = Math.PI / 2;
  group.add(nozzle);

  const handle = mesh(new THREE.BoxGeometry(0.16, 0.66, 0.22), material("#272727", 0.5, 0.3));
  handle.position.set(-0.12, -0.42, 0);
  handle.rotation.z = -0.32;
  group.add(handle);

  const button = mesh(new THREE.SphereGeometry(0.1, 24, 24), material(paleGold, 0.8, 0.18));
  button.position.set(-0.1, 0, 0.18);
  group.add(button);

  return group;
}

function createComb() {
  const group = new THREE.Group();
  const top = mesh(new THREE.BoxGeometry(1.15, 0.12, 0.08), material(gold, 0.88, 0.18));
  group.add(top);

  for (let index = 0; index < 14; index += 1) {
    const tooth = mesh(new THREE.BoxGeometry(0.025, 0.42, 0.045), material(paleGold, 0.72, 0.2));
    tooth.position.set(-0.52 + index * 0.08, -0.22, 0);
    group.add(tooth);
  }

  return group;
}

function createBrush() {
  const group = new THREE.Group();
  const handle = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.95, 32), material(black, 0.68, 0.25));
  handle.rotation.z = Math.PI / 2;
  group.add(handle);

  const ferrule = mesh(new THREE.CylinderGeometry(0.22, 0.12, 0.48, 32), material(gold, 0.82, 0.2));
  ferrule.position.set(0.55, 0, 0);
  ferrule.rotation.z = Math.PI / 2;
  group.add(ferrule);

  const bristles = mesh(new THREE.ConeGeometry(0.2, 0.45, 32), new THREE.MeshStandardMaterial({ color: "#f8f2dc", roughness: 0.55 }));
  bristles.position.set(0.82, 0, 0);
  bristles.rotation.z = Math.PI / 2;
  group.add(bristles);

  return group;
}

function createPerfume() {
  const group = new THREE.Group();
  const bottle = mesh(
    new THREE.BoxGeometry(0.55, 0.72, 0.22),
    new THREE.MeshPhysicalMaterial({
      color: paleGold,
      transparent: true,
      opacity: 0.36,
      metalness: 0.1,
      roughness: 0.08,
      transmission: 0.35,
    }),
  );
  bottle.position.y = -0.05;
  group.add(bottle);

  const cap = mesh(new THREE.BoxGeometry(0.24, 0.2, 0.18), material(gold, 0.9, 0.14));
  cap.position.y = 0.41;
  group.add(cap);

  const atomizer = mesh(new THREE.SphereGeometry(0.16, 32, 32), material("#ffffff", 0.65, 0.12));
  atomizer.position.y = 0.58;
  group.add(atomizer);

  return group;
}

export function LuxuryScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 6.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.replaceChildren(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.45));
    const key = new THREE.DirectionalLight(paleGold, 2.4);
    key.position.set(3, 4, 4);
    scene.add(key);
    const rim = new THREE.PointLight(gold, 2, 10);
    rim.position.set(-3, -1, 4);
    scene.add(rim);

    const elements = [
      { group: createScissors(), position: new THREE.Vector3(-2.6, 0.8, -0.4), rotation: new THREE.Euler(0.2, 0.2, -0.34), scale: 0.78, phase: 0 },
      { group: createDryer(), position: new THREE.Vector3(2.35, 1.0, -0.2), rotation: new THREE.Euler(0.1, -0.3, 0.26), scale: 0.82, phase: 0.9 },
      { group: createComb(), position: new THREE.Vector3(-1.6, -1.35, 0.15), rotation: new THREE.Euler(0.2, 0.1, 0.35), scale: 0.88, phase: 1.8 },
      { group: createBrush(), position: new THREE.Vector3(1.55, -1.25, 0.05), rotation: new THREE.Euler(0.1, 0.3, -0.35), scale: 0.9, phase: 2.6 },
      { group: createPerfume(), position: new THREE.Vector3(0, 1.25, 0.25), rotation: new THREE.Euler(0.12, 0.2, 0.02), scale: 0.78, phase: 3.4 },
    ];

    elements.forEach((item) => {
      item.group.position.copy(item.position);
      item.group.rotation.copy(item.rotation);
      item.group.scale.setScalar(item.scale);
      scene.add(item.group);
    });

    const mouse = new THREE.Vector2(0, 0);
    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    container.addEventListener("pointermove", onPointerMove);
    resize();

    const clock = new THREE.Clock();
    let frame = 0;

    const animate = () => {
      frame = window.requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      elements.forEach((item, index) => {
        item.group.position.y = item.position.y + Math.sin(time * 1.1 + item.phase) * 0.22;
        item.group.rotation.x = item.rotation.x + mouse.y * 0.16 + Math.sin(time + item.phase) * 0.05;
        item.group.rotation.y = item.rotation.y + mouse.x * 0.24 + Math.sin(time * 0.8 + index) * 0.08;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      renderer.dispose();
      container.replaceChildren();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((item) => item.dispose());
        }
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-auto absolute inset-0 z-10 h-full w-full opacity-80"
      aria-hidden="true"
    />
  );
}
