import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/sections/Footer'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'
import { GlassButton } from '@/components/ui/glass-button'

export const metadata = {
  title: 'Technology — AURA',
  description: 'Inside the AURA Ring: a 4 mm² custom silicon module with optical heart-rate, SpO₂, skin-temperature and a 6-axis IMU, engineered for seven-day battery life.'
}

const sensors = [
  { label: 'Optical heart-rate', spec: '5 LEDs · 250 Hz sampling', body: 'Continuous BPM and HRV at rest, during workouts, and through every sleep stage.' },
  { label: 'SpO₂',                spec: 'Pulse-oximetry, night-only mode', body: 'Nightly blood-oxygen variance to surface sleep-disordered breathing patterns early.' },
  { label: 'Skin temperature',    spec: '±0.1 °C precision',     body: 'Sub-degree resolution for cycle tracking, illness onset and recovery readiness signals.' },
  { label: '6-axis IMU',          spec: 'Accelerometer + gyroscope', body: 'Detects activity, sleep positions, and steps without ever needing a phone in your pocket.' }
]

const materials = [
  { k: 'Grade 5 titanium',    v: 'Hypoallergenic, 4× harder than steel, ages without scratching.' },
  { k: 'Sapphire crystal',    v: 'The sensor window is 9H hardness — second only to diamond.' },
  { k: 'DLC coating',         v: 'Diamond-like carbon inner band, biocompatible and salt-resistant.' }
]

const certs = ['FDA Class II', 'CE marked', 'FCC ID', 'IP68', 'IEC 62133', 'EN ISO 10993']

