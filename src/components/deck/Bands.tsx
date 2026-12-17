"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { EXIT, ease } from "@/lib/motion";

const TILES = 8;
const W = 200;
const H = 100;

function Band({ src, edge, wave }: { src: string; edge: "top" | "bottom"; wave: number }) {
  return (
    <div className={`absolute left-0 flex ${edge === "top" ? "top-0" : "bottom-0"}`}>
      {Array.from({ length: TILES }, (_, i) => (
        // The wrapper takes the hover, so a tile turned edge-on doesn't lose the pointer.
        <motion.div
          key={i}
          style={{ width: W, height: H, perspective: 600 }}
          initial={{ y: edge === "top" ? -H : H }}
          animate={{ y: 0 }}
          exit={{ y: edge === "top" ? -H : H, transition: EXIT }}
          transition={{ duration: 0.7, ease: ease.out, delay: 0.1 + (edge === "top" ? i : TILES - 1 - i) * 0.06 }}
          whileHover="flip"
        >
          <motion.div
            className="h-full w-full"
            style={{ backgroundImage: `url(${src})`, backgroundSize: `${W * TILES}px ${H}px`, backgroundPosition: `${-i * W}px 0` }}
            variants={{ flip: { rotateX: wave * 360 + 180 } }}
            animate={{ rotateX: wave * 360 }}
            transition={{ duration: 0.8, ease: ease.out, delay: wave ? i * 0.05 : 0 }}
          />
        </motion.div>
      ))}
    </div>
  );
}

/** Title / logo slide chrome: the template's pattern bands. Tiles flip on hover; clicking the slide sends a wave through them. */
export function BandFrame({ children }: { children: React.ReactNode }) {
  const [wave, setWave] = useState(0);
  return (
    <div className="relative h-full w-full overflow-clip bg-bg text-fg" onClick={(e) => {
        if (!(e.target as HTMLElement).closest("button")) setWave((w) => w + 1);
      }}>
      <Band src="/brand/band-top.png" edge="top" wave={wave} />
      <Band src="/brand/band-bottom.png" edge="bottom" wave={wave} />
      {children}
    </div>
  );
}
