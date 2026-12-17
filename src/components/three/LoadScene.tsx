"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { seeded } from "@/lib/random";
import ThreeCanvas, { useSceneEnv } from "./ThreeCanvas";

const MAX = 260;

type Particle = { x: number; y: number; z: number; v: number; drop: boolean; seed: number; i: number };
const SERVER_X = 2.6;

/**
 * Orders (spheres) stream toward the shop's server. `load` is 0..1. Above `capacity`
 * the server glows red and shakes, and the overflow orders fall off the edge.
 */
function Stream({ load, capacity }: { load: number; capacity: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const { calm, brand, danger } = useSceneEnv();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const ok = useMemo(() => new THREE.Color(), []);
  const bad = useMemo(() => new THREE.Color(), []);
  // mutable per-frame particle state lives in a ref, not render state
  const particles = useRef<Particle[] | null>(null);

  useFrame((_, dt) => {
    const m = mesh.current;
    if (!m) return;
    ok.set(brand);
    bad.set(danger);
    const active = Math.max(6, Math.round(load * MAX));
    const over = Math.max(0, (load - capacity) / (1 - capacity));
    const speed = (calm ? 1.2 : 2.4) + load * 2;
    if (!particles.current) {
      const rnd = seeded(3);
      particles.current = Array.from({ length: MAX }, (_, i) => ({ x: -7 + rnd() * 9.6, y: (rnd() - 0.5) * 1.6, z: (rnd() - 0.5) * 1.6, v: 0, drop: false, seed: rnd(), i }));
    }
    for (const p of particles.current) {
      if (p.i >= active) {
        dummy.scale.setScalar(0);
        dummy.updateMatrix();
        m.setMatrixAt(p.i, dummy.matrix);
        continue;
      }
      if (p.drop) {
        p.v -= 9.8 * dt;
        p.y += p.v * dt;
        p.x += dt * 0.8;
        if (p.y < -5) {
          p.drop = false;
          p.x = -7;
          p.y = (p.seed - 0.5) * 1.6;
          p.v = 0;
        }
      } else {
        p.x += dt * speed;
        if (p.x > SERVER_X - 0.9) {
          if (p.seed < over) {
            p.drop = true;
            p.v = 1.5;
          } else {
            p.x = -7;
          }
        }
      }
      dummy.position.set(p.x, p.y, p.z);
      dummy.scale.setScalar(0.11);
      dummy.updateMatrix();
      m.setMatrixAt(p.i, dummy.matrix);
      m.setColorAt(p.i, p.drop ? bad : ok);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, MAX]}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshStandardMaterial roughness={0.4} />
    </instancedMesh>
  );
}

function Server({ load, capacity }: { load: number; capacity: number }) {
  const ref = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const { calm, danger, safe, fg } = useSceneEnv();
  const c1 = useMemo(() => new THREE.Color(), []);
  const c2 = useMemo(() => new THREE.Color(), []);
  useFrame(({ clock }) => {
    const over = load > capacity;
    if (ref.current) {
      const s = over && !calm ? (load - capacity) * 0.25 : 0;
      ref.current.position.x = SERVER_X + Math.sin(clock.elapsedTime * 50) * s;
      ref.current.rotation.z = Math.sin(clock.elapsedTime * 37) * s * 0.5;
    }
    if (mat.current) {
      c1.set(over ? danger : safe);
      c2.copy(mat.current.emissive).lerp(c1, 0.08);
      mat.current.emissive.copy(c2);
      mat.current.emissiveIntensity = over ? 0.8 + Math.sin(clock.elapsedTime * 10) * 0.3 : 0.35;
    }
  });
  return (
    <group ref={ref} position={[SERVER_X, 0, 0]}>
      <RoundedBox args={[1.6, 2.6, 1.6]} radius={0.16} smoothness={4}>
        <meshStandardMaterial ref={mat} color="#ffffff" emissive={safe} emissiveIntensity={0.35} roughness={0.3} />
      </RoundedBox>
      {[0.7, 0, -0.7].map((y) => (
        <mesh key={y} position={[0, y, 0.81]}>
          <boxGeometry args={[1.1, 0.12, 0.02]} />
          <meshStandardMaterial color={fg} />
        </mesh>
      ))}
    </group>
  );
}

function Rig() {
  useFrame((state) => {
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 1.2, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 1.2 + state.pointer.y * 0.8, 0.04);
    state.camera.lookAt(-0.5, -0.3, 0);
  });
  return null;
}

export default function LoadScene({ load, capacity }: { load: number; capacity: number }) {
  return (
    <ThreeCanvas camera={{ position: [0, 1.2, 8.5], fov: 45 }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 6, 5]} intensity={2.2} />
      <Stream load={load} capacity={capacity} />
      <Server load={load} capacity={capacity} />
      <Rig />
    </ThreeCanvas>
  );
}
