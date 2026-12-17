# Do We Still Need Engineers Now That Everyone Can Code?

Interactive web deck for the talk by Arif Hidayah Rezaldy at Bancakan JogjaDevs 2026 (19 December 2026). 13 slides, 30 minutes, in the Bancakan 2026 slide template.

**Private.** Indexing is blocked by `public/robots.txt` and the `robots` meta tag.

## Run

Requires Node 20+ and pnpm.

```bash
pnpm install
pnpm dev                 # http://localhost:3000
pnpm build               # static export to out/
```

Desktop only (≥1024px). The 1600×900 stage scales to fit the window.

## Keyboard

| Key | Action |
|---|---|
| → / Space / PageDown | Next slide |
| ← / PageUp | Previous slide |
| Home / End | First / last slide |
| digits + Enter | Jump to slide N |
| N | Speaker notes (timing + notes) |
| F | Fullscreen |
| Esc | Leave fullscreen, or open the slide overview |

Deep link: `/#/slide/7`. The bottom bar has prev/next, overview, notes and fullscreen buttons; it fades when idle.

## Editing

| What | Where |
|---|---|
| Title, speaker, event, date | `src/lib/talk.ts` |
| Slide order, titles, timings, speaker notes | `src/components/slides/index.tsx` |
| Slides 1–2, 4–5 | `src/components/slides/Opening.tsx` |
| Slide 3 (speaker) | `src/components/slides/Speaker.tsx`, images in `public/speaker/` |
| Slides 6–7 | `src/components/slides/Expectations.tsx` |
| Slides 8–10 (real cases) | `src/components/slides/Cases.tsx` — each case is a `Story` object (`who`, `expected`, `found`, `impact`, `resolution`) |
| Slides 11–13 | `src/components/slides/Closing.tsx` |
| Template artwork (logos, bands, collaborators) | `public/brand/`, placed by `SlideFrame.tsx` and `Bands.tsx` in `src/components/deck/` |
| Colours | `src/app/globals.css`, and the 3D palette in `src/components/three/ThreeCanvas.tsx` |

The three cases are based on real cases with the details changed, and are tagged that way on the slide. The demo data and numbers are made up. Edit the `case1`, `case2promo`, `case2bill` and `case3` objects to change the stories.

## Structure

```
src/components/deck/     Deck shell: navigation, overview, notes panel, SlideFrame
src/components/slides/   slides; index.tsx is the ordered registry
src/components/three/    R3F scenes (lazy-loaded per slide), ThreeCanvas, Anchor
src/components/ui/       SplitText, Tilt, Magnetic, Parallax, Counter
src/lib/                 motion presets, talk facts, seeded random, three.js console filter
docs/                    local planning notes (git-ignored)
```

## 3D scenes

Each scene is a default export wrapped in `ThreeCanvas` and loaded with `next/dynamic` (`ssr: false`), so it only mounts while its slide is on screen. `useSceneEnv()` gives the palette and a `calm` flag for reduced motion.

Labels over 3D objects use `Anchor` + `bind` (`src/components/three/Anchor.tsx`): an `<Anchor>` inside the canvas projects its position onto a plain DOM element in an overlay. This replaces drei's `<Html>`, which throws on unmount with React 19.

## Notes

- Motion respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`; 3D scenes slow down via `calm`).
- Built on the shell of the earlier "Simplify" deck.
- Icons: [Lucide](https://lucide.dev) (ISC). No images or illustrations are bundled.
