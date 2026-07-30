'use client'

/**
 * Redesigned v8 — less glass, more premium product visual.
 * The 4 metric mini-cards are gone. The right column now shows a single
 * phone-mockup SVG with a fake AURA dashboard inside (circular sleep ring,
 * readiness arc, stress dot, HRV bars). Reads like an actual app screenshot.
 */
export default function CompanionApp() {
  return (
    <section id="app" className="track section-bg-1 relative">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-32 w-full">
        <div className="grid grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Copy — clean editorial, no glass */}
          <div className="col-span-12 md:col-span-6">
            <span className="inline-block mb-6 cta-pill text-ink-900 !py-2 !px-4 text-xs tracking-widest uppercase">
              Companion app
            </span>
            <h2 className="display-1 text-[clamp(32px,5vw,68px)] mb-6 md:mb-8">
              Your day,
              <br />
              at a glance.
            </h2>
            <p className="text-pewter-400 text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-lg">
              A single screen for the four numbers that actually matter. No
              streaks, no shame, no notifications you didn&rsquo;t ask for.
            </p>

            {/* Inline editorial metric grid. Stays 2x2 on mobile (compact),
                grows on desktop. */}
            <div className="grid grid-cols-2 gap-px bg-pewter-300/40 border border-pewter-300/40 max-w-md w-full">
              {[
                { k: 'Sleep score', v: '94',  delta: '+6' },
                { k: 'Readiness',   v: '88',  delta: '+2' },
                { k: 'Stress',      v: 'low', delta: ',' },
                { k: 'HRV avg',     v: '64',  delta: '+4' }
              ].map((s) => (
                <div key={s.k} className="bg-dawn-50 p-4 md:p-5">
                  <p className="text-[10px] uppercase tracking-widest text-pewter-400">{s.k}</p>
                  <div className="flex items-baseline justify-between mt-2">
                    <p className="font-display text-2xl md:text-3xl">{s.v}</p>
                    <span className="text-xs text-pewter-400">{s.delta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — phone mockup. Centered on mobile, left-aligned on desktop
              so the WebGL ring doesn't collide. */}
          <div className="col-span-12 md:col-span-6 flex items-center justify-center md:justify-start mt-4 md:mt-0">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */

function PhoneMockup() {
  return (
    <div
      className="relative aspect-[9/19] w-[240px] md:w-[280px] rounded-[42px] bg-ink-900 p-3 shadow-[0_40px_80px_-20px_rgba(60,70,90,0.35),0_0_0_1px_rgba(255,255,255,0.04)]"
      style={{ boxShadow: '0 50px 100px -25px rgba(40,40,60,0.45), 0 0 0 1px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)' }}
    >
      {/* Screen */}
      <div className="absolute inset-3 rounded-[34px] bg-gradient-to-b from-[#0E1014] to-[#1A1D24] overflow-hidden">
        {/* Status bar */}
        <div className="flex items-center justify-between px-5 pt-3 text-[10px] text-dawn-50/80 tracking-wide">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-1.5 rounded-sm bg-dawn-50/90" />
            <span className="w-3 h-1.5 rounded-sm bg-dawn-50/60" />
          </span>
        </div>

        {/* Greeting */}
        <div className="px-5 pt-4">
          <p className="text-[10px] uppercase tracking-widest text-dawn-50/40">Today</p>
          <p className="font-display text-2xl text-dawn-50 leading-tight mt-1">Good morning, Priya.</p>
          <p className="text-[11px] text-dawn-50/55 mt-1">You slept like a stone.</p>
        </div>

        {/* Sleep ring */}
        <div className="relative mt-5 flex items-center justify-center">
          <svg viewBox="0 0 120 120" width="170" height="170" aria-hidden>
            <defs>
              <linearGradient id="sleepGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%"   stopColor="#7DD3FC" />
                <stop offset="100%" stopColor="#F4A89C" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r="50" stroke="rgba(255,255,255,0.06)" strokeWidth="6" fill="none" />
            <circle
              cx="60" cy="60" r="50"
              stroke="url(#sleepGrad)" strokeWidth="6" fill="none"
              strokeDasharray="314.16"
              strokeDashoffset="18.85"
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
            />
            <text x="60" y="58" textAnchor="middle" fontSize="28" fontFamily="Georgia, serif" fill="#F4EDE4">94</text>
            <text x="60" y="74" textAnchor="middle" fontSize="8"  letterSpacing="1.5" fill="rgba(244,237,228,0.5)">SLEEP SCORE</text>
          </svg>
        </div>

        {/* Readiness gauge */}
        <div className="px-5 mt-4">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-dawn-50/40 mb-1.5">
            <span>Readiness</span>
            <span>88 / 100</span>
          </div>
          <div className="relative h-1.5 rounded-full bg-white/8 overflow-hidden">
            <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: '88%', background: 'linear-gradient(90deg,#7DD3FC,#F4A89C)' }} />
          </div>
        </div>

        {/* HRV bars */}
        <div className="px-5 mt-4">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-dawn-50/40 mb-2">
            <span>HRV last 7 nights</span>
            <span className="text-dawn-50/75">64 avg</span>
          </div>
          <div className="flex items-end gap-1.5 h-10">
            {[36, 48, 52, 60, 58, 65, 64].map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm"
                style={{
                  height: `${v}%`,
                  background: i === 6 ? 'linear-gradient(180deg,#7DD3FC,#F4A89C)' : 'rgba(232,220,208,0.35)'
                }}
              />
            ))}
          </div>
        </div>

        {/* Stress dot */}
        <div className="px-5 mt-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
          <span className="text-[10px] uppercase tracking-widest text-dawn-50/60">Stress: low all day</span>
        </div>
      </div>
    </div>
  )
}
