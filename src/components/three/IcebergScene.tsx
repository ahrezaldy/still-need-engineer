"use client";

import { OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Anchor, bind } from "./Anchor";
import ThreeCanvas, { useSceneEnv } from "./ThreeCanvas";

export type Hidden = { id: string; label: string; pos: [number, number, number] };

function Ice({ dive }: { dive: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { calm } = useSceneEnv();
  // a jagged icosahedron reads as ice; jitter by position, so faces sharing a corner stay joined
  const below = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(2.6, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = 0.85 + ((Math.sin(Math.round(p.getX(i) * 100) * 12.9898 + Math.round(p.getY(i) * 100) * 78.233 + Math.round(p.getZ(i) * 100) * 37.719) * 43758.5453) % 1 + 1) % 1 * 0.3;
      p.setXYZ(i, p.getX(i) * k * 1.15, p.getY(i) * k, p.getZ(i) * k);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * (calm ? 0.02 : dive ? 0.06 : 0.12);
  });
  return (
    <group ref={group}>
      <mesh position={[0, 0.55, 0]}>
        <coneGeometry args={[1.05, 1.5, 7, 1]} />
        <meshStandardMaterial color="#ffffff" flatShading roughness={0.3} emissive="#cfe8ff" emissiveIntensity={0.1} />
      </mesh>
      <mesh geometry={below} position={[0, -2.45, 0]}>
        <meshStandardMaterial color="#a9c6f5" flatShading roughness={0.45} transparent opacity={0.92} />
      </mesh>
    </group>
  );
}

function Water() {
  const ref = useRef<THREE.Mesh>(null);
  const { brand } = useSceneEnv();
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.03;
  });
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[5, 64]} />
      <meshStandardMaterial color={brand} transparent opacity={0.28} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
}

/** Lifts the whole world instead of moving the camera, so OrbitControls stays in charge of the camera. */
function Lift({ dive, children }: { dive: boolean; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, dive ? 1.5 : 0, 0.05);
  });
  return (
    <group ref={ref}>
      {children}
    </group>
  );
}

export default function IcebergScene({ items, dive, active, onPick }: { items: Hidden[]; dive: boolean; active: string | null; onPick: (id: string) => void }) {
  const labels = useRef<Record<string, HTMLElement | null>>({});
  return (
    <div className="relative h-full w-full">
      <ThreeCanvas camera={{ position: [0, 1, 12.5], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 8, 5]} intensity={2.4} />
        <pointLight position={[-4, -4, 3]} intensity={25} color="#1739d9" />
        <Lift dive={dive}>
          <Ice dive={dive} />
          <Water />
          <Anchor id="top" labels={labels} position={[0, 1.75, 0]} />
          {items.map((it) => (
            <Anchor key={it.id} id={it.id} labels={labels} position={it.pos} />
          ))}
        </Lift>
        <OrbitControls target={[0, -1.2, 0]} enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={(2 * Math.PI) / 3} />
      </ThreeCanvas>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={bind(labels, "top")} className="absolute left-0 top-0 whitespace-nowrap rounded-full bg-fg px-4 py-2 text-[17px] font-semibold text-bg shadow-lg">
          Working prototype
        </div>
        {items.map((it, i) => (
          <div key={it.id} ref={bind(labels, it.id)} className="absolute left-0 top-0">
            <button
              onClick={() => onPick(it.id)}
              style={{ opacity: dive ? 1 : 0.35, transitionDelay: `${dive ? i * 70 : 0}ms` }}
              className={`pointer-events-auto whitespace-nowrap rounded-full border px-4 py-2 text-[16px] font-semibold shadow-lg transition-all duration-500 ${
                active === it.id ? "scale-110 border-accent bg-accent text-navy" : "border-white/40 bg-card/90 text-fg hover:border-brand hover:text-brand"
              }`}
            >
              {it.label}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
