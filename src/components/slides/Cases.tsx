"use client";

import { AnimatePresence, motion } from "motion/react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Lock, LockOpen, MousePointerClick, Package, Phone, RotateCcw, ShieldAlert, ShieldCheck, ShoppingCart, Sparkles, User } from "lucide-react";
import { Hint, SlideFrame } from "@/components/deck/SlideFrame";
import { Counter } from "@/components/ui/Counter";
import { Magnetic } from "@/components/ui/Magnetic";
import { EXIT, ease, spring } from "@/lib/motion";

const LoadScene = dynamic(() => import("@/components/three/LoadScene"), { ssr: false });
const BalanceScene = dynamic(() => import("@/components/three/BalanceScene"), { ssr: false });

/* ───────────────────────── shared story stepper ───────────────────────── */

type Story = { who: string; expected: string; found: string; impact: string; resolution: string };

const STEPS: { k: keyof Story; label: string }[] = [
  { k: "who", label: "Who built it" },
  { k: "expected", label: "What they expected" },
  { k: "found", label: "What engineering found" },
  { k: "impact", label: "Business impact if shipped" },
  { k: "resolution", label: "Resolution" },
];

/** The same five-beat structure on every case slide. Click a beat, or the arrow, to reveal the next. */
function StoryStepper({ story }: { story: Story }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="absolute left-[120px] top-[230px] w-[600px]">
      <ol className="relative">
        <motion.span
          className="absolute left-[19px] top-4 w-[3px] origin-top rounded-full bg-brand"
          style={{ height: "calc(100% - 40px)" }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: open / (STEPS.length - 1) }}
          transition={spring.soft}
        />
        <span className="absolute left-[19px] top-4 w-[3px] rounded-full bg-line" style={{ height: "calc(100% - 40px)", zIndex: -1 }} />
        {STEPS.map((s, i) => {
          const shown = i <= open;
          const danger = s.k === "found" || s.k === "impact";
          return (
            <motion.li
              key={s.k}
              className="relative flex cursor-pointer gap-5 pb-4"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, transition: EXIT }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: ease.out }}
              onClick={() => setOpen(i)}
            >
              <motion.span
                className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full font-mono text-[16px] font-bold transition-colors ${
                  shown ? (danger ? "bg-danger text-white" : "bg-brand text-white") : "bg-bg-soft text-fg-muted"
                }`}
                animate={{ scale: i === open ? 1.15 : 1 }}
                transition={spring.bouncy}
              >
                {i + 1}
              </motion.span>
              <div className="min-w-0 pt-1.5">
                <p className={`text-[15px] font-semibold uppercase tracking-[0.15em] ${shown ? (danger ? "text-danger" : "text-brand") : "text-fg-muted"}`}>{s.label}</p>
                <AnimatePresence initial={false}>
                  {shown && (
                    <motion.p
                      className="overflow-hidden text-[21px] leading-snug text-fg"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: ease.out }}
                    >
                      <span className="block pt-1">{story[s.k]}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.li>
          );
        })}
      </ol>
      <div className="ml-[60px] mt-2 flex gap-2">
        <button aria-label="previous beat" onClick={() => setOpen((o) => Math.max(0, o - 1))} className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg-muted hover:border-brand hover:text-brand">
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => setOpen((o) => Math.min(STEPS.length - 1, o + 1))}
          className="flex h-10 items-center gap-2 rounded-full bg-fg px-5 text-[16px] font-semibold text-bg transition-colors hover:bg-brand hover:text-white"
        >
          {open < STEPS.length - 1 ? "Next beat" : "Done"} <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

function ExampleTag() {
  return (
    <span className="absolute right-[52px] top-[124px] rounded-full border border-dashed border-fg-muted/50 px-3 py-1 text-[13px] text-fg-muted">
      Based on real cases, details changed
    </span>
  );
}

/* ───────────────────────── 8. Case #1: customer data ───────────────────────── */

const case1: Story = {
  who: "Someone outside engineering, with an order app built with AI.",
  expected: "“It’s almost done.” Login works, orders show up.",
  found: "Any logged-in user could see other customers' orders and phone numbers, just by changing a number in the link (the access check was missing).",
  impact: "Customers' personal data open to anyone with an account. Lost trust, and possibly legal trouble.",
  resolution: "Add the access check, so people only see their own orders. Then look for the same gap on every other page.",
};

// Fictional demo data.
const orders: Record<number, { name: string; item: string; phone: string; total: string }> = {
  1041: { name: "Budi S.", item: "2× Gudeg box", phone: "+62 812-••••-1187", total: "Rp 84.000" },
  1042: { name: "You (Rina)", item: "1× Bakpia pack", phone: "+62 813-••••-5520", total: "Rp 35.000" },
  1043: { name: "Sari W.", item: "3× Kopi Joss", phone: "+62 857-••••-9034", total: "Rp 27.000" },
  1044: { name: "Dimas P.", item: "1× Batik shirt", phone: "+62 878-••••-2261", total: "Rp 210.000" },
};
const ME = 1042;

export function CaseData() {
  const [id, setId] = useState(ME);
  const [guard, setGuard] = useState(false);
  const o = orders[id];
  const blocked = guard && id !== ME;
  const leaked = !guard && id !== ME;

  return (
    <SlideFrame eyebrow="Case #1 · Security" title="Anyone could see other customers’ data">
      <ExampleTag />
      <StoryStepper story={case1} />

      <motion.div
        className="absolute left-[800px] top-[250px] w-[680px] overflow-hidden rounded-[22px] border border-line bg-card shadow-2xl"
        initial={{ opacity: 0, y: 40, rotateX: 12 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        exit={{ opacity: 0, y: 20, transition: EXIT }}
        transition={{ duration: 0.9, ease: ease.out, delay: 0.4 }}
        style={{ transformPerspective: 1000 }}
      >
        {/* browser chrome */}
        <div className="flex items-center gap-2 border-b border-line bg-bg-soft px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-danger/70" />
          <span className="h-3 w-3 rounded-full bg-accent/70" />
          <span className="h-3 w-3 rounded-full bg-safe/70" />
          <div className="ml-3 flex flex-1 items-center gap-1 rounded-full bg-card px-4 py-1.5 font-mono text-[17px] text-fg-muted">
            {guard ? <Lock size={14} className="text-safe" /> : <LockOpen size={14} className="text-danger" />}
            <span>myshop.app/orders/</span>
            <button aria-label="previous order" onClick={() => setId((n) => Math.max(1041, n - 1))} className="grid h-6 w-6 place-items-center rounded-full hover:bg-brand hover:text-white">
              <ChevronLeft size={14} />
            </button>
            <motion.span key={id} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={`rounded px-1 font-bold ${id === ME ? "text-fg" : "bg-accent/20 text-fg"}`}>
              {id}
            </motion.span>
            <button aria-label="next order" onClick={() => setId((n) => Math.min(1044, n + 1))} className="grid h-6 w-6 place-items-center rounded-full hover:bg-brand hover:text-white">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="relative h-[330px] p-7">
          <p className="flex items-center gap-2 text-[15px] text-fg-muted">
            <User size={15} /> Logged in as <b className="text-fg">Rina</b> · order #{ME}
          </p>
          <AnimatePresence mode="wait">
            {blocked ? (
              <motion.div key="403" className="mt-6 grid h-[230px] place-items-center rounded-2xl bg-safe/10 text-center" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={spring.bouncy}>
                <div>
                  <ShieldCheck size={48} className="mx-auto text-safe" />
                  <p className="mt-3 text-[26px] font-bold text-fg">This isn&rsquo;t your order</p>
                  <p className="font-mono text-[15px] text-fg-muted">403 Forbidden</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={id}
                className={`mt-6 rounded-2xl border-2 p-6 ${leaked ? "border-danger bg-danger/5" : "border-line"}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3, ease: ease.out }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-[26px] font-bold text-fg">{o.name}</p>
                  {leaked && (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={spring.bouncy} className="flex items-center gap-1.5 rounded-full bg-danger px-3 py-1 text-[14px] font-bold text-white">
                      <ShieldAlert size={15} /> not your data
                    </motion.span>
                  )}
                </div>
                <div className="mt-4 space-y-2 text-[20px] text-fg">
                  <p className="flex items-center gap-3"><Package size={18} className="text-fg-muted" /> {o.item}</p>
                  <p className="flex items-center gap-3"><Phone size={18} className="text-fg-muted" /> {o.phone}</p>
                  <p className="flex items-center gap-3"><ShoppingCart size={18} className="text-fg-muted" /> {o.total}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.div className="absolute left-[800px] top-[700px] flex items-center gap-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 1 }}>
        <Magnetic strength={0.2}>
          <button
            onClick={() => setGuard((g) => !g)}
            className={`flex items-center gap-3 rounded-full px-6 py-3 text-[18px] font-semibold text-white transition-colors ${guard ? "bg-safe" : "bg-danger"}`}
          >
            {guard ? <ShieldCheck size={20} /> : <ShieldAlert size={20} />}
            Access check: {guard ? "ON" : "OFF"}
          </button>
        </Magnetic>
        <span className="text-[16px] text-fg-muted">change the number in the link →</span>
      </motion.div>
    </SlideFrame>
  );
}

