"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { createContext, useContext } from "react";
import { installThreeConsoleFilter } from "@/lib/three-console";

// Runs once, before any Canvas constructs a THREE.Clock.
installThreeConsoleFilter();

export type SceneEnv = { calm: boolean; brand: string; accent: string; orange: string; pink: string; danger: string; safe: string; navy: string; fg: string };

/** Same values as globals.css; three.js can't read CSS variables. */
const PALETTE: Omit<SceneEnv, "calm"> = { brand: "#1739d9", accent: "#ffca19", orange: "#ff6025", pink: "#f984c0", danger: "#d63a12", safe: "#00846a", navy: "#101c62", fg: "#14131a" };

const SceneContext = createContext<SceneEnv>({ calm: false, ...PALETTE });

/** Palette + reduced-motion info for anything rendered inside a ThreeCanvas. */
export const useSceneEnv = () => useContext(SceneContext);

/**
 * Shared R3F canvas. `offsetSize` keeps sizing and pointer maths correct inside the
 * transform-scaled stage. Only mounted while its slide is active (the deck renders one slide).
 */
export default function ThreeCanvas({ children, ...props }: CanvasProps) {
  const calm = useReducedMotion() ?? false;
  const env: SceneEnv = { calm, ...PALETTE };

  return (
    <Canvas dpr={[1, 2]} resize={{ offsetSize: true }} gl={{ antialias: true, alpha: true }} {...props}>
      <SceneContext.Provider value={env}>{children}</SceneContext.Provider>
    </Canvas>
  );
}
