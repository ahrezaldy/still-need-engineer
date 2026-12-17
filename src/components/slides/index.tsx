"use client";

import type { ComponentType } from "react";
import { CaseData, CaseDontBuild, CaseScale } from "./Cases";
import { Roles, Takeaway, WhenToCall } from "./Closing";
import { Expectations, Gap } from "./Expectations";
import { EventLogo, GoodThing, NewReality, Title } from "./Opening";
import { Speaker } from "./Speaker";

export type SlideDef = {
  id: string;
  title: string;
  section?: string;
  kind: "divider" | "content";
  minutes: number;
  Component: ComponentType;
  /** Speaker notes, shown with the N key. */
  notes: string[];
};

export const slides: SlideDef[] = [
  {
    id: "title",
    title: "Still need engineers?",
    kind: "divider",
    minutes: 1,
    Component: Title,
    notes: [
      "\"This isn't a talk about AI tools. It's about what engineering is for, now that anyone can build.\"",
      "The talk is for both people building with AI and people reviewing what was built.",
    ],
  },
  {
    id: "event",
    title: "Bancakan 2026",
    kind: "divider",
    minutes: 0,
    Component: EventLogo,
    notes: ["Event slide. Thank the organisers, then move on."],
  },
  {
    id: "speaker",
    title: "Speaker",
    kind: "content",
    minutes: 0,
    Component: Speaker,
    notes: ["Keep it to one line about yourself. This is part of the opening minute."],
  },
  {
    id: "reality",
    title: "The new reality",
    section: "Why we're here",
    kind: "content",
    minutes: 3,
    Component: NewReality,
    notes: [
      "Ask: \"Who here has built something with AI?\" then \"Who has received something built with AI and been told it's almost done?\" Tap the counters.",
      "The two groups in the room are the two sides of this talk.",
      "Keep the tone light. Most people will recognise themselves.",
      "\"It's almost done\" is the thread through the whole talk.",
      "Read the room: lean examples toward whichever group is larger.",
    ],
  },
  {
    id: "good",
    title: "This is a good thing",
    section: "Why we're here",
    kind: "content",
    minutes: 2,
    Component: GoodThing,
    notes: [
      "Avoid sounding defensive. Engineering welcomes this.",
      "Building is getting cheaper for everyone, and that's exactly why this is happening.",
      "To business owners: \"Keep building. This talk is about the step after.\"",
    ],
  },
  {
    id: "expect",
    title: "What you should expect from engineering",
    section: "Expectations",
    kind: "content",
    minutes: 4,
    Component: Expectations,
    notes: [
      "None of these expectations is \"write more code\".",
      "Flip the switch: 20-person team or one freelancer, the expectations are the same.",
      "For companies, extra capacity from AI doesn't have to mean fewer engineers. It can mean the same team accomplishing more.",
      "For small businesses, it means getting more out of each hour you pay a developer.",
    ],
  },
  {
    id: "gap",
    title: "\"It's almost done\": the gap",
    section: "Expectations",
    kind: "content",
    minutes: 3,
    Component: Gap,
    notes: [
      "\"Almost done\" usually means \"the visible 20% is done\".",
      "Dive below the waterline and click each item. Business impact first, technical name second.",
      "Building 2× faster doesn't make the product 2× better. Without engineering, you just reach the wrong place faster.",
      "Transition: \"Let me show you what this looks like in real life.\"",
    ],
  },
  {
    id: "case1",
    title: "Case #1: customer data",
    section: "Real cases",
    kind: "content",
    minutes: 3,
    Component: CaseData,
    notes: [
      "Tell it as a story: problem, discovery, impact. Don't name or blame people, departments or clients.",
      "Demo: change the order number in the link and watch someone else's order appear. Then switch the access check on.",
      "Say it once: \"These are based on real cases. I've changed the details, because the point is the pattern, not who did it.\"",
    ],
  },
  {
    id: "case2",
    title: "Case #2: scale and cost",
    section: "Real cases",
    kind: "content",
    minutes: 3,
    Component: CaseScale,
    notes: [
      "Two short stories: the promo day crash, and the AI bill.",
      "Drag the orders slider up to promo-day traffic. Then switch to the bill tab and click the button a few times.",
      "Business impact first: lost orders on the busiest day, a surprise monthly bill.",
    ],
  },
  {
    id: "case3",
    title: "Case #3: we shouldn't build this",
    section: "Real cases",
    kind: "content",
    minutes: 3,
    Component: CaseDontBuild,
    notes: [
      "This case matters most: it shows judgment, not just bug-catching.",
      "Small business owners especially value someone who saves them money by saying \"don't build this\".",
      "Drag the months slider: the custom tool keeps costing time to maintain; the ready-made app doesn't.",
    ],
  },
  {
    id: "roles",
    title: "What engineers do now",
    section: "The answer",
    kind: "content",
    minutes: 3,
    Component: Roles,
    notes: [
      "Yes, we still need engineers, but for different work. Use the cases as proof.",
      "Click each role; it links back to a case.",
      "For engineers: this is where your value is growing.",
      "For business owners: don't just ask \"can you build it?\", ask \"can you tell me what's wrong with what I built?\"",
    ],
  },
  {
    id: "when",
    title: "When you need engineering",
    section: "The answer",
    kind: "content",
    minutes: 3,
    Component: WhenToCall,
    notes: [
      "Ask the room for a real project and tick the boxes live.",
      "Gatekeeping here means guarding quality, not ideas.",
      "The arc: builders (before AI) → reviewers and gatekeepers (the cases) → enablers (where we're heading).",
      "If your company already does any of these, show it as a real example.",
      "Optional: how your team uses AI internally (auto PR review, test generation) as proof that engineers use AI too.",
    ],
  },
  {
    id: "takeaway",
    title: "Takeaway and Q&A",
    kind: "divider",
    minutes: 2,
    Component: Takeaway,
    notes: [
      "Tone: \"we need each other\", not \"only engineers should build\".",
      "Pick 1–2 discussion questions based on the room.",
      "Leave this slide up while people ask questions.",
    ],
  },
];
