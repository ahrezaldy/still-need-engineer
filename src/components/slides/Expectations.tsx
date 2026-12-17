"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { AlertTriangle, Ban, Briefcase, Building2, Coins, Landmark, LifeBuoy, Lock, ShieldCheck, Store, TrendingUp, User, Users, Waves } from "lucide-react";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Magnetic } from "@/components/ui/Magnetic";
import { Tilt } from "@/components/ui/Tilt";
import { EXIT, ease, pop, rise, slideIn, spring, stagger } from "@/lib/motion";
import type { Hidden } from "@/components/three/IcebergScene";

const IcebergScene = dynamic(() => import("@/components/three/IcebergScene"), { ssr: false });

/* ───────────────────────── 6. Expectations ───────────────────────── */

const people = [
  { who: "Business owner", sub: "any size", need: "Take an idea live fast, without risking customers or money", icon: Store },
  { who: "Product / marketing / ops", need: "Turn the prototype into something real, and hear early if it can't be done", icon: Briefcase },
  { who: "Finance", need: "Predictable cost, no surprise bills", icon: Landmark },
  { who: "Leadership", need: "More impact from the same team, with quality kept up", icon: TrendingUp },
];

const asks = [
  { k: "risks", text: "Tell me the risks early", icon: AlertTriangle },
  { k: "data", text: "Protect my customers' data", icon: Lock },
  { k: "cost", text: "Keep costs predictable", icon: Coins },
  { k: "no", text: "Say no when something isn't worth building", icon: Ban },
];

export function Expectations() {
  const [sel, setSel] = useState(0);
  const [team, setTeam] = useState(true);
  const P = people[sel];

  return (
    <SlideFrame eyebrow="03 · Expectations" title="What you should expect from engineering">
      {/* who → what they need */}
      <motion.div className="absolute left-[120px] top-[265px] w-[330px] space-y-2" initial="hidden" animate="show" exit="exit" variants={stagger(0.08, 0.3)}>
        {people.map((p, i) => (
          <motion.button
            key={p.who}
            variants={slideIn(-40)}
            onPointerEnter={() => setSel(i)}
            onClick={() => setSel(i)}
            className="relative flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left"
          >
            {sel === i && <motion.span layoutId="who-bg" className="absolute inset-0 rounded-2xl bg-card shadow-md" transition={spring.snappy} />}
            <span className={`relative grid h-11 w-11 place-items-center rounded-xl transition-colors ${sel === i ? "bg-brand text-white" : "bg-brand-soft text-brand"}`}>
              <p.icon size={22} />
            </span>
            <span className={`relative text-[21px] font-semibold leading-tight transition-colors ${sel === i ? "text-fg" : "text-fg-muted"}`}>
              {p.who}
              {p.sub && <span className="block text-[14px] font-normal text-fg-muted">{p.sub}</span>}
            </span>
          </motion.button>
        ))}
      </motion.div>

      <motion.div className="absolute left-[480px] top-[265px]" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, transition: EXIT }} transition={{ duration: 0.7, ease: ease.out, delay: 0.5 }}>
        <Tilt max={6} className="h-[345px] w-[420px] rounded-[28px] bg-brand p-9 text-white shadow-2xl">
          <p className="font-mono text-[14px] uppercase tracking-[0.2em] text-white/70">What they need</p>
          <AnimatePresence mode="wait">
            <motion.div key={sel} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3, ease: ease.out }}>
              <P.icon size={46} className="mt-6 text-accent" />
              <p className="mt-5 text-[31px] font-bold leading-tight">{P.need}</p>
            </motion.div>
          </AnimatePresence>
        </Tilt>
      </motion.div>

      {/* same four asks, whatever the size */}
      <motion.div
        className="absolute left-[930px] top-[240px] w-[550px] rounded-[28px] border border-line bg-card px-7 py-6"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, transition: EXIT }}
        transition={{ duration: 0.8, ease: ease.out, delay: 0.7 }}
      >
        <div className="flex items-center justify-between">
          <p className="whitespace-nowrap text-[16px] font-semibold text-fg">Your &ldquo;engineering&rdquo; is…</p>
          <button onClick={() => setTeam((t) => !t)} className="relative flex h-11 w-[310px] items-center whitespace-nowrap rounded-full bg-bg-soft p-1 text-[15px] font-semibold">
            <motion.span layout transition={spring.snappy} className={`absolute h-9 w-[150px] rounded-full bg-fg ${team ? "left-1" : "left-[156px]"}`} />
            <span className={`relative z-10 flex w-1/2 items-center justify-center gap-1.5 transition-colors ${team ? "text-bg" : "text-fg-muted"}`}>
              <Users size={15} /> 20-person team
            </span>
            <span className={`relative z-10 flex w-1/2 items-center justify-center gap-1.5 transition-colors ${!team ? "text-bg" : "text-fg-muted"}`}>
              <User size={15} /> one freelancer
            </span>
          </button>
        </div>
        <div className="mt-4 flex h-[40px] items-center gap-1.5">
          <AnimatePresence mode="popLayout">
            {(team ? Array.from({ length: 20 }) : [0]).map((_, i) => (
              <motion.span
                key={`${team}-${i}`}
                className="grid h-[30px] w-[18px] place-items-center"
                initial={{ opacity: 0, y: 14, scale: 0.4 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { ...spring.bouncy, delay: i * 0.025 } }}
                exit={{ opacity: 0, scale: 0.4, transition: { duration: 0.15 } }}
              >
                {team ? <Users size={18} className="text-brand" /> : <User size={30} className="text-orange" />}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
        <p className="text-[16px] text-fg-muted">…the expectations are the same:</p>
        <LayoutGroup>
          <ul className="mt-3 space-y-2">
            {asks.map((a, i) => (
              <motion.li
                key={`${a.k}-${team}`}
                className="flex items-center gap-4 rounded-xl bg-bg-soft px-4 py-2.5"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.07, duration: 0.45, ease: ease.out }}
                whileHover={{ x: 6 }}
              >
                <a.icon size={22} className="shrink-0 text-brand" />
                <span className="text-[19px] font-semibold text-fg">{a.text}</span>
              </motion.li>
            ))}
          </ul>
        </LayoutGroup>
      </motion.div>

      <motion.div
        className="absolute left-[120px] top-[722px] flex w-[1360px] items-center gap-6 rounded-[24px] bg-navy px-10 py-5 text-white"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: EXIT }}
        transition={{ duration: 0.8, ease: ease.out, delay: 1 }}
      >
        <ShieldCheck size={40} className="shrink-0 text-accent" />
        <p className="text-[24px] leading-snug">
          Nobody needs someone to <span className="text-white/50 line-through decoration-danger decoration-[3px]">type code</span> anymore. They need someone to make it{" "}
          <span className="font-bold text-accent">ready for real customers.</span>
        </p>
      </motion.div>
    </SlideFrame>
  );
}

