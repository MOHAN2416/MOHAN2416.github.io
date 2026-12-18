"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface PointerTarget {
  x: number;
  y: number;
}

const MAX_PARALLAX_RAD = 0.35;

function HeroSculpture({ pointerRef }: { pointerRef: React.MutableRefObject<PointerTarget> }) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      const targetRotX = THREE.MathUtils.clamp(-pointerRef.current.y * MAX_PARALLAX_RAD, -MAX_PARALLAX_RAD, MAX_PARALLAX_RAD);
      const targetRotY = THREE.MathUtils.clamp(pointerRef.current.x * MAX_PARALLAX_RAD, -MAX_PARALLAX_RAD, MAX_PARALLAX_RAD);

      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, 0.06);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 0.06);
      rootRef.current.position.y = Math.sin(t * 0.85) * 0.09;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.22;
      coreRef.current.rotation.x += dt * 0.1;
    }

    if (wireRef.current) {
      wireRef.current.rotation.y -= dt * 0.14;
      wireRef.current.rotation.z += dt * 0.08;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += dt * 0.2;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= dt * 0.16;
    }
  });

  return (
    <group ref={rootRef}>
      <ambientLight intensity={0.55} />
      <pointLight position={[3.6, 3.2, 4]} intensity={2.2} decay={0} color="#A594FF" />
      <pointLight position={[-3.6, -2.6, 3.5]} intensity={1.7} decay={0} color="#67E8F9" />

      {/* Core low-poly icosahedron (no transmission) */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.26, 1]} />
        <meshPhysicalMaterial
          color="#5648E5"
          emissive="#2E248C"
          emissiveIntensity={0.28}
          roughness={0.22}
          metalness={0.38}
          clearcoat={0.85}
          clearcoatRoughness={0.18}
          flatShading
        />
      </mesh>

      {/* Outer wireframe shell */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.56, 1]} />
        <meshBasicMaterial color="#A594FF" wireframe transparent opacity={0.3} />
      </mesh>

      {/* Orbiting ring 1 */}
      <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.35, 0]}>
        <torusGeometry args={[2.06, 0.014, 16, 96]} />
        <meshBasicMaterial color="#A594FF" transparent opacity={0.48} />
      </mesh>

      {/* Orbiting ring 2 */}
      <mesh ref={ringTwoRef} rotation={[-Math.PI / 4, -0.52, 0.2]}>
        <torusGeometry args={[2.4, 0.011, 16, 96]} />
        <meshBasicMaterial color="#67E8F9" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export default function Hero3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<PointerTarget>({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);

    const onVisibilityChange = () => {
      setTabVisible(!document.hidden);
    };
    setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  const active = inView && tabVisible;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-hero-3d="canvas"
      data-frameloop={active ? "always" : "never"}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="w-full h-full"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <HeroSculpture pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
