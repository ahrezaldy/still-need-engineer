"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { Anchor, bind, type LabelRefs } from "./Anchor";
import ThreeCanvas, { useSceneEnv } from "./ThreeCanvas";

const ARM = 2.6;

/** A pile of `n` blocks that drops in one by one as `n` grows. */
function Pile({ n, color }: { n: number; color: string }) {
  return (
    <group>
      {Array.from({ length: n }, (_, i) => (
        <Block key={i} i={i} color={color} />
      ))}
    </group>
  );
}

function Block({ i, color }: { i: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  const col = i % 4;
  const row = Math.floor(i / 4);
  const target = new THREE.Vector3((col - 1.5) * 0.4, 0.22 + row * 0.36, 0);
  useFrame(() => {
    const m = ref.current;
    if (!m) return;
    m.position.lerp(target, 0.15);
  });
  return (
    <RoundedBox ref={ref} args={[0.36, 0.32, 0.36]} radius={0.05} smoothness={3} position={[target.x, target.y + 2.5, 0]}>
      <meshStandardMaterial color={color} roughness={0.4} />
    </RoundedBox>
  );
}

/** Pan that hangs level from the beam tip whatever the tilt. */
function Pan({ side, angle, children, labels }: { side: 1 | -1; angle: React.RefObject<number>; children: React.ReactNode; labels: LabelRefs }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const a = angle.current ?? 0;
    if (ref.current) ref.current.position.set(Math.cos(a) * ARM * side, Math.sin(a) * ARM * side - 1.2 + 1.6, 0);
  });
  return (
    <group ref={ref}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.95, 0.8, 0.12, 32]} />
        <meshStandardMaterial color="#ecd5b6" roughness={0.5} />
      </mesh>
      {children}
      <Anchor id={side < 0 ? "left" : "right"} labels={labels} position={[0, -0.55, 0]} />
    </group>
  );
}

function Beam({ left, right, labels }: { left: number; right: number; labels: LabelRefs }) {
  const beam = useRef<THREE.Mesh>(null);
  const angle = useRef(0);
  const { brand, fg, danger, safe, calm } = useSceneEnv();
  useFrame(() => {
    const target = THREE.MathUtils.clamp((left - right) * 0.035, -0.38, 0.38);
    angle.current = THREE.MathUtils.lerp(angle.current, target, calm ? 0.2 : 0.06);
    if (beam.current) beam.current.rotation.z = angle.current;
  });
  return (
    <group position={[0, -0.4, 0]}>
      <mesh position={[0, -0.6, 0]}>
        <coneGeometry args={[0.55, 2.2, 4]} />
        <meshStandardMaterial color={brand} flatShading />
      </mesh>
      <mesh ref={beam} position={[0, 0.5, 0]}>
        <boxGeometry args={[ARM * 2 + 0.4, 0.14, 0.3]} />
        <meshStandardMaterial color={fg} />
      </mesh>
      <group position={[0, -1.1, 0]}>
        <Pan side={-1} angle={angle} labels={labels}>
          <Pile n={left} color={danger} />
        </Pan>
        <Pan side={1} angle={angle} labels={labels}>
          <Pile n={right} color={safe} />
        </Pan>
      </group>
    </group>
  );
}

function Rig() {
  useFrame((state) => {
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 1.5, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 1 + state.pointer.y * 0.6, 0.04);
    state.camera.lookAt(0, 0.4, 0);
  });
  return null;
}

export default function BalanceScene({ left, right, leftLabel, rightLabel }: { left: number; right: number; leftLabel: string; rightLabel: string }) {
  const labels = useRef<Record<string, HTMLElement | null>>({});
  return (
    <div className="relative h-full w-full">
      <ThreeCanvas camera={{ position: [0, 1, 9], fov: 42 }}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[3, 7, 5]} intensity={2.2} />
        <Beam left={left} right={right} labels={labels} />
        <Rig />
      </ThreeCanvas>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          ["left", leftLabel],
          ["right", rightLabel],
        ].map(([id, text]) => (
          <div key={id} ref={bind(labels, id)} className="absolute left-0 top-0 whitespace-nowrap rounded-full bg-card px-3 py-1 text-[15px] font-semibold text-fg shadow">
            {text}
          </div>
        ))}
      </div>
    </div>
  );
}
