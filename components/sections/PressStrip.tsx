'use client'

import Image from 'next/image'

const pubs = [
  { name: 'Bloomberg', src: '/assets/logos/bloomberg.webp', height: 38 },
  { name: 'CNBC',      src: '/assets/logos/cnbc.webp',      height: 52 },
  { name: 'BBC',       src: '/assets/logos/bbc.webp',       height: 48 },
  { name: 'CNN',       src: '/assets/logos/cnn.webp',       height: 42 },
  { name: 'WIRED',     src: '/assets/logos/wired.webp',     height: 38 },
  { name: 'Fox News',  src: '/assets/logos/fox-news.webp',  height: 48 }
]

/**
 * Real publications as a horizontal infinite marquee. Logo heights 38–52 px.
 * Array is doubled and the wrapper animates translateX(-50%) via the `marquee`
 * keyframe in tailwind.config.ts for a seamless loop.
 */
export default function PressStrip() {
  return (
    <section id="press" className="relative bg-dawn-50">
      <div className="relative w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/assets/press-strip-bg.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dawn-50/40 via-dawn-50/15 to-dawn-50/45" />
        </div>

        <div className="relative h-[28vh] min-h-[220px] flex flex-col items-center justify-center gap-7 px-8">
          <span className="cta-pill text-ink-900 !py-2 !px-4 text-[10px] tracking-[0.35em] uppercase">
            As featured in
          </span>

          <div
            className="relative w-full overflow-hidden"
            style={{
              maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)'
            }}
          >
            <div className="flex w-max items-center gap-20 animate-marquee">
              {[...pubs, ...pubs].map((p, i) => (
                <span
                  key={`${p.name}-${i}`}
                  className="relative inline-block grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition shrink-0"
                  style={{ height: `${p.height}px`, width: `${p.height * 4}px` }}
                >
                  <Image
                    src={p.src}
                    alt={p.name}
                    fill
                    sizes={`${p.height * 4}px`}
                    className="object-contain"
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
