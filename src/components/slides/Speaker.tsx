"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import { SlideFrame } from "@/components/deck/SlideFrame";
import { Counter } from "@/components/ui/Counter";
import { Magnetic } from "@/components/ui/Magnetic";
import { Parallax } from "@/components/ui/Parallax";
import { Tilt } from "@/components/ui/Tilt";
import { EXIT, ease, pop, rise, spring, stagger } from "@/lib/motion";
import { talk } from "@/lib/talk";

/* ───────────────────────── 3. Speaker ───────────────────────── */

const roles = [
  { id: "agit", span: "2013–2014", company: "AGIT", title: "Junior Developer", logo: "/speaker/logo-agit.png" },
  { id: "gdplabs", span: "2014–2019", company: "GDP Labs", title: "Principal Software Development Engineer", logo: "/speaker/logo-gdp-labs.png" },
  { id: "mamikos", span: "2019–present", company: "Mamikos", title: "Senior Engineering Manager", logo: "/speaker/logo-mamikos.png" },
];

const links = [
  { label: "linkedin.com/in/ahrezaldy", href: "https://linkedin.com/in/ahrezaldy" },
  { label: "github.com/ahrezaldy", href: "https://github.com/ahrezaldy" },
  { label: "ahrezaldy@gmail.com", href: "mailto:ahrezaldy@gmail.com" },
  { label: "adplist.org/mentors/arif-h-rezaldy", href: "https://adplist.org/mentors/arif-h-rezaldy" },
];

export function Speaker() {
  const [active, setActive] = useState("mamikos");

  return (
    <SlideFrame eyebrow="Speaker" title={talk.speaker}>
      {/* photo on template-style shapes */}
      <div className="absolute left-[120px] top-[225px] h-[290px] w-[290px]">
        <Parallax depth={14} className="absolute -left-5 -top-4">
          <motion.span className="block h-[130px] w-[130px] rounded-tl-full bg-orange" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0, transition: EXIT }} transition={{ ...spring.soft, delay: 0.5 }} />
        </Parallax>
        <Parallax depth={-14} className="absolute -bottom-4 -right-5">
          <motion.span className="block h-[130px] w-[130px] rounded-br-full bg-safe" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0, transition: EXIT }} transition={{ ...spring.soft, delay: 0.6 }} />
        </Parallax>
        <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, transition: EXIT }} transition={{ duration: 0.7, ease: ease.out, delay: 0.25 }}>
          <Tilt max={8} className="h-[290px] w-[290px] overflow-hidden rounded-full border-[8px] border-accent">
            <Image src="/speaker/arif-rezaldy.jpg" alt={talk.speaker} width={290} height={290} className="h-full w-full object-cover" priority />
          </Tilt>
        </motion.div>
      </div>

      <motion.div className="absolute left-[480px] top-[235px] w-[1000px]" initial="hidden" animate="show" exit="exit" variants={stagger(0.1, 0.35)}>
        <motion.p variants={rise} className="text-[32px] font-semibold text-navy">
          Senior Engineering Manager, Mamikos
        </motion.p>
        <motion.div variants={rise} className="mt-4 flex items-center gap-5">
          <span className="text-[92px] font-bold leading-none text-brand">
            <Counter value={14} duration={0.9} />+
          </span>
          <span className="text-[28px] font-semibold text-fg">years in tech</span>
        </motion.div>
        <motion.p variants={rise} className="mt-4 max-w-[860px] text-[22px] leading-snug text-fg-muted">
          Building high-performing engineering teams and cultivating a culture where great engineers, and future leaders, grow.
        </motion.p>
        <motion.div variants={rise} className="mt-4 flex gap-8 text-[19px] text-fg">
          <span className="flex items-center gap-2">
            <GraduationCap size={22} className="text-safe" /> ITS Surabaya
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={22} className="text-orange" /> Yogyakarta, Indonesia
          </span>
        </motion.div>
      </motion.div>

      {/* community */}
      <motion.div className="absolute left-[1080px] top-[235px]" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, transition: EXIT }} transition={{ duration: 0.8, ease: ease.out, delay: 0.7 }}>
        <Tilt max={6} className="flex h-[148px] w-[400px] items-center gap-6 rounded-[22px] border border-line bg-card px-6">
          <Image src="/speaker/logo-swe-growth.png" alt="" width={112} height={106} className="shrink-0" />
          <span>
            <span className="inline-block bg-accent px-2 text-[16px] font-semibold text-navy">Community</span>
            <span className="mt-1.5 block text-[25px] font-bold leading-tight text-fg">Mentor at SWE&nbsp;Growth</span>
          </span>
        </Tilt>
      </motion.div>

      {/* career */}
      <motion.div className="absolute left-[120px] top-[565px] grid w-[1360px] grid-cols-3 gap-6" initial="hidden" animate="show" exit="exit" variants={stagger(0.1, 0.8)}>
        {roles.map((r) => {
          const on = active === r.id;
          return (
            <motion.button key={r.id} variants={pop} onPointerEnter={() => setActive(r.id)} onClick={() => setActive(r.id)} className="relative flex h-[124px] items-center gap-5 rounded-[22px] border border-line bg-card px-6 text-left">
              {on && <motion.span layoutId="career" className="absolute -inset-px rounded-[22px] border-[3px] border-brand" transition={spring.snappy} />}
              <Image src={r.logo} alt="" width={60} height={60} className={`h-[60px] w-[60px] shrink-0 rounded-xl object-cover transition-all duration-300 ${on ? "" : "opacity-60 grayscale"}`} />
              <span>
                <span className="block font-mono text-[15px] text-fg-muted">{r.span}</span>
                <span className="block text-[25px] font-bold leading-tight text-fg">{r.company}</span>
                <span className="block text-[17px] leading-tight text-fg-muted">{r.title}</span>
              </span>
            </motion.button>
          );
        })}
      </motion.div>

      <motion.div className="absolute left-[120px] top-[725px] flex w-[1360px] justify-between" initial="hidden" animate="show" exit="exit" variants={stagger(0.06, 1.1)}>
        {links.map((l) => (
          <motion.div key={l.label} variants={rise}>
            <Magnetic strength={0.2}>
              <a href={l.href} target="_blank" rel="noreferrer noopener" className="flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-[18px] font-medium text-white transition-colors hover:bg-brand">
                {l.label} <ArrowUpRight size={17} className="text-accent" />
              </a>
            </Magnetic>
          </motion.div>
        ))}
      </motion.div>
    </SlideFrame>
  );
}
