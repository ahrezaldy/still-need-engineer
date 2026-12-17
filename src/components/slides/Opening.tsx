"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { CalendarDays, ClipboardList, FileText, Hand, Megaphone, MessageSquareQuote, Minus, Plus, Rocket, Store, Users, Workflow, Wrench, Zap } from "lucide-react";
import { BandFrame } from "@/components/deck/Bands";
import { Hint, SlideFrame } from "@/components/deck/SlideFrame";
import { Counter } from "@/components/ui/Counter";
import { Magnetic } from "@/components/ui/Magnetic";
import { Parallax } from "@/components/ui/Parallax";
import { SplitText } from "@/components/ui/SplitText";
import { Tilt } from "@/components/ui/Tilt";
import { EXIT, ease, pop, rise, slideIn, spring, stagger } from "@/lib/motion";
import { talk } from "@/lib/talk";

/* ───────────────────────── 1. Title ───────────────────────── */

export function Title() {
  return (
    <BandFrame>
      <Parallax depth={-8} className="absolute left-[388px] top-[112px]">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: EXIT }} transition={{ duration: 0.9, ease: ease.out, delay: 0.3 }}>
          <Image src="/brand/bancakan-2026.png" alt="Bancakan 2026 by JogjaDevs, in partnership with Himatika and Universitas Teknologi Yogyakarta" width={824} height={195} priority />
        </motion.div>
      </Parallax>

      <div className="absolute inset-x-0 top-[350px] flex flex-col items-center text-center">
        <Magnetic strength={0.05}>
          <h1 className="text-[92px] font-semibold leading-[1.08] tracking-tight">
            <SplitText text="Do We Still Need Engineers" delay={0.4} step={0.07} />
            <br />
            <SplitText text="Now That Everyone Can" delay={0.7} step={0.07} />{" "}
            <span className="relative inline-block px-3">
              <motion.span
                className="absolute inset-x-0 bottom-[6%] top-[10%] origin-left bg-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0, transition: EXIT }}
                transition={{ duration: 0.6, ease: ease.out, delay: 1.3 }}
              />
              <motion.span className="relative inline-block text-navy" initial={{ opacity: 0, scale: 0.6, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, transition: EXIT }} transition={{ ...spring.bouncy, delay: 1.15 }}>
                Code?
              </motion.span>
            </span>
          </h1>
        </Magnetic>
        <motion.p className="mt-7 text-[32px] text-fg-muted" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: EXIT }} transition={{ duration: 0.9, ease: ease.out, delay: 1.4 }}>
          AI lets everyone <span className="font-semibold text-fg">build</span>. Engineering makes it safe to <span className="font-semibold text-safe">ship</span>.
        </motion.p>
        <motion.p className="mt-10 text-[26px]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: EXIT }} transition={{ duration: 0.8, ease: ease.out, delay: 1.6 }}>
          <span className="font-semibold text-navy">{talk.speaker}</span>
          <span className="mx-4 inline-block h-2 w-2 rounded-full bg-orange align-middle" />
          <span className="text-fg-muted">{talk.date}</span>
        </motion.p>
      </div>
    </BandFrame>
  );
}

/* ───────────────────────── 2. Event logo ───────────────────────── */

export function EventLogo() {
  return (
    <BandFrame>
      <Parallax depth={-18} className="absolute left-[155px] top-[297px]">
        <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95, transition: EXIT }} transition={{ ...spring.soft, delay: 0.35 }} whileHover={{ scale: 1.02 }}>
          <Image src="/brand/bancakan-2026.png" alt="Bancakan 2026 by JogjaDevs: software is now everyone's business. In partnership with Himatika and Universitas Teknologi Yogyakarta" width={1290} height={305} priority />
        </motion.div>
      </Parallax>
    </BandFrame>
  );
}

/* ───────────────────────── 4. The new reality ───────────────────────── */

const builders = [
  { id: "pm", who: "Product manager", made: "Clickable prototype", icon: ClipboardList, tone: "bg-brand" },
  { id: "mkt", who: "Marketing", made: "Its own landing page", icon: Megaphone, tone: "bg-orange" },
  { id: "ops", who: "Ops", made: "Automated spreadsheets & workflows", icon: Workflow, tone: "bg-safe" },
  { id: "owner", who: "Business owner", made: "Booking system, online store or internal app, over a weekend", icon: Store, tone: "bg-pink" },
];

const engineerForms = ["an engineering team", "one freelancer", "an agency"];

