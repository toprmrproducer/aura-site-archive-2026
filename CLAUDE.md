# AURA Wellness Ring — repo guide

Premium scroll-driven product site for AURA, a smart wellness ring concept.
Next.js 14 + React Three Fiber + GSAP ScrollTrigger + Lenis smooth scroll.

**Project location:** `~/iCloud/website/aura-site/` (real path: `~/Library/Mobile Documents/com~apple~CloudDocs/website/aura-site/`). Moved to iCloud on 4 Jun 2026 so the MacBook Air picks up the same tree per enforcement rule `website-projects-live-in-icloud-website-folder`. `node_modules` and `.next` are renamed to `*.nosync` so iCloud skips them; each Mac runs its own `npm install`.

## Run

```bash
cd ~/iCloud/website/aura-site
npm install     # first time on a new Mac, or after a fresh clone
npm run dev
# http://localhost:3000
```

## Folder structure

```
aura-site/
├─ app/
│  ├─ layout.tsx        ← root layout + metadata
│  ├─ page.tsx          ← `/` Home — Nav + ScrollScene + all home sections + Footer
│  ├─ technology/page.tsx   ← `/technology` — chip, sensors, battery, materials, durability, certs
│  ├─ subscription/page.tsx ← `/subscription` — Basic/Pro/Lifetime tiers, FAQ, conversion CTA
│  ├─ about/page.tsx        ← `/about` — founder, 5-year timeline, values, CTA
│  └─ globals.css       ← shadcn base tokens, brand HSL, ring-canvas styles
├─ components/
│  ├─ Nav.tsx           ← top liquid-glass nav pill
│  ├─ Ring3D.tsx        ← 3D ring (GLB + procedural fallback + PresentationControls + ambient spin)
│  ├─ ScrollScene.tsx   ← pinned canvas + GSAP choreography (callback-based, NOT scrub)
│  ├─ ui/               ← shadcn-style primitives
│  │  ├─ liquid-glass-card.tsx     SVG-turbulence frosted glass
│  │  ├─ glass-button.tsx          Apple Tahoe WebP-displacement glass btn
│  │  ├─ animated-shiny-text.tsx   shimmering text via Tailwind keyframe
│  │  ├─ glow.tsx                  radial brand glow overlay
│  │  └─ dot-pattern.tsx           SVG dot grid texture
│  └─ sections/
│     ├─ Hero.tsx              #hero            ring hovers above peak (y −0.10), draggable, IG mini-feed left
│     ├─ PressStrip.tsx        #press           "As featured in" band — real pubs (Bloomberg/Fast Co./TC/Verge/Wired/GQ), ring OVERLAPS during scroll (no z-index)
│     ├─ About.tsx             #about           ring RIGHT (+1.8), ×1.5
│     ├─ Benefits.tsx          #benefits        ring LEFT (-1.6), ×2.0 — ENLARGED; metric row + closing pull-quote
│     ├─ CompanionApp.tsx      #app             ring RIGHT (+2.0), normal
│     ├─ Unboxing.tsx          #unboxing        NO ring (fade-out fires here); wider box image
│     ├─ ChargingDock.tsx      #dock            NO ring; wider dock image
│     ├─ BuyNow.tsx            #buy             ring RETURNS — CENTER (0,0), ×1.2, ambient + draggable
│     ├─ Testimonials.tsx      #testimonials    final fade-out exit; 3 real-face portrait cards
│     ├─ PremiumBanner.tsx     #premium-banner  dusk image + giant faint AURA wordmark (canvas hard-hidden)
│     └─ Footer.tsx                              the only true footer (links + brand)
├─ lib/utils.ts          ← cn() helper (shadcn standard)
├─ prompts/              ← 14 source-of-truth JSON image prompts
├─ public/
│  ├─ assets/            ← rendered Higgsfield PNGs (hero-bg, portrait, founder, etc.)
│  └─ models/aura-ring.glb  ← Meshy Lumen Orbit Ring GLB (47 MB)
├─ PROMPT_PLAYBOOK.md    ← universal JSON → image-model adapter spec
└─ README.md             ← run + drop-in instructions
```

## Component patterns

- **Every glass surface uses `LiquidGlassCard`** from `components/ui/`. Pass `blurIntensity`, `shadowIntensity`, `glowIntensity`, `borderRadius`. Do NOT roll your own glass — the SVG turbulence filter, multi-layer highlights, and outer glow are pre-tuned.
- **Every CTA uses `GlassButton`** from `components/ui/glass-button.tsx`. The WebP displacement map MUST stay base64-inlined — do not externalize.
- **Section IDs are load-bearing.** ScrollScene references `#hero`, `#about`, `#benefits`, `#app`, `#unboxing`, `#dock`, `#buy`, `#testimonials`, `#press`, `#premium-banner`. Changing an ID requires updating ScrollScene's SECTIONS array.
- **Footer is the only `<footer>` on the page.** PressStrip is a mid-page band, not a footer.

## Scroll choreography rules (CRITICAL)

See `~/.claude/rule-bank/r3f-scroll-choreography-no-overlap.md`. Summary:

1. **Discrete callbacks, NOT scrub.** Each section's `ScrollTrigger.create()` uses `onEnter` / `onLeaveBack` callbacks that fire `gsap.to(duration: 0.9, ease: 'power3.inOut', overwrite: true)`. Never use `scrub` with overlapping section triggers — it creates a "reset" glitch when adjacent triggers fire opposite-direction interpolation.
2. **Hero pose has NO trigger.** The initial `gsap.set()` IS the hero pose. The first ScrollTrigger targets `#about`. This guarantees the ring stays put through the entire hero section.
3. **Every transition uses `overwrite: true`.** Adjacent triggers can fire in close succession when scrolling fast — overwrite lets the newer tween cancel the older one cleanly.
4. **Always-on ambient spin** lives in `Ring3D.tsx` `useFrame`, applied to the INNER group so it composes with PresentationControls (user drag) and outer GSAP transforms.
5. **Interactive sections are `#hero` and `#buy`.** Drag works in both. PresentationControls is wired in `Ring3D.tsx`; `ring-canvas-interactive` toggles `pointer-events: auto` via Lenis scroll listener.
6. **Ring exits at `#unboxing`, returns at `#buy`.** Pattern: fade-out at unboxing → corridor (dock) → fade-in at buy → fade-out at testimonials (final). `#premium-banner` hard-hide is a safety net only.
7. **PressStrip has NO z-index** so the canvas (z-10) renders on top, letting the ring overlap the press wordmarks during scroll. Press bg opacity dropped to 50% so ring shows through cleanly.

## Image assets

- Drop new renders in `public/assets/` with canonical names. JSON specs live in `prompts/`.
- Real-person portraits used in Testimonials: `testimonial-1.png` (Kenji), `hero-portrait.png` (Priya), `about-founder.png` (Henrik).
- For new sections, write a JSON prompt in `prompts/NN_name.json` following the playbook BEFORE rendering. Then mirror the playbook updates to vault `Notes/Playbooks/AURA Image Prompt Playbook.md` (enforcement rule: `playbooks-always-go-to-vault.md`).

## Project-specific rules

- **No bloated installs.** Colima, Docker Desktop, Talker, Anaconda, MuMu / BlueStacks are banned without explicit approval (rule: `no-bloated-software-installs.md`). Small focused libs (motion, cva, three, etc.) install freely.
- **All test screenshots → `/tmp/` only.** Never write PNGs to the repo or the vault.
- **Always update this file** when the repo structure or section IDs change.

## Deployment

Local dev only at the moment. Production target TBD — site is a concept/portfolio piece.