/* ───────────────────────── 9. Case #2: scale & cost ───────────────────────── */

const case2promo: Story = {
  who: "A shop owner, with an ordering app built with AI.",
  expected: "“It works. We tested it with 10 orders.”",
  found: "It was fine with 10 test orders but crashed on its first promo day (it was never built for many customers at once).",
  impact: "The shop went down on its busiest day: lost orders, angry customers, wasted promo budget.",
  resolution: "Test it with promo-day traffic first, and fix the slow parts before customers find them.",
};

const case2bill: Story = {
  who: "A team adding an AI feature to their app.",
  expected: "“The test bill was tiny, so it’s cheap.”",
  found: "The feature called an AI service on every click (no limits, no caching).",
  impact: "A fine test bill, then a huge first monthly bill once real customers started clicking.",
  resolution: "Limit the calls, reuse answers where possible, and set a budget alert, so the bill stays predictable.",
};

const CAPACITY = 0.45;
const TEST_CLICKS = 50; // illustrative
const COST_PER_CALL = 150; // illustrative rupiah per AI call

export function CaseScale() {
  const [tab, setTab] = useState<"promo" | "bill">("promo");
  const [load, setLoad] = useState(0.05);
  const [clicks, setClicks] = useState(0);
  const [users, setUsers] = useState(1);
  const orders = Math.round(10 + load * 990);
  const over = load > CAPACITY;
  const failed = over ? Math.round(((load - CAPACITY) / (1 - CAPACITY)) * 100) : 0;
  const bill = clicks * users * COST_PER_CALL;

  return (
    <SlideFrame eyebrow="Case #2 · Scale & cost" title="Fine in testing, broken in real life">
      <ExampleTag />
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <StoryStepper story={tab === "promo" ? case2promo : case2bill} />
        </motion.div>
      </AnimatePresence>

      <div className="absolute left-[800px] top-[235px] flex rounded-full bg-bg-soft p-1 text-[16px] font-semibold">
        {(["promo", "bill"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className="relative px-5 py-2">
            {tab === t && <motion.span layoutId="case2-tab" className="absolute inset-0 rounded-full bg-fg" transition={spring.snappy} />}
            <span className={`relative ${tab === t ? "text-bg" : "text-fg-muted"}`}>{t === "promo" ? "The promo day" : "The AI bill"}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === "promo" ? (
          <motion.div key="promo" className="absolute left-[760px] top-[290px] h-[560px] w-[760px]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease: ease.out }}>
            <div className="absolute inset-x-0 top-0 h-[400px]">
              <LoadScene load={load} capacity={CAPACITY} />
            </div>
            <div className="absolute left-[40px] top-[395px] w-[680px]">
              <div className="flex items-end justify-between">
                <p className="text-[18px] text-fg-muted">
                  Orders per minute: <Counter value={orders} className="font-mono text-[28px] font-bold text-fg" duration={0.3} />
                </p>
                <motion.p animate={{ color: over ? "var(--danger)" : "var(--safe)" }} className="text-[20px] font-bold">
                  {over ? `${failed}% of orders failing` : "All orders OK"}
                </motion.p>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={load}
                onChange={(e) => setLoad(parseFloat(e.target.value))}
                className="mt-3 w-full accent-[var(--brand)]"
                aria-label="Orders per minute"
              />
              <div className="flex justify-between text-[14px] text-fg-muted">
                <span>10 test orders</span>
                <span>promo day</span>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="bill" className="absolute left-[800px] top-[300px] w-[680px]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease: ease.out }}>
            <div className="rounded-[24px] border border-line bg-card p-7">
              <p className="text-[16px] text-fg-muted">Every click asks the AI service. Try it:</p>
              <div className="mt-4 flex items-center gap-4">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setClicks((c) => c + 1)}
                  className="flex items-center gap-2 rounded-2xl bg-brand px-6 py-4 text-[20px] font-bold text-white shadow-lg"
                >
                  <Sparkles size={20} /> Ask AI
                </motion.button>
                <button
                  onClick={() => setClicks(TEST_CLICKS)}
                  className="flex items-center gap-2 rounded-2xl border border-line px-4 py-4 text-[16px] font-semibold text-fg hover:border-brand"
                >
                  <MousePointerClick size={18} /> {TEST_CLICKS} test clicks
                </button>
                <button aria-label="reset" onClick={() => { setClicks(0); setUsers(1); }} className="grid h-12 w-12 place-items-center rounded-full text-fg-muted hover:text-fg">
                  <RotateCcw size={18} />
                </button>
              </div>
              <p className="mt-6 text-[16px] text-fg-muted">Now multiply by real customers:</p>
              <div className="mt-2 flex gap-2">
                {[1, 100, 1000, 10000].map((u) => (
                  <button
                    key={u}
                    onClick={() => setUsers(u)}
                    className={`rounded-full px-4 py-2 font-mono text-[16px] font-semibold transition-colors ${users === u ? "bg-fg text-bg" : "bg-bg-soft text-fg-muted hover:text-fg"}`}
                  >
                    {u === 1 ? "just me" : `${u.toLocaleString("id-ID")} users`}
                  </button>
                ))}
              </div>
            </div>
            <motion.div
              className="mt-5 flex items-end justify-between rounded-[24px] px-7 py-6 text-white"
              animate={{ backgroundColor: bill > 5_000_000 ? "var(--danger)" : bill > 100_000 ? "#b45309" : "var(--navy)" }}
              transition={{ duration: 0.4 }}
            >
              <div>
                <p className="text-[15px] uppercase tracking-[0.2em] text-white/70">AI bill</p>
                <p className="mt-1 font-mono text-[46px] font-bold leading-none">
                  Rp <Counter value={bill} duration={0.6} />
                </p>
              </div>
              <p className="text-right text-[15px] text-white/70">
                {clicks.toLocaleString("id-ID")} clicks × {users.toLocaleString("id-ID")} {users === 1 ? "user" : "users"}
                <br />
                illustrative price per call
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {tab === "promo" && <Hint className="left-[1100px] top-[650px]">drag the slider ↓</Hint>}
    </SlideFrame>
  );
}

/* ───────────────────────── 10. Case #3: we shouldn't build this ───────────────────────── */

const case3: Story = {
  who: "Someone who spent weeks building a custom tool with AI.",
  expected: "“Just put it live and we’re done.”",
  found: "An existing system, or a cheap ready-made app, already did the same job, with no maintenance needed.",
  impact: "Weeks already spent, plus someone fixing and updating the custom tool for as long as it lives.",
  resolution: "Use the ready-made option. Sometimes the best code is the code nobody has to write.",
};

export function CaseDontBuild() {
  const [months, setMonths] = useState(0);
  // Illustrative effort units: weeks to build up front, then upkeep every month.
  const custom = Math.min(20, 6 + Math.round(months * 0.6));
  const ready = Math.min(20, 1 + Math.round(months * 0.15));

  return (
    <SlideFrame eyebrow="Case #3 · Judgment" title="“We shouldn’t build this”">
      <ExampleTag />
      <StoryStepper story={case3} />

      <motion.div className="absolute left-[760px] top-[225px] h-[470px] w-[760px]" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, transition: EXIT }} transition={{ duration: 0.9, ease: ease.out, delay: 0.3 }}>
        <BalanceScene left={custom} right={ready} leftLabel="Build a custom tool" rightLabel="Use what already exists" />
      </motion.div>

      <motion.div className="absolute left-[820px] top-[700px] w-[640px]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: EXIT }} transition={{ delay: 0.9, duration: 0.6, ease: ease.out }}>
        <div className="flex items-end justify-between">
          <p className="text-[18px] text-fg-muted">
            Months after launch: <span className="font-mono text-[28px] font-bold text-fg">{months}</span>
          </p>
          <p className="text-[15px] text-fg-muted">blocks = time &amp; money spent (illustrative)</p>
        </div>
        <input type="range" min={0} max={24} step={1} value={months} onChange={(e) => setMonths(parseInt(e.target.value, 10))} className="mt-3 w-full accent-[var(--brand)]" aria-label="Months after launch" />
        <div className="flex justify-between text-[14px] text-fg-muted">
          <span>launch day</span>
          <span>2 years later</span>
        </div>
      </motion.div>
    </SlideFrame>
  );
}
