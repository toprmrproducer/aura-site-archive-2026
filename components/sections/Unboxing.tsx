'use client'

import Image from 'next/image'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'

const inside = [
  'The AURA ring',
  'Magnetic charging dock',
  'Braided USB-C cable',
  'Sizing kit (8 sizes)',
  'Linen travel pouch',
  'Two-year warranty card'
]

/**
 * Ring is no longer routed through this section (exit fires at #unboxing in ScrollScene).
 * Layout now uses a larger box image + side-by-side contents card without an empty reserved column.
 */
export default function Unboxing() {
  return (
    <section id="unboxing" className="track section-bg-3 relative">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-32 w-full">
        <div className="grid grid-cols-12 gap-8 md:gap-10 items-center">
          {/* Larger box image */}
          <div className="col-span-12 md:col-span-7">
            <LiquidGlassCard
              blurIntensity="xl"
              shadowIntensity="md"
              glowIntensity="sm"
              borderRadius="28px"
              className="aspect-[4/3] overflow-hidden"
            >
              <Image
                src="/assets/unboxing.png"
                alt="AURA premium packaging — linen box with charcoal velvet cradle"
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover rounded-[28px]"
              />
            </LiquidGlassCard>
          </div>

          {/* Copy + contents */}
          <div className="col-span-12 md:col-span-5">
            <span className="inline-block mb-6 cta-pill text-ink-900 !py-2 !px-4 text-xs tracking-widest uppercase">
              In the box
            </span>
            <h2 className="display-1 text-[clamp(32px,5vw,64px)] mb-6 md:mb-8">
              Considered,
              <br />
              down to the linen.
            </h2>
            <p className="text-pewter-400 text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-lg">
              The unboxing is part of the product. Linen-wrapped exterior,
              cream tissue, a charcoal velvet cradle, designed to be the
              calmest five minutes of your week.
            </p>

            <LiquidGlassCard
              blurIntensity="lg"
              shadowIntensity="sm"
              glowIntensity="xs"
              borderRadius="20px"
              className="p-7"
            >
              <ul className="grid grid-cols-1 gap-3 text-sm">
                {inside.map((line) => (
                  <li key={line} className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-ink-900/60" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </LiquidGlassCard>
          </div>
        </div>
      </div>
    </section>
  )
}