export function NewReality() {
  const [sent, setSent] = useState<string[]>([]);
  const [form, setForm] = useState(0);
  const [built, setBuilt] = useState(0);
  const [handed, setHanded] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setForm((f) => (f + 1) % engineerForms.length), 2200);
    return () => clearInterval(t);
  }, []);

  const send = (id: string) => setSent((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <SlideFrame eyebrow="01 · The new reality" title="Everyone is building now">
      <motion.div className="absolute left-[120px] top-[260px] grid w-[820px] grid-cols-2 gap-6" initial="hidden" animate="show" exit="exit" variants={stagger(0.1, 0.3)}>
        {builders.map((b) => {
          const on = sent.includes(b.id);
          return (
            <motion.div key={b.id} variants={pop}>
              <Tilt max={8} className="h-[180px] cursor-pointer rounded-[26px] border border-line bg-card p-6 shadow-sm" onClick={() => send(b.id)}>
                <div className="flex items-start gap-4">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 8, 0] }}
                    className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white ${b.tone}`}
                  >
                    <b.icon size={28} />
                  </motion.div>
                  <div>
                    <p className="text-[26px] font-bold text-fg">{b.who}</p>
                    <p className="mt-1 text-[19px] leading-snug text-fg-muted">{b.made}</p>
                  </div>
                </div>
                <div className="absolute bottom-5 left-6 flex items-center gap-2 text-[15px]">
                  {!on ? (
                    <span className="flex items-center gap-2 text-fg-muted">
                      <Rocket size={16} /> click to hand it over
                    </span>
                  ) : (
                    <motion.span initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 font-semibold text-brand">
                      <Zap size={16} /> sent to engineering
                    </motion.span>
                  )}
                </div>
                {!on && (
                  <motion.span layoutId={`app-${b.id}`} transition={spring.soft} className={`absolute right-5 top-5 h-8 w-8 rounded-lg shadow-lg ${b.tone}`} />
                )}
              </Tilt>
            </motion.div>
          );
        })}
      </motion.div>

      {/* the one engineer everything points at */}
      <Parallax depth={-16} className="absolute left-[1040px] top-[250px]">
        <motion.div
          className="relative h-[400px] w-[420px] rounded-[32px] bg-navy p-8 text-white shadow-2xl"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40, transition: EXIT }}
          transition={{ duration: 0.9, ease: ease.out, delay: 0.5 }}
        >
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-brand">
              <Wrench size={30} />
            </div>
            <div>
              <p className="text-[26px] font-bold">Engineering</p>
              <div className="h-[28px] overflow-hidden text-[19px] text-white/70">
                <AnimatePresence mode="wait">
                  <motion.p key={form} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.35 }}>
                    may be {engineerForms[form]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
          {sent.length === 0 && <p className="mt-6 text-[18px] text-white/40">Nothing handed over yet…</p>}
          <div className="mt-6 flex min-h-[48px] flex-wrap gap-3">
            {sent.map((id) => {
              const b = builders.find((x) => x.id === id)!;
              return <motion.span key={id} layoutId={`app-${id}`} transition={spring.soft} className={`h-12 w-12 rounded-xl shadow-lg ${b.tone}`} />;
            })}
          </div>
          <AnimatePresence>
            {sent.length > 0 && (
              <motion.div
                key="bubble"
                className="absolute bottom-8 left-8 right-8 rounded-2xl bg-white p-5 text-navy"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10 }}
                transition={spring.bouncy}
              >
                <MessageSquareQuote className="absolute -top-4 left-5 rounded-full bg-accent p-1.5 text-navy" size={32} />
                <p className="text-[22px] font-semibold leading-snug">&ldquo;It&rsquo;s almost done. Can someone just put it live?&rdquo;</p>
                {sent.length > 1 && <p className="mt-1 text-[15px] text-fg-muted">× {sent.length} requests waiting</p>}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </Parallax>

      {/* hands-up poll */}
      <motion.div className="absolute left-[1040px] top-[680px] flex gap-4" initial="hidden" animate="show" exit="exit" variants={stagger(0.1, 0.9)}>
        {[
          { label: "built something with AI", v: built, set: setBuilt },
          { label: "got handed “almost done”", v: handed, set: setHanded },
        ].map((p) => (
          <motion.div key={p.label} variants={rise} className="flex w-[202px] items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3">
            <Hand className="shrink-0 text-orange" size={22} />
            <div className="min-w-0 flex-1">
              <Counter value={p.v} className="block font-mono text-[28px] font-bold leading-none text-fg" duration={0.4} />
              <p className="mt-1 text-[12px] leading-tight text-fg-muted">{p.label}</p>
            </div>
            <div className="flex flex-col gap-1">
              <button aria-label="add" onClick={() => p.set((n) => n + 1)} className="grid h-6 w-6 place-items-center rounded-full bg-brand-soft text-brand hover:bg-brand hover:text-white">
                <Plus size={14} />
              </button>
              <button aria-label="remove" onClick={() => p.set((n) => Math.max(0, n - 1))} className="grid h-6 w-6 place-items-center rounded-full bg-bg-soft text-fg-muted hover:text-fg">
                <Minus size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
      <Hint className="left-[1040px] top-[800px]">hands up! tap + to count the room</Hint>
    </SlideFrame>
  );
}

/* ───────────────────────── 5. This is a good thing ───────────────────────── */

const goods = [
  { icon: CalendarDays, text: "Ideas get tested in days instead of waiting weeks or months for a developer" },
  { icon: FileText, text: "A working prototype explains an idea better than a long document" },
  { icon: Users, text: "Small businesses can try ideas without hiring first" },
];

export function GoodThing() {
  const [raced, setRaced] = useState(false);
  return (
    <SlideFrame eyebrow="02 · Good news" title="This is a good thing">
      <motion.ul className="absolute left-[120px] top-[270px] w-[700px] space-y-5" initial="hidden" animate="show" exit="exit" variants={stagger(0.14, 0.4)}>
        {goods.map((g) => (
          <motion.li key={g.text} variants={slideIn(-50)} whileHover={{ x: 10 }} transition={spring.snappy} className="group flex items-center gap-5 rounded-2xl p-3 hover:bg-card">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
              <g.icon size={26} />
            </span>
            <span className="text-[27px] leading-snug text-fg">{g.text}</span>
          </motion.li>
        ))}
      </motion.ul>

      {/* waiting vs building race */}
      <motion.div
        className="absolute left-[900px] top-[270px] w-[580px] rounded-[28px] border border-line bg-card p-8 shadow-sm"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: EXIT }}
        transition={{ duration: 0.8, ease: ease.out, delay: 0.6 }}
      >
        <p className="font-mono text-[15px] uppercase tracking-[0.2em] text-fg-muted">Time until you can test an idea</p>
        {[
          { label: "Wait for a developer", note: "weeks or months", w: 1, color: "bg-fg-muted", dur: 2.6 },
          { label: "Build it yourself with AI", note: "days", w: 0.16, color: "bg-brand", dur: 0.6 },
        ].map((r) => (
          <div key={r.label} className="mt-7">
            <div className="flex justify-between text-[19px]">
              <span className="font-semibold text-fg">{r.label}</span>
              <motion.span className="text-fg-muted" animate={{ opacity: raced ? 1 : 0 }}>
                {r.note}
              </motion.span>
            </div>
            <div className="mt-2 h-5 overflow-hidden rounded-full bg-bg-soft">
              <motion.div
                className={`h-full origin-left rounded-full ${r.color}`}
                style={{ width: `${r.w * 100}%` }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: raced ? 1 : 0 }}
                transition={{ duration: raced ? r.dur : 0.3, ease: ease.inOut }}
              />
            </div>
          </div>
        ))}
        <Magnetic strength={0.25} className="mt-8">
          <button onClick={() => setRaced((r) => !r)} className="rounded-full bg-fg px-6 py-3 text-[18px] font-semibold text-bg transition-colors hover:bg-brand hover:text-white">
            {raced ? "Reset" : "Start the race"}
          </button>
        </Magnetic>
      </motion.div>

      <motion.div
        className="absolute left-[120px] top-[650px] w-[1360px] rounded-[28px] bg-navy px-12 py-9 text-white"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20, transition: EXIT }}
        transition={{ duration: 0.9, ease: ease.out, delay: 1.1 }}
      >
        <p className="text-[34px] font-light leading-snug">
          The goal isn&rsquo;t to stop people building.{" "}
          <motion.span
            className="relative font-bold text-accent"
            whileHover={{ scale: 1.04 }}
            style={{ display: "inline-block" }}
          >
            The goal is to make it safe to ship.
            <motion.span className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-accent" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.9, duration: 0.8, ease: ease.out }} />
          </motion.span>
        </p>
      </motion.div>
    </SlideFrame>
  );
}
