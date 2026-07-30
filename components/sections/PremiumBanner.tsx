'use client'

import Image from 'next/image'

/**
 * Sunset / dusk full-bleed photo with a huge faint "AURA" wordmark
 * positioned bottom-right — premium product-shoot inside-cover feel.
 * Lives between Testimonials and PressStrip.
 */
export default function PremiumBanner() {
  return (
    <section id="premium-banner" className="relative overflow-hidden">
      <div className="relative h-[70vh] w-full">
        <Image
          src="/assets/hero-bg-dusk.png"
          alt="AURA at dusk over the mountains"
          fill
          sizes="100vw"
          className="object-cover"
        />
        {/* Mid-frame darken so faint text stays legible */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 via-transparent to-ink-900/15" />

        {/* Massive faint AURA wordmark — bottom-right, like a luxury inside cover */}
        <div className="absolute inset-0 flex items-end justify-end">
          <div className="p-10 md:p-16 flex flex-col items-end">
            <p className="text-white/55 text-xs tracking-[0.45em] uppercase mb-4 drop-shadow-md">
              Wellness inspired by nature
            </p>
            <h2
              className="font-display font-light leading-none tracking-tightest text-white/15 drop-shadow-[0_2px_20px_rgba(0,0,0,0.3)] select-none"
              style={{ fontSize: 'clamp(120px, 22vw, 360px)' }}
            >
              AURA
            </h2>
          </div>
        </div>
      </div>
    </section>
  )
}
