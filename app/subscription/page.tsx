import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/sections/Footer'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'
import { GlassButton } from '@/components/ui/glass-button'

export const metadata = {
  title: 'Subscription — AURA',
  description: 'Three tiers of AURA Insights — Basic, Pro, and Lifetime. Compare features, FAQs, and pick the plan that fits how you actually use the data.'
}

const tiers = [
  {
    name: 'Basic',
    price: '$0',
    cadence: '/forever',
    blurb: 'The numbers that matter, always free with the ring.',
    features: ['Daily sleep score', 'Daily readiness', 'Stress check', 'Steps + activity', '7-day trends'],
    cta: 'Included with ring',
    href: '/#buy',
    highlight: false
  },
  {
    name: 'Pro',
    price: '$9.99',
    cadence: '/month',
    blurb: 'For people who actually act on what the ring tells them.',
    features: [
      'Everything in Basic',
      '12-month trend memory',
      'Personalised wind-down + warm-up programs',
      'Cycle tracking & forecast (when relevant)',
      'Weekly written summary (PDF)',
      'Priority support'
    ],
    cta: 'Start 14-day free trial',
    href: '/#buy',
    highlight: true
  },
  {
    name: 'Lifetime',
    price: '$299',
    cadence: 'one-time',
    blurb: 'Pay once. Every future feature included. No subscription, ever.',
    features: [
      'Everything in Pro, permanently',
      'Up to 4 family members on one account',
      'All future AURA app features included',
      'Priority access to next-gen ring (with credit)'
    ],
    cta: 'Lock in Lifetime',
    href: '/#buy',
    highlight: false
  }
]

const faqs = [
  { q: 'Do I need a subscription to use the ring?',
    a: 'No. The core readings — sleep score, readiness, stress, activity — are free forever with the ring. Pro and Lifetime unlock deeper trends, programs and cycle tracking.' },
  { q: 'Can I cancel Pro at any time?',
    a: 'Yes, monthly Pro cancels in two clicks from the app and stops at the end of your billing cycle. No retention chats, no friction.' },
  { q: 'What does Lifetime actually cover?',
    a: 'Every Pro feature today, every Pro feature we ship in the future, on this ring and the next one. No re-subscription, no upsell emails, no fine print.' },
  { q: 'Is my health data sold or shared?',
    a: 'Never. Data is end-to-end encrypted and stays on your device + our European servers. We have never sold a row of data. We never will. Read the privacy paper for the full chain of custody.' },
  { q: 'Family plan?',
    a: 'Lifetime includes up to four family members on one account, each with their own ring and isolated data. We do not pool or compare across members without explicit opt-in.' },
  { q: 'Works without my phone?',
    a: 'Yes. The ring stores 14 days of data on-device. It will sync when you next open the app — flights, off-grid weekends, lost phones are all fine.' }
]

