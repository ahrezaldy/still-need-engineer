"use client";

import { AnimatePresence, motion } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Check,
  CircleDollarSign,
  Code2,
  Compass,
  FlaskConical,
  Hammer,
  LifeBuoy,
  ListChecks,
  MessageCircleQuestion,
  Package,
  Plug,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Store,
  TestTube,
  UserCheck,
  Users,
  Wrench,
} from "lucide-react";
import { BandFrame } from "@/components/deck/Bands";
import { useDeck } from "@/components/deck/DeckContext";
import { Hint, SlideFrame } from "@/components/deck/SlideFrame";
import { Magnetic } from "@/components/ui/Magnetic";
import { Parallax } from "@/components/ui/Parallax";
import { SplitText } from "@/components/ui/SplitText";
import { Tilt } from "@/components/ui/Tilt";
import { EXIT, ease, pop, rise, slideIn, spring, stagger } from "@/lib/motion";
import type { RoleNode } from "@/components/three/RolesScene";
import { slides } from ".";

const RolesScene = dynamic(() => import("@/components/three/RolesScene"), { ssr: false });

/* ───────────────────────── 11. What engineers do now ───────────────────────── */

const roles: (RoleNode & { what: string; icon: typeof Wrench; ink?: string; link: string; linkLabel: string })[] = [
  { id: "reviewer", label: "Reviewer", color: "#1739d9", icon: SearchCheck, what: "Checks that what's built is secure, correct and maintainable.", link: "case1", linkLabel: "Case #1: the missing access check" },
  { id: "hardener", label: "Hardener", color: "#d63a12", icon: Hammer, what: "Turns a prototype into something real customers can rely on.", link: "case2", linkLabel: "Case #2: surviving promo day" },
  { id: "advisor", label: "Advisor", color: "#ffca19", ink: "#101c62", icon: Compass, what: "Says “don't build this” or “use what already exists”.", link: "case3", linkLabel: "Case #3: we shouldn't build this" },
  { id: "enabler", label: "Enabler", color: "#00846a", icon: Sparkles, what: "Makes it easy for others to build safely from the start.", link: "when", linkLabel: "Next: making the safe way easy" },
];

