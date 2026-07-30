'use client'

import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'

const items = [
  {
    eyebrow: 'Sleep',
    title: 'Track every cycle.',
    body: 'Continuous heart-rate, HRV and skin-temperature variance translate into a precise sleep score the moment you wake.',
    spark: 'M0,20 C10,18 18,12 28,14 C40,16 48,8 58,9 C68,10 76,4 86,5 C94,6 100,2 108,3',
    metric: '94',
    trend: '+6'
  },
  {
    eyebrow: 'Recovery',
    title: 'Train at the right intensity.',
    body: 'AURA reads your readiness daily so the workouts you do match what your body can actually absorb.',
    spark: 'M0,16 C10,14 18,20 28,18 C40,16 48,22 58,20 C68,18 76,14 86,12 C94,10 100,8 108,7',
    metric: '88',
    trend: '+2'
  },
  {
    eyebrow: 'Stress',
    title: 'Catch tension early.',
    body: 'Real-time variance in your autonomic signals surfaces stress before you feel it, and prompts a one-minute reset.',
    spark: 'M0,14 C10,16 18,10 28,12 C40,14 48,18 58,16 C68,12 76,14 86,10 C94,8 100,12 108,10',
    metric: 'low',
    trend: ''
  }
]

const metrics = [
  { v: '99.2%',  k: 'precision' },
  { v: '1.4M',   k: 'signals / day' },
  { v: '< 1s',   k: 'update lag' }
]

/**
 * Redesigned v8 — less liquid glass, more editorial. Three signal blocks now
 * use a hairline-divided row with an inline sparkline + live-style metric,
 * not full glass cards. Headline + metric pill + closing pull-quote retained.
 */
export default function Benefits() {
  return (
    <section id="benefits" className="track section-bg-1 relative">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-32 w-full">
        <div className="grid grid-cols-12 gap-6 md:gap-8">
          {/* Reserved LEFT for ring */}
          <div className="hidden md:block md:col-span-5" aria-hidden />

          <div className="col-span-12 md:col-span-7">
            <span className="inline-block mb-6 cta-pill text-ink-900 !py-2 !px-4 text-xs tracking-widest uppercase">
              Daily balance
            </span>
            <h2 className="display-1 text-[clamp(32px,5vw,68px)] mb-8 md:mb-10">
              Three signals.
              <br />
              One calm number.
            </h2>

            {/* Metric pill. On mobile collapses to a column of three stacked
                pills so it never overflows the viewport. */}
            <LiquidGlassCard
              blurIntensity="lg"
              shadowIntensity="sm"
              glowIntensity="xs"
              borderRadius="9999px"
              className="inline-flex mb-10 md:mb-14 px-2 py-2 max-w-full"
            >
              <div className="flex items-center divide-x divide-pewter-300/40">
                {metrics.map((m) => (
                  <div key={m.k} className="px-3 md:px-5 first:pl-3 last:pr-3 flex flex-col items-center min-w-[90px] md:min-w-[120px]">
                    <span className="font-display text-base md:text-xl text-ink-900">{m.v}</span>
                    <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-pewter-400">{m.k}</span>
                  </div>
                ))}
              </div>
            </LiquidGlassCard>

            {/* Editorial signal rows — hairline dividers, inline sparklines, no glass cards */}
            <div className="divide-y divide-pewter-300/40 border-y border-pewter-300/40">
              {items.map((it) => (
                <div
                  key={it.eyebrow}
                  className="group grid grid-cols-12 gap-6 py-7 transition-colors hover:bg-dawn-50/40"
                >
                  <div className="col-span-12 md:col-span-3">
                    <p className="eyebrow mb-1 text-pewter-400">{it.eyebrow}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-4xl text-ink-900 tracking-tight">{it.metric}</span>
                      {it.trend && (
                        <span className="text-[10px] uppercase tracking-widest text-pewter-400">{it.trend}</span>
                      )}
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <h3 className="font-display text-2xl mb-2 tracking-tight">{it.title}</h3>
                    <p className="text-pewter-400 leading-relaxed">{it.body}</p>
                  </div>
                  <div className="col-span-12 md:col-span-3 flex items-center justify-end">
                    <svg width="110" height="28" viewBox="0 0 108 28" className="text-ink-900/70" aria-hidden>
                      <path
                        d={it.spark}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle r="2.4" fill="currentColor">
                        <animateMotion dur="6s" repeatCount="indefinite" path={it.spark} />
                      </circle>
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            {/* Closing pull-quote */}
            <div className="mt-16 max-w-2xl">
              <p className="font-display text-[clamp(28px,3.6vw,44px)] leading-snug tracking-tight text-ink-900">
                &ldquo;Three numbers do more for daily decisions
                <br className="hidden md:block" />
                than thirty.&rdquo;
              </p>
              <p className="mt-4 text-[10px] tracking-[0.32em] uppercase text-pewter-400">
                AURA Research, 2025
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
