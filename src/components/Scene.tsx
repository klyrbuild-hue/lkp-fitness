"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function makeHeartGeometry() {
  const shape = new THREE.Shape();
  const x = 0,
    y = 0;
  shape.moveTo(x + 5, y + 5);
  shape.bezierCurveTo(x + 5, y + 5, x + 4, y, x, y);
  shape.bezierCurveTo(x - 6, y, x - 6, y + 7, x - 6, y + 7);
  shape.bezierCurveTo(x - 6, y + 11, x - 3, y + 15.4, x + 5, y + 19);
  shape.bezierCurveTo(x + 12, y + 15.4, x + 16, y + 11, x + 16, y + 7);
  shape.bezierCurveTo(x + 16, y + 7, x + 16, y, x + 10, y);
  shape.bezierCurveTo(x + 7, y, x + 5, y + 5, x + 5, y + 5);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 4.5,
    curveSegments: 40,
    steps: 2,
    bevelEnabled: true,
    bevelSegments: 12,
    bevelSize: 2.4,
    bevelThickness: 2.4,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

const CHROME = new THREE.Color("#ffffff");
const BLUSH = new THREE.Color("#f6c7d7");
const smoothstep = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function Heart({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const mat = useRef<THREE.MeshPhysicalMaterial>(null!);
  const geometry = useMemo(makeHeartGeometry, []);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    const small = state.size.width < 768;

    const targetX =
      (small ? 0 : 2.6 * Math.sin(p * Math.PI * 2.2 + 0.48)) +
      mouse.current.x * 0.18;
    const targetY =
      -1.5 + 1.9 * p + 0.3 * Math.sin(p * 6) + (reduced ? 0 : 0.14 * Math.sin(t * 0.9)) -
      mouse.current.y * 0.12;

    const g = group.current;
    const k = Math.min(1, dt * 3.2);
    g.position.x += (targetX - g.position.x) * k;
    g.position.y += (targetY - g.position.y) * k;
    g.position.z = -1.2;

    const targetRotY = reduced
      ? 0.35
      : p * Math.PI * 1.2 + 0.35 * Math.sin(t * 0.25) + 0.25;
    g.rotation.y += (targetRotY - g.rotation.y) * Math.min(1, dt * 2.5);
    g.rotation.x += (mouse.current.y * 0.16 - g.rotation.x) * k;
    g.rotation.z = -0.12;

    const shrink = 1 - 0.4 * smoothstep(0.86, 1, p);
    const s = (small ? 0.062 : 0.09) * shrink;
    g.scale.setScalar(s);

    // chrome → soft blush glass as the story progresses
    const f = smoothstep(0.35, 0.6, p);
    mat.current.color.lerpColors(CHROME, BLUSH, f);
    mat.current.roughness = 0.09 + f * 0.22;
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry} rotation={[0, 0, Math.PI]}>
        <meshPhysicalMaterial
          ref={mat}
          metalness={1}
          roughness={0.09}
          clearcoat={1}
          clearcoatRoughness={0.18}
          envMapIntensity={1.35}
        />
      </mesh>
    </group>
  );
}

export default function Scene() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden>
      <Canvas
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ fov: 38, position: [0, 0, 9] }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 6, 5]} intensity={0.6} color="#fff1e8" />
        <Heart reduced={reduced} />
        <Environment resolution={256}>
          {/* soft warm studio built from area lights — no external HDRI fetch */}
          <color attach="background" args={["#f3e4da"]} />
          <Lightformer
            intensity={3}
            position={[0, 4, -8]}
            scale={[12, 6, 1]}
            color="#fffaf5"
          />
          <Lightformer
            intensity={2.5}
            position={[-6, 0, 1]}
            rotation-y={Math.PI / 2}
            scale={[10, 3, 1]}
            color="#f6c7d7"
          />
          <Lightformer
            intensity={2.5}
            position={[6, -1, 1]}
            rotation-y={-Math.PI / 2}
            scale={[10, 3.5, 1]}
            color="#ffe9db"
          />
          <Lightformer
            intensity={1.6}
            position={[0, -4, 0]}
            rotation-x={Math.PI / 2}
            scale={[12, 12, 1]}
            color="#e7d8ca"
          />
          <Lightformer
            intensity={2}
            position={[2, 3, 6]}
            scale={[4, 4, 1]}
            color="#ffffff"
          />
        </Environment>
      </Canvas>
    </div>
  );
}
