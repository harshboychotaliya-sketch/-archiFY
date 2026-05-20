import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'motion/react';

export default function LuxuryHouseHero() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    let renderer: THREE.WebGLRenderer;
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let frameId: number;

    try {
      const width = mountRef.current.clientWidth || 300;
      const height = mountRef.current.clientHeight || 400;

      // Scene setup
      scene = new THREE.Scene();
      
      // Camera
      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.set(8, 6, 8);
      camera.lookAt(0, 1, 0);

      // Renderer
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      mountRef.current.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 7.5);
    scene.add(directionalLight);

    // Model Group
    const house = new THREE.Group();

    // Floor / Base
    const baseGeo = new THREE.BoxGeometry(6, 0.2, 5);
    const baseMat = new THREE.MeshPhysicalMaterial({ color: 0x333333 });
    const base = new THREE.Mesh(baseGeo, baseMat);
    house.add(base);

    // First Floor
    const floor1Geo = new THREE.BoxGeometry(4, 2, 3);
    const floor1Mat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1 });
    const floor1 = new THREE.Mesh(floor1Geo, floor1Mat);
    floor1.position.y = 1.1;
    house.add(floor1);

    // Large Glass Window
    const glassGeo = new THREE.BoxGeometry(3, 1.5, 0.1);
    const glassMat = new THREE.MeshPhysicalMaterial({ 
      color: 0x88ccff, 
      transparent: true, 
      opacity: 0.4, 
      transmission: 0.9,
      thickness: 0.5
    });
    const window1 = new THREE.Mesh(glassGeo, glassMat);
    window1.position.set(0, 1.1, 1.51);
    house.add(window1);

    // Second Floor (Offset)
    const floor2Geo = new THREE.BoxGeometry(3, 1.8, 3.5);
    const floor2Mat = new THREE.MeshPhysicalMaterial({ color: 0x1a1a1a, roughness: 0.2 });
    const floor2 = new THREE.Mesh(floor2Geo, floor2Mat);
    floor2.position.set(1, 3, -1);
    house.add(floor2);

    // Wood Accent / Balcony
    const woodGeo = new THREE.BoxGeometry(2, 0.1, 2);
    const woodMat = new THREE.MeshPhysicalMaterial({ color: 0x8b4513 });
    const wood = new THREE.Mesh(woodGeo, woodMat);
    wood.position.set(-1, 2.1, 1.5);
    house.add(wood);

    // Pool Area (Visual simplified)
    const poolGeo = new THREE.BoxGeometry(2, 0.05, 3);
    const poolMat = new THREE.MeshPhysicalMaterial({ color: 0x00ffff, transparent: true, opacity: 0.6 });
    const pool = new THREE.Mesh(poolGeo, poolMat);
    pool.position.set(3, 0.11, 0);
    house.add(pool);

    scene.add(house);

    // Animation state
    let targetRotation = 0;
    let currentRotation = 0;

    const handleMouseMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth) - 0.5;
        targetRotation = x * 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      
      // Gentle auto-rotation + mouse following
      currentRotation += (targetRotation - currentRotation) * 0.05;
      house.rotation.y = Date.now() * 0.0002 + currentRotation;
      
      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      if (renderer) renderer.dispose();
    };
    } catch (e) {
      console.error("Three.js initialization failed", e);
      setError(String(e));
    }
  }, []);

  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100/50 p-8 text-center">
        <p className="text-xs text-gray-400 font-mono italic">
          3D Preview unavailable on this device.<br/>
          (WebGL Error)
        </p>
      </div>
    );
  }

  return (
    <div ref={mountRef} className="w-full h-full min-h-[400px] cursor-grab active:cursor-grabbing" />
  );
}