export default function TechnologyPage() {
  return (
    <>
      <Nav />
      <main className="bg-dawn-50">
        {/* HERO */}
        <section className="relative overflow-hidden section-bg-2">
          <div className="absolute inset-0 opacity-25 mix-blend-screen">
            <Image src="/assets/nano-chip.png" alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div className="relative mx-auto max-w-7xl px-8 pt-40 pb-32">
            <div className="max-w-3xl">
              <span className="inline-block mb-6 px-4 py-2 rounded-full border border-white/15 bg-white/10 backdrop-blur-xl text-xs tracking-widest uppercase text-accent-cyan">◆ The technology</span>
              <h1 className="display-1 text-[clamp(56px,7vw,112px)] mb-8 text-dawn-50">
                Measured to the
                <br />
                <span className="text-accent-cyan">millimetre.</span>
              </h1>
              <p className="text-pewter-100/85 text-xl leading-relaxed max-w-xl">
                Four millimetres of custom silicon. Six sensors. Seven days of
                battery. Engineered for five years before a single one ever
                shipped.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl">
              {[
                { v: '4 mm²', k: 'sensor footprint' },
                { v: '7 d',   k: 'battery' },
                { v: '100 m', k: 'water depth' },
                { v: '4.2 g', k: 'total weight' }
              ].map((s) => (
                <LiquidGlassCard key={s.k} blurIntensity="lg" shadowIntensity="sm" glowIntensity="xs" borderRadius="18px" className="p-5 bg-white/[0.04]">
                  <p className="font-display text-3xl text-dawn-50">{s.v}</p>
                  <p className="text-[10px] uppercase tracking-widest text-pewter-200 mt-1">{s.k}</p>
                </LiquidGlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* SENSORS */}
        <section className="section-bg-3 py-32">
          <div className="mx-auto max-w-7xl px-8">
            <span className="inline-block mb-6 cta-pill text-ink-900 !py-2 !px-4 text-xs tracking-widest uppercase">Six sensors, one module</span>
            <h2 className="display-1 text-[clamp(36px,5vw,68px)] mb-16 max-w-3xl">
              Honest signals from the
              <br />
              tip of your finger.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sensors.map((s) => (
                <LiquidGlassCard key={s.label} blurIntensity="lg" shadowIntensity="sm" glowIntensity="xs" borderRadius="20px" className="p-8">
                  <div className="flex items-baseline justify-between mb-3">
                    <h3 className="font-display text-2xl tracking-tight">{s.label}</h3>
                    <span className="text-[10px] tracking-widest uppercase text-pewter-400">{s.spec}</span>
                  </div>
                  <p className="text-pewter-400 leading-relaxed">{s.body}</p>
                </LiquidGlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* BATTERY + CHARGING */}
        <section className="section-bg-2 py-32 relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-8 grid grid-cols-12 gap-10 items-center">
            <div className="col-span-12 md:col-span-6">
              <span className="inline-block mb-6 px-4 py-2 rounded-full border border-white/15 bg-white/10 backdrop-blur-xl text-xs tracking-widest uppercase text-accent-cyan">◇ Battery</span>
              <h2 className="display-1 text-[clamp(36px,5vw,64px)] mb-8 text-dawn-50">
                Seven days. <br /> Ninety minutes.
              </h2>
              <p className="text-pewter-100/80 max-w-md leading-relaxed mb-8">
                A 35 mAh solid-state cell pushes seven full days between charges
                — and refills completely in 90 minutes on the included magnetic
                dock. Charge it while you shower. Forget it for a week.
              </p>
              <div className="grid grid-cols-3 gap-3 max-w-md">
                <LiquidGlassCard blurIntensity="lg" shadowIntensity="sm" glowIntensity="xs" borderRadius="14px" className="p-4 bg-white/[0.04]">
                  <p className="font-display text-2xl text-dawn-50">7 d</p>
                  <p className="text-[10px] uppercase tracking-widest text-pewter-200 mt-1">per charge</p>
                </LiquidGlassCard>
                <LiquidGlassCard blurIntensity="lg" shadowIntensity="sm" glowIntensity="xs" borderRadius="14px" className="p-4 bg-white/[0.04]">
                  <p className="font-display text-2xl text-dawn-50">90 m</p>
                  <p className="text-[10px] uppercase tracking-widest text-pewter-200 mt-1">full charge</p>
                </LiquidGlassCard>
                <LiquidGlassCard blurIntensity="lg" shadowIntensity="sm" glowIntensity="xs" borderRadius="14px" className="p-4 bg-white/[0.04]">
                  <p className="font-display text-2xl text-dawn-50">35 mAh</p>
                  <p className="text-[10px] uppercase tracking-widest text-pewter-200 mt-1">solid-state</p>
                </LiquidGlassCard>
              </div>
            </div>
            <div className="col-span-12 md:col-span-6">
              <LiquidGlassCard blurIntensity="lg" shadowIntensity="md" glowIntensity="md" borderRadius="28px" className="aspect-[16/10] bg-white/[0.03]">
                <Image src="/assets/charging-dock.png" alt="AURA charging dock" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover rounded-[28px]" />
              </LiquidGlassCard>
            </div>
          </div>
        </section>

        {/* MATERIALS */}
        <section className="section-bg-3 py-32">
          <div className="mx-auto max-w-7xl px-8">
            <span className="inline-block mb-6 cta-pill text-ink-900 !py-2 !px-4 text-xs tracking-widest uppercase">Materials</span>
            <h2 className="display-1 text-[clamp(36px,5vw,64px)] mb-16 max-w-3xl">
              What touches your skin
              <br />
              matters more than the chip.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {materials.map((m) => (
                <LiquidGlassCard key={m.k} blurIntensity="lg" shadowIntensity="sm" glowIntensity="xs" borderRadius="20px" className="p-8">
                  <h3 className="font-display text-2xl tracking-tight mb-3">{m.k}</h3>
                  <p className="text-pewter-400 leading-relaxed">{m.v}</p>
                </LiquidGlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* DURABILITY + CERTS */}
        <section className="section-bg-2 py-32">
          <div className="mx-auto max-w-7xl px-8 grid grid-cols-12 gap-10">
            <div className="col-span-12 md:col-span-7">
              <span className="inline-block mb-6 px-4 py-2 rounded-full border border-white/15 bg-white/10 backdrop-blur-xl text-xs tracking-widest uppercase text-accent-cyan">◆ Durability</span>
              <h2 className="display-1 text-[clamp(36px,5vw,64px)] mb-8 text-dawn-50">
                Built to be forgotten.
              </h2>
              <p className="text-pewter-100/80 max-w-lg leading-relaxed mb-10">
                100 m water-resistance. Drop-tested to 2.5 m on tile. Salt-water
                cycled for 30 days with zero corrosion. Sapphire sensor window
                outlives every scratch your hands invent.
              </p>
              <div className="grid grid-cols-2 gap-3 max-w-md">
                {certs.map((c) => (
                  <LiquidGlassCard key={c} blurIntensity="lg" shadowIntensity="sm" glowIntensity="xs" borderRadius="12px" className="px-4 py-3 bg-white/[0.04]">
                    <p className="text-sm text-dawn-50 tracking-wide">{c}</p>
                  </LiquidGlassCard>
                ))}
              </div>
            </div>
            <div className="col-span-12 md:col-span-5 flex items-center">
              <LiquidGlassCard blurIntensity="lg" shadowIntensity="md" glowIntensity="md" borderRadius="28px" className="aspect-square w-full bg-white/[0.03]">
                <Image src="/assets/nano-chip.png" alt="AURA nano-chip" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-contain rounded-[28px]" />
              </LiquidGlassCard>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-dawn-50 py-32">
          <div className="mx-auto max-w-3xl px-8 text-center">
            <h2 className="display-1 text-[clamp(40px,6vw,84px)] mb-8">
              Enough words.
              <br />
              Try one on.
            </h2>
            <p className="text-pewter-400 text-lg leading-relaxed mb-12">
              $349. Free shipping. 30-day risk-free trial. Two-year warranty.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Link href="/subscription"><GlassButton size="lg">See plans →</GlassButton></Link>
              <Link href="/#buy" className="text-sm text-ink-900/70 hover:text-ink-900 underline-offset-4 hover:underline">Or buy the ring outright →</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