export function Roles() {
  const { goTo } = useDeck();
  const [active, setActive] = useState<string | null>("reviewer");
  const A = roles.find((r) => r.id === active);

  return (
    <SlideFrame eyebrow="05 · The answer" title="Yes, we still need engineers. For different work.">
      <motion.div className="absolute left-[40px] top-[190px] h-[540px] w-[860px]" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, transition: EXIT }} transition={{ duration: 1, ease: ease.out, delay: 0.2 }}>
        <RolesScene nodes={roles} active={active} onPick={setActive} />
      </motion.div>
      <Hint className="left-[400px] top-[725px]">click a role · drag to rotate</Hint>

      <div className="absolute left-[930px] top-[260px] w-[560px]">
        <div className="flex gap-2">
          {roles.map((r) => (
            <button key={r.id} onClick={() => setActive(r.id)} className="relative rounded-full px-4 py-2 text-[16px] font-semibold">
              {active === r.id && <motion.span layoutId="role-pill" className="absolute inset-0 rounded-full" style={{ background: r.color }} transition={spring.snappy} />}
              <span className={`relative ${active === r.id ? "text-white" : "text-fg-muted hover:text-fg"}`} style={active === r.id ? { color: r.ink } : undefined}>{r.label}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          {A && (
            <motion.div key={A.id} className="mt-6" initial="hidden" animate="show" exit="exit" variants={stagger(0.08, 0)}>
              <motion.div variants={pop} className="inline-grid h-20 w-20 place-items-center rounded-3xl text-white" style={{ background: A.color, color: A.ink }}>
                <A.icon size={40} />
              </motion.div>
              <motion.p variants={rise} className="mt-5 text-[44px] font-bold text-fg">
                {A.label}
              </motion.p>
              <motion.p variants={rise} className="mt-2 text-[27px] leading-snug text-fg-muted">
                {A.what}
              </motion.p>
              <motion.button
                variants={rise}
                onClick={() => goTo(slides.findIndex((s) => s.id === A.link))}
                className="group mt-6 inline-flex items-center gap-2 text-[19px] font-semibold text-brand"
              >
                <span className="relative">
                  {A.linkLabel}
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-brand transition-transform duration-500 group-hover:scale-x-100" />
                </span>
                <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        className="absolute left-[120px] top-[765px] flex w-[1360px] items-center justify-between"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: EXIT }}
        transition={{ delay: 1.1, duration: 0.8, ease: ease.out }}
      >
        <p className="text-[24px] text-fg">
          Engineering moves from <span className="text-fg-muted line-through decoration-2">building everything</span> to{" "}
          <span className="font-bold text-brand">making sure everything built is safe to run.</span>
        </p>
      </motion.div>
    </SlideFrame>
  );
}

/* ───────────────────────── 12. When you need engineering ───────────────────────── */

const triggers = [
  { k: "customers", text: "Real customers will use it", icon: Users },
  { k: "personal", text: "It stores personal data", icon: UserCheck },
  { k: "money", text: "It handles money or payments", icon: CircleDollarSign },
  { k: "systems", text: "It connects to your main systems or data", icon: Plug },
];

const easyWays = {
  company: {
    label: "Company with an engineering team",
    icon: Building2,
    items: [
      { text: "Starter templates with login and security built in", icon: Package },
      { text: "Sandbox with dummy data", icon: FlaskConical },
      { text: "Ready-to-use internal APIs", icon: Code2 },
      { text: "Pre-review checklist and office hours", icon: ListChecks },
      { text: "AI guidelines and prompts for other teams", icon: Sparkles },
    ],
  },
  small: {
    label: "Small business",
    icon: Store,
    items: [
      { text: "One-time review by a developer before launch", icon: SearchCheck },
      { text: "A separate test version, never test on live data", icon: TestTube },
      { text: "Use trusted ready-made tools for payments and login", icon: ShieldCheck },
      { text: "Regular backups, and know who to call when it breaks", icon: LifeBuoy },
      { text: "Ask AI “what are the security risks in this?” before launch", icon: MessageCircleQuestion },
    ],
  },
};

export function WhenToCall() {
  const [on, setOn] = useState<string[]>([]);
  const [who, setWho] = useState<"company" | "small">("company");
  const needs = on.length > 0;
  const W = easyWays[who];

  return (
    <SlideFrame eyebrow="06 · When, and how to make it easy" title="When you need engineering">
      {/* checker */}
      <motion.div
        className="absolute left-[120px] top-[218px] w-[600px] rounded-[28px] border border-line bg-card p-7"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, transition: EXIT }}
        transition={{ duration: 0.8, ease: ease.out, delay: 0.3 }}
      >
        <p className="text-[19px] font-semibold text-fg">Think of your project. Tick what&rsquo;s true:</p>
        <div className="mt-4 space-y-2.5">
          {triggers.map((t) => {
            const checked = on.includes(t.k);
            return (
              <motion.button
                key={t.k}
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setOn((o) => (checked ? o.filter((x) => x !== t.k) : [...o, t.k]))}
                className={`flex w-full items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left transition-colors ${checked ? "border-danger bg-danger/8" : "border-line hover:border-fg-muted"}`}
              >
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border-2 transition-colors ${checked ? "border-danger bg-danger text-white" : "border-line"}`}>
                  <AnimatePresence>{checked && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={spring.bouncy}><Check size={18} strokeWidth={3} /></motion.span>}</AnimatePresence>
                </span>
                <t.icon size={22} className="shrink-0 text-fg-muted" />
                <span className="text-[20px] text-fg">{t.text}</span>
              </motion.button>
            );
          })}
        </div>
        <motion.div layout className="mt-5 overflow-hidden rounded-2xl px-5 py-4 text-white" animate={{ backgroundColor: needs ? "#d63a12" : "#00846a" }} transition={{ duration: 0.4 }}>
          <AnimatePresence mode="wait">
            <motion.div key={String(needs)} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
              <p className="text-[22px] font-bold">{needs ? "Needs engineering review before launch" : "Building it yourself is fine"}</p>
              <p className="text-[16px] text-white/85">
                {needs ? `${on.length} of 4 reasons apply. Bring engineering in now, not after launch.` : "Idea tests, mockups and internal tools with no sensitive data."}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* make the safe way the easy way */}
      <motion.div className="absolute left-[780px] top-[218px] w-[700px]" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, transition: EXIT }} transition={{ duration: 0.8, ease: ease.out, delay: 0.5 }}>
        <div className="flex items-center justify-between">
          <p className="text-[19px] font-semibold text-fg">Make the safe way the easy way</p>
          <div className="flex rounded-full bg-bg-soft p-1 text-[15px] font-semibold">
            {(["company", "small"] as const).map((k) => {
              const I = easyWays[k].icon;
              return (
                <button key={k} onClick={() => setWho(k)} className="relative flex items-center gap-1.5 px-4 py-2">
                  {who === k && <motion.span layoutId="easy-tab" className="absolute inset-0 rounded-full bg-fg" transition={spring.snappy} />}
                  <I size={15} className={`relative ${who === k ? "text-bg" : "text-fg-muted"}`} />
                  <span className={`relative ${who === k ? "text-bg" : "text-fg-muted"}`}>{k === "company" ? "Company" : "Small business"}</span>
                </button>
              );
            })}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.ul key={who} className="mt-4 space-y-2.5" initial="hidden" animate="show" exit="exit" variants={stagger(0.06, 0)}>
            {W.items.map((it) => (
              <motion.li key={it.text} variants={slideIn(30)}>
                <Tilt max={4} glare={false} className="flex items-center gap-4 rounded-2xl bg-card px-5 py-[13px] shadow-sm">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-safe/15 text-safe">
                    <it.icon size={20} />
                  </span>
                  <span className="text-[19px] text-fg">{it.text}</span>
                </Tilt>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </motion.div>

      <motion.div
        className="absolute left-[120px] top-[722px] flex w-[1360px] items-center gap-5 rounded-[22px] bg-navy px-9 py-4 text-white"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: EXIT }}
        transition={{ duration: 0.8, ease: ease.out, delay: 1 }}
      >
        <ShieldCheck size={34} className="shrink-0 text-accent" />
        <p className="text-[25px]">
          A good <span className="font-semibold">gatekeeper</span> catches problems. A good <span className="font-bold text-accent">enabler</span> prevents them.
        </p>
      </motion.div>
    </SlideFrame>
  );
}

/* ───────────────────────── 13. Takeaway & Q&A ───────────────────────── */

const quotes = [
  ["AI lets everyone build.", "Engineering makes it safe to ship."],
  ["Anyone can make it work once.", "Engineering makes it keep working."],
];

const questions = [
  { who: "For engineers", q: "What AI-built thing have you reviewed recently, and what did you find?", icon: Wrench },
  { who: "For business owners", q: "What have you built with AI, and what would happen if it broke tomorrow?", icon: Store },
  { who: "For everyone", q: "Where should we draw the line between “prototype” and “needs an engineer”?", icon: MessageCircleQuestion },
];

export function Takeaway() {
  const [qi, setQi] = useState(0);
  const [flipped, setFlipped] = useState<number[]>([]);
  const Q = quotes[qi];

  return (
    <BandFrame>
      <Parallax depth={-8} className="absolute left-[480px] top-[112px]">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: EXIT }} transition={{ duration: 0.9, ease: ease.out, delay: 0.3 }}>
          <Image src="/brand/bancakan-2026.png" alt="Bancakan 2026 by JogjaDevs, in partnership with Himatika and Universitas Teknologi Yogyakarta" width={640} height={151} priority />
        </motion.div>
      </Parallax>

      <div className="absolute left-0 right-0 top-[280px] flex flex-col items-center text-center">
        <Magnetic strength={0.05}>
          <button onClick={() => setQi((i) => (i + 1) % quotes.length)} className="block min-h-[140px] cursor-pointer text-[64px] font-bold text-fg leading-[1.08] tracking-tight">
            <AnimatePresence mode="wait">
              <motion.span key={qi} className="block" exit={{ opacity: 0, y: -20, transition: { duration: 0.25 } }}>
                <SplitText text={Q[0]} className="block" delay={0.1} />
                <span className="block text-brand">
                  <SplitText text={Q[1]} delay={0.45} />
                </span>
              </motion.span>
            </AnimatePresence>
          </button>
        </Magnetic>
        <div className="mt-3 flex gap-2">
          {quotes.map((_, i) => (
            <button key={i} aria-label={`quote ${i + 1}`} onClick={() => setQi(i)} className={`h-2 rounded-full transition-all ${qi === i ? "w-8 bg-brand" : "w-2 bg-fg/25"}`} />
          ))}
        </div>
      </div>

      <motion.div className="absolute left-[120px] top-[490px] grid w-[1360px] grid-cols-3 gap-6" initial="hidden" animate="show" exit="exit" variants={stagger(0.12, 0.9)}>
        {questions.map((q, i) => {
          const f = flipped.includes(i);
          return (
            <motion.div key={q.who} variants={rise} style={{ perspective: 1000 }}>
              <motion.button
                onClick={() => setFlipped((x) => (f ? x.filter((y) => y !== i) : [...x, i]))}
                className="relative h-[180px] w-full"
                animate={{ rotateY: f ? 180 : 0 }}
                transition={spring.soft}
                style={{ transformStyle: "preserve-3d" }}
                whileHover={{ y: -6 }}
              >
                <span className="absolute inset-0 flex flex-col items-start justify-between rounded-[24px] bg-navy p-6 text-white shadow-lg text-left" style={{ backfaceVisibility: "hidden" }}>
                  <q.icon size={30} className="text-accent" />
                  <span className="text-[26px] font-bold">{q.who}</span>
                  <span className="text-[14px] text-white/60">click to reveal the question</span>
                </span>
                <span
                  className="absolute inset-0 flex items-center rounded-[24px] bg-accent p-6 text-left text-[22px] font-semibold leading-snug text-navy"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  {q.q}
                </span>
              </motion.button>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        className="absolute top-[705px] left-0 right-0 flex items-center justify-center gap-4 text-[28px] text-fg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: EXIT }}
        transition={{ delay: 1.5, duration: 0.8, ease: ease.out }}
      >
        <span className="font-bold">Thank you</span>
        <span className="h-2 w-2 rounded-full bg-orange" />
        <span className="text-fg-muted">Questions?</span>
      </motion.div>

      <motion.a
        href="https://chat.whatsapp.com/Gafg6mZXgFaCydmb3bW8W2?s=cl&p=a&iam=2"
        target="_blank"
        rel="noreferrer"
        className="absolute right-[120px] top-[112px] flex items-center gap-4"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, transition: EXIT }}
        transition={{ delay: 1.7, ...spring.bouncy }}
      >
        <span className="text-right text-[17px] font-semibold leading-tight text-fg-muted">
          Join the
          <br />
          <span className="text-fg">SWE Growth</span>
          <br />
          WhatsApp group
        </span>
        <Image src="/brand/whatsapp-qr.svg" alt="QR code to join the SWE Growth WhatsApp group" width={160} height={160} className="rounded-xl shadow-md" unoptimized />
      </motion.a>
    </BandFrame>
  );
}
