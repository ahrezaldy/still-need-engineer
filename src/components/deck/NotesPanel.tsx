"use client";

import { motion } from "motion/react";
import { Clock, X } from "lucide-react";
import { slides } from "@/components/slides";
import { ease } from "@/lib/motion";

/** Speaker notes drawer, toggled with N. Lives outside the scaled stage. */
export function NotesPanel({ index, onClose }: { index: number; onClose: () => void }) {
  const s = slides[index];
  const elapsed = slides.slice(0, index).reduce((a, x) => a + x.minutes, 0);
  return (
    <motion.aside
      className="fixed right-4 top-4 z-50 w-[420px] rounded-2xl border border-line bg-card/95 p-6 text-fg shadow-2xl backdrop-blur"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0, transition: { duration: 0.4, ease: ease.out } }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
    >
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-brand">Speaker notes · {String(index + 1).padStart(2, "0")}</p>
        <button onClick={onClose} aria-label="Close notes (N)" className="grid h-8 w-8 place-items-center rounded-full hover:bg-brand hover:text-white">
          <X size={16} />
        </button>
      </div>
      <p className="mt-2 text-lg font-bold">{s.title}</p>
      <p className="mt-1 flex items-center gap-2 text-sm text-fg-muted">
        <Clock size={14} /> {s.minutes ? `${s.minutes} min · ` : ""}starts at {elapsed}:00 of 30:00
      </p>
      <ul className="mt-4 space-y-3 text-[15px] leading-snug">
        {s.notes.map((n) => (
          <li key={n} className="flex gap-2">
            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
            {n}
          </li>
        ))}
      </ul>
    </motion.aside>
  );
}
