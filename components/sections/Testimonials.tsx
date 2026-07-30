'use client'

import Image from 'next/image'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'

const quotes = [
  {
    quote: 'It is the only thing on me that I forget I am wearing. The recovery score has rebuilt how I plan training weeks.',
    name: 'Kenji Tanaka',
    role: 'Ultra-marathoner',
    location: 'Kyoto, Japan',
    img: '/assets/testimonial-1.png'
  },
  {
    quote: 'I sleep better now because AURA is honest with me in the morning. No theatrics, just a number that turns out to be right.',
    name: 'Priya Nair',
    role: 'Chief Operating Officer',
    location: 'London, UK',
    img: '/assets/hero-portrait.png'
  },
  {
    quote: 'The stress check caught a bad week before I noticed it. That alone earned its place on my hand.',
    name: 'Henrik Aalbers',
    role: 'Surgeon, retired',
    location: 'Utrecht, NL',
    img: '/assets/about-founder.png'
  }
]

/**
 * v13. Killed the absolute-positioned 88px open-quote glyph that was sitting on
 * top of the first word of each quote and reading as garbled text. Replaced with
 * a small separated quote bullet ABOVE the quote, wrapped the quote in proper
 * smart quotes inline. Bumped top padding from pt-44 to pt-56 so the headline
 * is well clear of the announcement bar + fixed nav at any scroll position.
 */
export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-dawn-50">
      <div className="mx-auto max-w-7xl px-8 pt-56 pb-32 w-full">
        <span className="inline-block mb-6 cta-pill text-ink-900 !py-2 !px-4 text-xs tracking-[0.32em] uppercase">
          Worn by
        </span>
        <h2
          className="display-1 text-[clamp(40px,5.5vw,76px)] mb-4 max-w-3xl tracking-tight leading-[1.05]"
          style={{ fontFeatureSettings: '"liga", "calt", "dlig"' }}
        >
          People who notice
          <br />
          the quiet things.
        </h2>
        <p className="text-pewter-400 text-lg max-w-xl mb-16 leading-relaxed">
          Real wearers, real wrists. The kind of people who know the
          difference between a number that sounds right and one that is.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quotes.map((q, i) => (
            <LiquidGlassCard
              key={i}
              blurIntensity="xl"
              shadowIntensity="md"
              glowIntensity="sm"
              borderRadius="24px"
              className="p-7 flex flex-col gap-6 hover:scale-[1.01] transition-transform"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative bg-gradient-to-br from-dawn-100 to-pewter-200">
                <Image
                  src={q.img}
                  alt={q.name}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover"
                />
                {/* Subtle bottom gradient for premium feel */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />
                {/* Floating location tag */}
                <span className="absolute top-3 left-3 text-[10px] tracking-[0.28em] uppercase text-white/90 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-sm">
                  {q.location}
                </span>
              </div>

              {/* Small separated quote bullet above the text, no overlap */}
              <div className="flex items-center gap-3">
                <span className="font-display italic text-2xl text-ink-900/40 leading-none">&ldquo;</span>
                <span className="h-px flex-1 bg-pewter-300/60" />
              </div>

              <blockquote>
                <p
                  className="font-display text-[18px] leading-[1.5] text-ink-900 italic tracking-tight"
                  style={{ fontFeatureSettings: '"liga", "calt", "dlig"' }}
                >
                  {q.quote}
                </p>
              </blockquote>

              {/* Hairline divider + refined byline */}
              <figcaption className="pt-4 mt-auto border-t border-pewter-300/50">
                <div className="font-display text-base text-ink-900 tracking-tight">{q.name}</div>
                <div className="text-[10px] tracking-[0.28em] uppercase text-pewter-400 mt-1">
                  {q.role}
                </div>
              </figcaption>
            </LiquidGlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
