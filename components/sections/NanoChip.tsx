'use client'

import Image from 'next/image'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'

// Trimmed from 4 specs to 2 — the user explicitly asked for less density here.
const specs = [
  { k: '4 mm²', v: 'silicon footprint' },
  { k: '7 d',   v: 'on a single charge' }
]

export default function NanoChip() {
  return (
    <section id="tech" className="track section-bg-2 relative overflow-hidden">
      {/* Faint chip image bleeds into right edge */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[55vw] aspect-square opacity-30 mix-blend-screen">
        <Image src="/assets/nano-chip.png" alt="" fill sizes="60vw" className="object-contain" />
      </div>

      <div className="relative mx-auto max-w-7xl px-8 py-32 w-full">
        <div className="grid grid-cols-12 gap-8 items-center">
          <div className="col-span-12 md:col-span-7">
            <span className="inline-block mb-6 px-4 py-2 rounded-full border border-white/15 bg-white/10 backdrop-blur-xl text-xs tracking-widest uppercase text-accent-cyan">
              ◆ Nano chip
            </span>
            <h2 className="display-1 text-[clamp(36px,5vw,72px)] mb-8 text-dawn-50">
              The whole sensor stack.
              <br />
              <span className="text-accent-cyan">In four millimetres.</span>
            </h2>
            <p className="text-pewter-100/80 max-w-lg leading-relaxed mb-10">
              Optical heart-rate, SpO₂, skin-temperature, and a 6-axis IMU on
              one custom silicon module — quiet enough to run a full week
              without you ever noticing.
            </p>

            <div className="grid grid-cols-2 gap-4 max-w-md">
              {specs.map((s) => (
                <LiquidGlassCard
                  key={s.k}
                  blurIntensity="lg"
                  shadowIntensity="sm"
                  glowIntensity="xs"
                  borderRadius="16px"
                  className="p-5 bg-white/[0.04]"
                >
                  <p className="font-display text-3xl text-dawn-50">{s.k}</p>
                  <p className="text-xs uppercase tracking-widest text-pewter-200 mt-1">{s.v}</p>
                </LiquidGlassCard>
              ))}
            </div>
          </div>

          <div className="hidden md:block md:col-span-5" aria-hidden />
        </div>
      </div>
    </section>
  )
}
