# AURA — premium scroll-driven wellness ring site

> Next.js 14 + React Three Fiber + GSAP ScrollTrigger + Lenis smooth scroll.
> A pinned 3D ring choreographs across five tracks: **center → left → right → center (Buy CTA) → exits before footer**.

---

## Run

```bash
cd ~/Downloads/aura-site
npm install
npm run dev
# open http://localhost:3000
```

## Project map

```
aura-site/
├─ PROMPT_PLAYBOOK.md          ← universal JSON → image-model adapter spec
├─ prompts/                    ← 7 source-of-truth JSON prompts
│  ├─ 01_hero_mountain.json
│  ├─ 02_lifestyle_portrait_card.json
│  ├─ 03_nano_chip_macro.json
│  ├─ 04_lifestyle_sleep_metrics.json
│  ├─ 05_lifestyle_movement_stress.json
│  ├─ 06_buy_now_lifestyle.json
│  └─ 07_testimonial_portrait.json
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx                 ← composes Nav + ScrollScene + sections
│  └─ globals.css
├─ components/
│  ├─ Nav.tsx
│  ├─ Ring3D.tsx               ← procedural placeholder — swap with your GLB
│  ├─ ScrollScene.tsx          ← pinned canvas + GSAP choreography
│  └─ sections/
│     ├─ Hero.tsx              #hero
│     ├─ Benefits.tsx          #benefits   (ring moves LEFT)
│     ├─ NanoChip.tsx          #tech       (ring moves RIGHT)
│     ├─ BuyNow.tsx            #buy        (ring centers, scales up)
│     ├─ Testimonials.tsx      #testimonials (ring fades out)
│     └─ Footer.tsx            #footer     (ring hidden)
└─ public/assets/              ← drop rendered images here
```

## Scroll choreography (the whole thing in one table)

| Section          | Ring position | Ring scale | Notes                                     |
|------------------|---------------|------------|-------------------------------------------|
| `#hero`          | center (0,0)  | 1.00       | Idle Y-spin, headline left, portrait right |
| `#benefits`      | LEFT (-2, .1) | 1.00       | Tilts -.15 X, +.18 Z — copy lives right    |
| `#tech`          | RIGHT (+2,-.1)| 1.00       | Tilts +.15 X, -.22 Z — copy lives left     |
| `#buy`           | center, z +.4 | 1.18       | Ring re-centers and grows above CTA pill   |
| `#testimonials`  | center, opacity → 0 | 0.60 | Canvas wrapper fades; ring shrinks         |
| `#footer`        | `visibility: hidden` | —    | Hard-killed via ScrollTrigger.onEnter      |

All keyframes live in [`components/ScrollScene.tsx`](components/ScrollScene.tsx) — adjust by editing scrub triggers, no other file touches it.

## Dropping in your final 3D ring model

When the real GLB / GLTF arrives:

1. Save it to `public/models/aura-ring.glb`.
2. In `components/Ring3D.tsx`, replace the body of the `<group>` with:
   ```tsx
   import { useGLTF } from '@react-three/drei'
   const { scene } = useGLTF('/models/aura-ring.glb')
   return <group ref={ref}><primitive object={scene} /></group>
   ```
3. The parent ref still drives position / rotation / scale, so the choreography keeps working untouched.

## Rendering the images

Each `prompts/*.json` is the source of truth. Read [`PROMPT_PLAYBOOK.md`](PROMPT_PLAYBOOK.md) §3 for per-model adapters (Higgsfield Nano Banana Pro / seedream / FLUX / Midjourney). Drop the final WebP renders into `public/assets/` with these filenames:

- `hero-bg.webp`             ← from `01_hero_mountain.json` (replaces `.hero-bg` CSS gradient)
- `hero-portrait.webp`        ← from `02_lifestyle_portrait_card.json`
- `nano-chip.webp`            ← from `03_nano_chip_macro.json`
- `benefit-sleep.webp`        ← from `04_lifestyle_sleep_metrics.json`
- `benefit-stress.webp`       ← from `05_lifestyle_movement_stress.json`
- `buy-now-bg.webp`           ← from `06_buy_now_lifestyle.json`
- `testimonial-1.webp`, `testimonial-2.webp`, `testimonial-3.webp`  ← from `07_testimonial_portrait.json` (three variants)

Until then the placeholders are CSS gradients in the dawn palette — the site is fully testable in a browser without any renders.

## Brand notes

- **Type:** display set is `var(--font-display)` (drop a Söhne / Tiempos / IBM Plex Serif in `app/layout.tsx`).
- **Palette:** dawn (blush) + pewter (cool gray) + ink + accent cyan. All Tailwind tokens in `tailwind.config.ts`.
- **Voice:** quiet, confident, no superlatives. "A number that turns out to be right." not "revolutionary AI insights."