export default function SubscriptionPage() {
  return (
    <>
      <Nav />
      <main className="bg-dawn-50">
        {/* HERO */}
        <section className="section-bg-3 pt-40 pb-24">
          <div className="mx-auto max-w-7xl px-8 text-center">
            <span className="inline-block mb-6 cta-pill text-ink-900 !py-2 !px-4 text-xs tracking-widest uppercase">Plans</span>
            <h1 className="display-1 text-[clamp(56px,7vw,112px)] mb-8">
              Insights that
              <br />
              compound.
            </h1>
            <p className="text-pewter-400 text-xl leading-relaxed max-w-2xl mx-auto">
              The ring is the ring. Insights is the brain on top — three tiers,
              honest pricing, cancel in two clicks.
            </p>
          </div>
        </section>

        {/* TIERS */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tiers.map((t) => (
                <LiquidGlassCard
                  key={t.name}
                  blurIntensity="xl"
                  shadowIntensity={t.highlight ? 'lg' : 'md'}
                  glowIntensity={t.highlight ? 'md' : 'sm'}
                  borderRadius="24px"
                  className={`p-8 flex flex-col ${t.highlight ? 'ring-1 ring-accent-cyan/40' : ''}`}
                >
                  {t.highlight && (
                    <span className="inline-block self-start mb-4 px-3 py-1 rounded-full text-[10px] tracking-widest uppercase bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-display text-3xl tracking-tight mb-1">{t.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="font-display text-5xl">{t.price}</span>
                    <span className="text-pewter-400 text-sm">{t.cadence}</span>
                  </div>
                  <p className="text-pewter-400 leading-relaxed mb-8">{t.blurb}</p>

                  <ul className="grid gap-3 mb-10">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-ink-900/60 flex-none" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <Link href={t.href} className="inline-block w-full">
                      <GlassButton size="default" className="w-full">{t.cta}</GlassButton>
                    </Link>
                  </div>
                </LiquidGlassCard>
              ))}
            </div>

            <p className="text-center text-xs text-pewter-400 mt-10 max-w-xl mx-auto">
              All Pro features are free for the first 14 days when you activate
              a new ring. No card required. We&rsquo;ll remind you once before
              charging, ever.
            </p>
          </div>
        </section>

        {/* WHAT YOU GET */}
        <section className="section-bg-3 py-24">
          <div className="mx-auto max-w-5xl px-8 text-center">
            <h2 className="display-1 text-[clamp(36px,5vw,68px)] mb-6">
              Honest pricing,
              <br />
              by design.
            </h2>
            <p className="text-pewter-400 text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
              We charge for the ring once. We charge for advanced insights
              monthly. We do not charge for the basic readings the ring
              already gives you. There is no fourth tier.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <LiquidGlassCard blurIntensity="lg" shadowIntensity="sm" glowIntensity="xs" borderRadius="20px" className="p-7">
                <p className="text-[10px] tracking-widest uppercase text-pewter-400 mb-2">Free with ring</p>
                <p className="font-display text-xl">The numbers stay free, even if you never subscribe.</p>
              </LiquidGlassCard>
              <LiquidGlassCard blurIntensity="lg" shadowIntensity="sm" glowIntensity="xs" borderRadius="20px" className="p-7">
                <p className="text-[10px] tracking-widest uppercase text-pewter-400 mb-2">No locked sensors</p>
                <p className="font-display text-xl">Every sensor runs full-power on every tier.</p>
              </LiquidGlassCard>
              <LiquidGlassCard blurIntensity="lg" shadowIntensity="sm" glowIntensity="xs" borderRadius="20px" className="p-7">
                <p className="text-[10px] tracking-widest uppercase text-pewter-400 mb-2">No engagement tricks</p>
                <p className="font-display text-xl">No streaks, badges, or daily nags.</p>
              </LiquidGlassCard>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24">
          <div className="mx-auto max-w-3xl px-8">
            <span className="inline-block mb-6 cta-pill text-ink-900 !py-2 !px-4 text-xs tracking-widest uppercase">Questions</span>
            <h2 className="display-1 text-[clamp(36px,5vw,68px)] mb-12">
              Straight answers.
            </h2>

            <div className="grid gap-4">
              {faqs.map((f) => (
                <LiquidGlassCard key={f.q} blurIntensity="lg" shadowIntensity="sm" glowIntensity="xs" borderRadius="18px" className="p-7">
                  <h3 className="font-display text-xl tracking-tight mb-2">{f.q}</h3>
                  <p className="text-pewter-400 leading-relaxed">{f.a}</p>
                </LiquidGlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-bg-3 py-32">
          <div className="mx-auto max-w-3xl px-8 text-center">
            <h2 className="display-1 text-[clamp(40px,6vw,84px)] mb-8">
              Reserve your ring.
              <br />
              Decide on the plan later.
            </h2>
            <p className="text-pewter-400 text-lg leading-relaxed mb-12 max-w-xl mx-auto">
              Pick your size, choose your finish, lock in your spot. You pick
              Basic / Pro / Lifetime on day 15, after you&rsquo;ve actually used it.
            </p>
            <Link href="/#buy"><GlassButton size="lg">Reserve AURA — $349 →</GlassButton></Link>
            <p className="text-xs text-pewter-400 mt-6">
              Free shipping · 30-day trial · 2-year warranty
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
