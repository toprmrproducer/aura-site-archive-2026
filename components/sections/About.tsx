'use client'

import Image from 'next/image'
import { LiquidGlass, GlassPill } from '@/components/LiquidGlass'

export default function About() {
  return (
    <section id="about" className="track section-bg-3 relative">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-32 w-full">
        <div className="grid grid-cols-12 gap-6 md:gap-8 items-center">
          {/* Founder portrait card on LEFT */}
          <div className="col-span-12 md:col-span-5">
            <LiquidGlass tone="light" className="aspect-[3/4]">
              <Image
                src="/assets/about-founder.png"
                alt="AURA founder at the workshop"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </LiquidGlass>
          </div>

          {/* Copy + reserved RIGHT space for ring */}
          <div className="col-span-12 md:col-span-7 md:pl-12">
            <GlassPill className="mb-6">About AURA</GlassPill>
            <h2 className="display-1 text-[clamp(32px,5vw,68px)] mb-6 md:mb-8">
              Built quietly,
              <br />
              over five years.
            </h2>
            <p className="text-pewter-400 text-base md:text-lg leading-relaxed mb-6 max-w-xl">
              We started AURA because nothing on the market was honest about
              what your body was actually doing. Most wearables shout. We
              wanted one that listened.
            </p>
            <p className="text-pewter-400 text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-xl">
              Five years, three sensor revisions, and one obsession with
              precision later, AURA is the ring we wanted to wear ourselves.
            </p>
            <LiquidGlass className="p-6 max-w-md">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="font-display text-3xl">5 yrs</p>
                  <p className="text-xs uppercase tracking-widest text-pewter-400 mt-1">in development</p>
                </div>
                <div>
                  <p className="font-display text-3xl">23</p>
                  <p className="text-xs uppercase tracking-widest text-pewter-400 mt-1">sensor revisions</p>
                </div>
              </div>
            </LiquidGlass>
          </div>
        </div>
      </div>
    </section>
  )
}
