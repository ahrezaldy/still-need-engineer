"use client";

import { motion, useTransform } from "motion/react";
import Image from "next/image";
import { usePointer } from "@/components/deck/DeckContext";
import { SplitText } from "@/components/ui/SplitText";
import { EXIT, ease } from "@/lib/motion";

/** Dotted grid that drifts against the pointer. */
function Grid() {
  const p = usePointer();
  const x = useTransform(p.x, (v) => v * -14);
  const y = useTransform(p.y, (v) => v * -14);
  return (
    <motion.div
      className="pointer-events-none absolute -inset-10 text-fg/[0.09]"
      style={{ x, y, backgroundImage: "radial-gradient(currentColor 1.4px, transparent 1.4px)", backgroundSize: "36px 36px" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: EXIT }}
      transition={{ duration: 1.2 }}
    />
  );
}

/** Template chrome: Bancakan logo top right, community collaborators bottom left. Positions come from the template. */
function Brand() {
  return (
    <>
      <Image src="/brand/bancakan.png" alt="Bancakan" width={385} height={106} className="pointer-events-none absolute left-[1168px] top-[12px]" />
      <Image src="/brand/collaborators.png" alt="Community collaborators" width={848} height={61} className="pointer-events-none absolute left-[36px] top-[822px]" />
    </>
  );
}

/** Content slide chrome: drifting dot grid, eyebrow, animated title, template logos. */
export function SlideFrame({ eyebrow, title, children, className }: { eyebrow?: string; title?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className="relative h-full w-full overflow-clip bg-bg">
      <Grid />
      {eyebrow && (
        <motion.p
          className="absolute left-[120px] top-[70px] font-mono text-[18px] uppercase tracking-[0.3em] text-brand"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, transition: EXIT }}
          transition={{ duration: 0.7, ease: ease.out }}
        >
          {eyebrow}
        </motion.p>
      )}
      {title && (
        <h2 className="absolute left-[120px] top-[108px] max-w-[1360px] text-[60px] font-bold leading-[1.05] tracking-tight text-fg">
          <SplitText text={title} />
          <motion.span
            className="mt-4 block h-[5px] origin-left rounded-full bg-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0, transition: EXIT }}
            transition={{ duration: 0.9, ease: ease.out, delay: 0.35 }}
            style={{ width: 90 }}
          />
        </h2>
      )}
      <div className={`absolute inset-0 ${className ?? ""}`}>{children}</div>
      <Brand />
    </div>
  );
}

/** Small hint line ("click …") that fades in late. */
export function Hint({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.p
      className={`pointer-events-none absolute text-[15px] text-fg-muted ${className ?? ""}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: EXIT }}
      transition={{ delay: 1.6, duration: 0.8 }}
    >
      {children}
    </motion.p>
  );
}