/* ───────────────────────── 7. The gap ───────────────────────── */

const hidden: (Hidden & { impact: string; tech: string; icon: typeof Lock })[] = [
  { id: "sec", label: "Customers' data stays private", pos: [-2.6, -1.3, 1.6], impact: "Strangers can't see your customers' data", tech: "security, access control", icon: Lock },
  { id: "scale", label: "Fast when customers arrive", pos: [2.7, -1.6, 1.4], impact: "It doesn't slow down when customers arrive", tech: "scale, performance", icon: TrendingUp },
  { id: "data", label: "Orders stay correct", pos: [-2.9, -2.7, 0.8], impact: "Orders and payments stay correct", tech: "data correctness", icon: Coins },
  { id: "mon", label: "Tells you when it breaks", pos: [2.9, -3.0, 0.6], impact: "It tells you when something breaks", tech: "monitoring, error handling", icon: LifeBuoy },
  { id: "cost", label: "No surprise bill", pos: [-1.5, -3.9, 1.8], impact: "The monthly bill doesn't surprise you", tech: "cost", icon: Landmark },
  { id: "maint", label: "Fixable in 6 months", pos: [1.6, -4.1, 1.8], impact: "Someone can still fix it in 6 months", tech: "maintainability", icon: Building2 },
];

export function Gap() {
  const [dive, setDive] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const A = hidden.find((h) => h.id === active);

  return (
    <SlideFrame eyebrow="04 · The gap" title="“It’s almost done”">
      <motion.div className="absolute left-[60px] top-[210px] h-[600px] w-[860px]" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, transition: EXIT }} transition={{ duration: 1, ease: ease.out, delay: 0.2 }}>
        <IcebergScene
          items={hidden}
          dive={dive}
          active={active}
          onPick={(id) => {
            setDive(true);
            setActive(id);
          }}
        />
      </motion.div>
      

      <motion.div className="absolute left-[950px] top-[250px] w-[540px]" initial="hidden" animate="show" exit="exit" variants={stagger(0.12, 0.4)}>
        <motion.p variants={rise} className="text-[28px] leading-snug text-fg">
          A prototype covers the <span className="rounded-md bg-brand-soft px-2 font-semibold text-brand">happy path</span>: one user, correct input, nothing goes wrong.
        </motion.p>
        <motion.p variants={rise} className="mt-4 text-[22px] text-fg-muted">
          &ldquo;Almost done&rdquo; usually means the visible 20% is done. Real life needs everything below the water.
        </motion.p>
        <motion.p variants={rise} className="mt-2 text-[15px] text-fg-muted">drag to turn the iceberg · click a label</motion.p>
        <motion.div variants={rise} className="mt-7">
          <Magnetic strength={0.2}>
            <button
              onClick={() => {
                setDive((d) => !d);
                if (dive) setActive(null);
              }}
              className="flex items-center gap-3 rounded-full bg-fg px-6 py-3 text-[19px] font-semibold text-bg transition-colors hover:bg-brand hover:text-white"
            >
              <Waves size={20} /> {dive ? "Back to the surface" : "Look below the water"}
            </button>
          </Magnetic>
        </motion.div>

        <div className="mt-7 h-[170px]">
          <AnimatePresence mode="wait">
            {A ? (
              <motion.div key={A.id} variants={pop} initial="hidden" animate="show" exit="exit" className="rounded-[24px] border-2 border-accent bg-card p-6">
                <div className="flex items-center gap-3">
                  <A.icon className="text-orange" size={26} />
                  <p className="text-[24px] font-bold leading-tight text-fg">{A.impact}</p>
                </div>
                <p className="mt-3 font-mono text-[17px] text-fg-muted">({A.tech})</p>
              </motion.div>
            ) : (
              <motion.div key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid h-full place-items-center rounded-[24px] border-2 border-dashed border-line text-[18px] text-fg-muted">
                {dive ? "Click something under the water" : "Nothing to see up here… yet"}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.p
        className="absolute left-[950px] top-[735px] w-[540px] border-l-4 border-accent pl-5 text-[20px] italic leading-snug text-fg"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, transition: EXIT }}
        transition={{ delay: 1.2, duration: 0.8, ease: ease.out }}
      >
        Building 2× faster doesn&rsquo;t make the product 2× better. Without engineering, you just reach the wrong place faster.
      </motion.p>
    </SlideFrame>
  );
}
