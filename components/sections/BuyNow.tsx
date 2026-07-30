'use client'

import Image from 'next/image'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'
import { GlassButton } from '@/components/ui/glass-button'

/**
 * Ring no longer renders here — the h-[44vh] center reservation that used to
 * hold the BIG ring is removed. Headline + price pill now read cleanly.
 */
export default function BuyNow() {
  return (
    <section
      id="buy"
      className="relative h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Full-bleed cinematic plate */}
      <div className="absolute inset-0">
        <Image src="/assets/buy-now-bg.png" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-dawn-50/40 via-dawn-50/15 to-dawn-50/70" />
      </div>

      {/* Whole content sized to fit in 100vh — fixed-canvas ring at viewport
          center lands cleanly in the pocket between subtitle and price pill
          regardless of scroll position. */}
      <div className="relative mx-auto max-w-3xl px-5 md:px-8 w-full text-center flex flex-col items-center justify-center h-full py-8 md:py-12">
        <span className="inline-block mb-5 cta-pill text-ink-900 !py-2 !px-4 text-[10px] md:text-xs tracking-widest uppercase">
          Now shipping worldwide
        </span>
        <h2 className="display-1 text-[clamp(36px,5.5vw,84px)] mb-5 text-ink-900 leading-[0.95]">
          Yours.
          <br />
          Quietly extraordinary.
        </h2>
        <p className="text-ink-900/70 text-sm md:text-base leading-relaxed max-w-lg mx-auto mb-2 px-2">
          One ring. Seven days of battery. A lifetime of insight into the
          body you carry every day.
        </p>

        {/* Ring pocket. Shorter on mobile so the price pill stays in view. */}
        <div className="flex-1 min-h-[160px] md:min-h-[260px] w-full" aria-hidden />

        <LiquidGlassCard
          blurIntensity="xl"
          shadowIntensity="md"
          glowIntensity="md"
          borderRadius="9999px"
          className="inline-block p-2 pl-5 md:pl-7 pr-2 max-w-full"
        >
          <div className="flex items-center gap-3 md:gap-6">
            <span className="font-display text-xl md:text-2xl text-ink-900">$349</span>
            <GlassButton size="lg">Buy AURA</GlassButton>
          </div>
        </LiquidGlassCard>

        <p className="mt-4 text-[11px] md:text-xs text-ink-900/60 px-2">
          Free shipping . 30-day trial . 2-year warranty
        </p>
      </div>
    </section>
  )
}
