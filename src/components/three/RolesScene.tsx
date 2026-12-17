"use client";

import { Line, OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";
import { Anchor, bind, type LabelRefs } from "./Anchor";
import ThreeCanvas, { useSceneEnv } from "./ThreeCanvas";

export type RoleNode = { id: string; label: string; color: string };

const R = 3.1;

// diagonals, so no node sits on the core's label below it
const angleOf = (i: number, total: number) => (i / total) * Math.PI * 2 + Math.PI / 4;

function Core({ labels }: { labels: LabelRefs }) {
  const ref = useRef<THREE.Mesh>(null);
  const { calm, safe } = useSceneEnv();
  useFrame(({ clock }, dt) => {
    const m = ref.current;
    if (!m) return;
    m.rotation.y += dt * (calm ? 0.05 : 0.3);
    m.rotation.x += dt * (calm ? 0.02 : 0.12);
    m.scale.setScalar(1 + Math.sin(clock.elapsedTime * 1.6) * (calm ? 0.01 : 0.04));
  });
  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={safe} emissive={safe} emissiveIntensity={0.25} flatShading roughness={0.3} />
      </mesh>
      <Anchor id="core" labels={labels} position={[0, -1.55, 0]} />
    </group>
  );
}

function Node({ n, i, total, active, onPick, labels }: { n: RoleNode; i: number; total: number; active: boolean; onPick: () => void; labels: LabelRefs }) {
  const ref = useRef<THREE.Mesh>(null);
  const [hover, setHover] = useState(false);
  const a = angleOf(i, total);
  const pos = new THREE.Vector3(Math.cos(a) * R, Math.sin(a) * R * 0.62, Math.sin(a) * 0.8);
  useFrame(() => {
    const m = ref.current;
    if (!m) return;
    m.scale.setScalar(THREE.MathUtils.lerp(m.scale.x, active ? 1.45 : hover ? 1.2 : 1, 0.12));
  });
  return (
    <group position={pos}>
      <mesh
        ref={ref}
        onClick={(e) => {
          e.stopPropagation();
          onPick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHover(false);
          document.body.style.cursor = "";
        }}
      >
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshStandardMaterial color={n.color} emissive={n.color} emissiveIntensity={active ? 0.6 : 0.15} roughness={0.35} />
      </mesh>
      <Anchor id={n.id} labels={labels} position={[0, 0.82, 0]} />
    </group>
  );
}

function Links({ nodes, active }: { nodes: RoleNode[]; active: string | null }) {
  const { navy } = useSceneEnv();
  return (
    <>
      {nodes.map((n, i) => {
        const a = angleOf(i, nodes.length);
        const p: [number, number, number] = [Math.cos(a) * R, Math.sin(a) * R * 0.62, Math.sin(a) * 0.8];
        const on = active === n.id;
        return <Line key={n.id} points={[[0, 0, 0], p]} color={on ? n.color : navy} lineWidth={on ? 4 : 1.5} dashed={!on} dashSize={0.15} gapSize={0.12} transparent opacity={on ? 1 : 0.5} />;
      })}
    </>
  );
}

function Spin({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, state.pointer.y * 0.25, 0.05);
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, state.pointer.x * 0.35, 0.05);
  });
  return <group ref={ref}>{children}</group>;
}

export default function RolesScene({ nodes, active, onPick }: { nodes: RoleNode[]; active: string | null; onPick: (id: string) => void }) {
  const labels = useRef<Record<string, HTMLElement | null>>({});
  return (
    <div className="relative h-full w-full">
      <ThreeCanvas camera={{ position: [0, 0, 9], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 6, 6]} intensity={2.2} />
        <pointLight position={[-5, -3, 4]} intensity={20} color="#ffca19" />
        <Spin>
          <Core labels={labels} />
          <Links nodes={nodes} active={active} />
          {nodes.map((n, i) => (
            <Node key={n.id} n={n} i={i} total={nodes.length} active={active === n.id} onPick={() => onPick(n.id)} labels={labels} />
          ))}
        </Spin>
        <OrbitControls enableZoom={false} enablePan={false} />
      </ThreeCanvas>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={bind(labels, "core")} className="absolute left-0 top-0 whitespace-nowrap rounded-full bg-safe px-4 py-1.5 text-[16px] font-bold text-white shadow-lg">
          Safe to run
        </div>
        {nodes.map((n) => (
          <div key={n.id} ref={bind(labels, n.id)} className="absolute left-0 top-0">
            <button
              onClick={() => onPick(n.id)}
              className={`pointer-events-auto whitespace-nowrap rounded-full px-4 py-1.5 text-[17px] font-bold shadow-lg transition-colors ${active === n.id ? "bg-fg text-bg" : "bg-card text-fg hover:text-brand"}`}
            >
              {n.label}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
