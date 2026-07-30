import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/sections/Footer'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'
import { GlassButton } from '@/components/ui/glass-button'

export const metadata = {
  title: 'About — AURA',
  description: 'AURA was built quietly, over five years, by a small team obsessed with precision and calm. This is the long version.'
}

const milestones = [
  { y: '2021', t: 'First sensor prototype', b: 'Twelve LEDs, one breadboard, a soldering iron that mostly worked. The first usable heart-rate trace was 89 BPM in a coffee shop.' },
  { y: '2022', t: 'Custom silicon taped out', b: 'Skipped commodity wearable chips. Designed the 4 mm² module from scratch with a partner foundry in Hsinchu.' },
  { y: '2023', t: 'Closed beta · 200 wearers', b: 'Surgeons, ultra-runners, new parents, two pilots. 47 things broke. 46 got fixed. One became a feature.' },
  { y: '2024', t: 'Sleep model validated', b: 'Two independent labs found AURA matched polysomnography (the gold standard) within 4% across 800 nights.' },
  { y: '2025', t: 'Public pre-orders open', b: 'Hardware finalized. App rewritten in the open. First 1,000 rings ship in 14 days.' }
]

const values = [
  { k: 'Precision', v: 'Anything we report has to be defensible to a clinician. If the data is fuzzy, we say so.' },
  { k: 'Calm',      v: 'No streaks, no badges, no notifications you did not ask for. The ring earns the room, not the foreground.' },
  { k: 'Honesty',   v: 'We do not sell data, dramatize numbers, or stretch what the sensors can actually measure.' }
]

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="bg-dawn-50">
        {/* HERO */}
        <section className="section-bg-3 pt-40 pb-24">
          <div className="mx-auto max-w-7xl px-8 grid grid-cols-12 gap-10 items-center">
            <div className="col-span-12 md:col-span-5">
              <LiquidGlassCard blurIntensity="xl" shadowIntensity="md" glowIntensity="sm" borderRadius="22px" className="aspect-[3/4]">
                <Image src="/assets/about-founder.png" alt="AURA founder at the workshop" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover rounded-[22px]" />
              </LiquidGlassCard>
            </div>
            <div className="col-span-12 md:col-span-7">
              <span className="inline-block mb-6 cta-pill text-ink-900 !py-2 !px-4 text-xs tracking-widest uppercase">About AURA</span>
              <h1 className="display-1 text-[clamp(48px,6.5vw,96px)] mb-8">
                Quiet,
                <br />
                by design.
              </h1>
              <p className="text-pewter-400 text-xl leading-relaxed max-w-xl mb-6">
                AURA started because nothing on the market was honest about what
                your body was actually doing. Most wearables shout. We wanted
                one that listened.
              </p>
              <p className="text-pewter-400 text-lg leading-relaxed max-w-xl">
                Five years, 23 sensor revisions, and one obsession with
                precision later — AURA is the ring we wanted to wear ourselves.
              </p>
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="py-32">
          <div className="mx-auto max-w-7xl px-8">
            <span className="inline-block mb-6 cta-pill text-ink-900 !py-2 !px-4 text-xs tracking-widest uppercase">The long version</span>
            <h2 className="display-1 text-[clamp(36px,5vw,68px)] mb-16 max-w-3xl">
              Five years, told
              <br />
              in five moments.
            </h2>

            <ol className="space-y-6">
              {milestones.map((m) => (
                <li key={m.y}>
                  <LiquidGlassCard blurIntensity="lg" shadowIntensity="sm" glowIntensity="xs" borderRadius="20px" className="p-8 grid grid-cols-12 gap-6 items-start">
                    <div className="col-span-12 md:col-span-2">
                      <span className="font-display text-4xl text-ink-900">{m.y}</span>
                    </div>
                    <div className="col-span-12 md:col-span-10">
                      <h3 className="font-display text-2xl tracking-tight mb-2">{m.t}</h3>
                      <p className="text-pewter-400 leading-relaxed max-w-2xl">{m.b}</p>
                    </div>
                  </LiquidGlassCard>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* VALUES */}
        <section className="section-bg-3 py-32">
          <div className="mx-auto max-w-7xl px-8">
            <span className="inline-block mb-6 cta-pill text-ink-900 !py-2 !px-4 text-xs tracking-widest uppercase">What we stand on</span>
            <h2 className="display-1 text-[clamp(36px,5vw,68px)] mb-16 max-w-3xl">
              Three things we
              <br />
              refuse to compromise.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((v) => (
                <LiquidGlassCard key={v.k} blurIntensity="lg" shadowIntensity="sm" glowIntensity="xs" borderRadius="20px" className="p-8">
                  <h3 className="font-display text-3xl tracking-tight mb-3">{v.k}</h3>
                  <p className="text-pewter-400 leading-relaxed">{v.v}</p>
                </LiquidGlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-dawn-50 py-32">
          <div className="mx-auto max-w-3xl px-8 text-center">
            <h2 className="display-1 text-[clamp(40px,6vw,84px)] mb-8">
              The rest is in
              <br />
              your hands.
            </h2>
            <p className="text-pewter-400 text-lg leading-relaxed mb-12">
              Reserve a ring. Wear it for thirty days. Decide for yourself
              whether quiet beats loud.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Link href="/#buy"><GlassButton size="lg">Reserve AURA — $349 →</GlassButton></Link>
              <Link href="/subscription" className="text-sm text-ink-900/70 hover:text-ink-900 underline-offset-4 hover:underline">See subscription plans →</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
