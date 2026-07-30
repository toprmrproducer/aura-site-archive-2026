'use client'

import Image from 'next/image'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'
import { GlassButton } from '@/components/ui/glass-button'
import { AnimatedShinyText } from '@/components/ui/animated-shiny-text'
import { DotPattern } from '@/components/ui/dot-pattern'

const professions = ['Surgeons', 'Athletes', 'Founders', 'Parents', 'Pilots', 'Designers']

const feedCards = [
  { src: '/assets/hero-portrait.png',  handle: '@priya',  rot: '-rotate-3', z: 3 },
  { src: '/assets/about-founder.png',  handle: '@henrik', rot: 'rotate-2',  z: 2 },
  { src: '/assets/testimonial-1.png',  handle: '@kenji',  rot: '-rotate-1', z: 1 }
]

export default function Hero() {
  return (
    <section id="hero" className="track relative overflow-hidden">
      {/* Granite peak at sunrise (Cloudinary). NO overlays of any kind.
          q_auto:best forces Cloudinary to serve the highest-quality encoding.
          CSS filter cranks contrast + saturation for a punchier, high-contrast look. */}
      <div className="absolute inset-0 -z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/assets/hero-bg.png"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'contrast(1.18) saturate(1.12) brightness(1.02)' }}
        >
          <source
            src="https://res.cloudinary.com/dtxgvlmhm/video/upload/q_auto:best,vc_auto/v1780565808/Granite_peak_at_sunrise_202606041506_fpexvm.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 pt-28 md:pt-32 pb-16 md:pb-24 w-full">
        <div className="grid grid-cols-12 gap-6 items-center min-h-[78vh]">
          {/* Left — headline + IG mini-feed */}
          <div className="col-span-12 md:col-span-5 relative z-20">
            <a
              href="#about"
              className="group mb-5 md:mb-6 inline-flex items-center justify-center rounded-full border border-white/40 bg-white/30 backdrop-blur-xl px-4 py-1.5 transition hover:bg-white/45"
            >
              <AnimatedShinyText className="text-[10px] md:text-xs tracking-widest uppercase text-ink-900/80">
                <span>Introducing AURA Ring 2</span>
              </AnimatedShinyText>
              <span aria-hidden className="ml-1.5 text-ink-900/80">{'>'}</span>
            </a>

            <h1 className="display-1 text-[clamp(40px,7vw,108px)] text-white drop-shadow-[0_4px_40px_rgba(40,30,30,0.45)]">
              Wellness
              <br />
              inspired by
              <br />
              nature
            </h1>
            <p className="mt-6 md:mt-8 max-w-md text-white/95 text-base md:text-lg leading-relaxed drop-shadow-[0_2px_20px_rgba(40,30,30,0.5)]">
              A smart ring engineered with nano-precision sensors for sleep,
              stress and recovery. Worn so quietly you forget it is there.
            </p>

            {/* IG-style mini-feed. Hidden on the smallest screens because the
                ring composite occupies that vertical band on mobile. */}
            <div className="hidden sm:flex mt-6 md:mt-8 flex-col gap-2">
              <p className="text-[10px] tracking-[0.32em] uppercase text-white/70 drop-shadow">
                {'>'} From the AURA feed
              </p>
              <div className="flex items-end">
                {feedCards.map((c, i) => (
                  <div
                    key={c.handle}
                    className={`relative transform ${c.rot} transition-transform hover:scale-105 hover:-translate-y-1`}
                    style={{ marginLeft: i === 0 ? 0 : '-22px', zIndex: c.z }}
                  >
                    <LiquidGlassCard
                      blurIntensity="lg"
                      shadowIntensity="sm"
                      glowIntensity="xs"
                      borderRadius="10px"
                      className="w-[72px] h-[88px] overflow-hidden"
                    >
                      <Image src={c.src} alt="" fill sizes="72px" className="object-cover rounded-[10px]" />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-1.5 py-1">
                        <span className="text-[9px] tracking-wider text-white/95">{c.handle}</span>
                      </div>
                    </LiquidGlassCard>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-3 md:gap-4">
              <GlassButton size="lg" onClick={() => { window.location.hash = '#buy' }}>
                Shop now
              </GlassButton>
              <a href="#about" className="text-sm text-white/85 hover:text-white underline-offset-4 hover:underline">
                Why AURA
              </a>
            </div>
          </div>

          {/* Center — reserved for 3D ring (hovers just above the mountain peak) */}
          <div className="hidden md:block md:col-span-3" aria-hidden />

          {/* Right — "Closer to nature" full-bleed nature card with dot pattern texture */}
          <div className="col-span-12 md:col-span-4 relative z-20">
            <LiquidGlassCard
              blurIntensity="xl"
              shadowIntensity="md"
              glowIntensity="sm"
              borderRadius="22px"
              className="aspect-[4/5] overflow-hidden"
            >
              {/* Layered nature visual */}
              <Image
                src="/assets/hero-bg-square.png"
                alt="Sunlit mountain meadow at first light"
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
              {/* Dot-pattern texture overlay for premium grain */}
              <DotPattern
                width={14}
                height={14}
                cx={1}
                cy={1}
                cr={0.7}
                className="fill-white/15 mix-blend-overlay"
              />
              {/* Vertical gradient for legibility */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/5 to-black/55" />

              {/* Top — tiny eyebrow */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between text-white">
                <span className="text-[10px] tracking-[0.32em] uppercase opacity-90 backdrop-blur-sm bg-white/10 border border-white/20 px-2 py-1 rounded-full">
                  ◎ Sunrise · 5:42
                </span>
                <span className="text-[10px] tracking-widest uppercase opacity-80">04 · jun</span>
              </div>

              {/* Middle — display headline + small testimonial */}
              <div className="absolute inset-x-5 top-1/2 -translate-y-1/2 text-white">
                <p className="font-display text-[clamp(32px,8vw,40px)] leading-[0.95] tracking-tight mb-3 drop-shadow-[0_2px_20px_rgba(0,0,0,0.4)]">
                  Closer to
                  <br />
                  nature.
                </p>
                <p className="text-xs md:text-sm leading-relaxed text-white/85 max-w-[16ch] drop-shadow">
                  The body knows what the wrist forgets.
                </p>
              </div>

              {/* Bottom — overlapping avatars + rating + ship-in row */}
              <div className="absolute inset-x-5 bottom-5 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center -space-x-2">
                    {feedCards.map((c, i) => (
                      <span
                        key={c.src}
                        className="relative inline-block w-7 h-7 rounded-full overflow-hidden ring-2 ring-white/70"
                        style={{ zIndex: 3 - i }}
                      >
                        <Image src={c.src} alt="" fill sizes="28px" className="object-cover" />
                      </span>
                    ))}
                  </div>
                  <span className="text-[10px] tracking-widest uppercase opacity-90">+ 50k wearing AURA</span>
                </div>
                <div className="pt-3 border-t border-white/20 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xs tracking-wide" aria-label="4.9 out of 5 stars">★★★★★</span>
                    <span className="text-[10px] tracking-widest uppercase opacity-80 mt-0.5">4.9 · 2,847 reviews</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs">Ships in 14 days</span>
                    <span className="text-[10px] tracking-widest uppercase opacity-80 mt-0.5">Free worldwide</span>
                  </div>
                </div>
              </div>
            </LiquidGlassCard>
          </div>
        </div>
      </div>

      {/* Discoverable drag hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 text-[11px] tracking-widest uppercase pointer-events-none drop-shadow">
        ↻ click + drag the ring
      </div>
    </section>
  )
}
