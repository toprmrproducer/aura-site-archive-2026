'use client'

import { ReactNode } from 'react'
import clsx from 'clsx'

/**
 * Heavy "liquid glass" surface — frosted backdrop, subtle inner highlight,
 * faint chromatic edge, soft halo. Pure CSS, no JS.
 *
 * Variants:
 *   tone="light"  — for use on dawn / cream sections
 *   tone="dark"   — for use on ink / dusk sections
 *   tone="mirror" — high-reflectivity neutral, default
 */
export function LiquidGlass({
  children,
  tone = 'mirror',
  className,
  as: Tag = 'div'
}: {
  children: ReactNode
  tone?: 'light' | 'dark' | 'mirror'
  className?: string
  as?: any
}) {
  const toneClasses = {
    light: 'bg-[rgba(255,250,247,0.42)] border-white/60 text-ink-900',
    dark: 'bg-[rgba(14,16,20,0.40)] border-white/12 text-dawn-50',
    mirror: 'bg-[rgba(255,255,255,0.18)] border-white/35 text-ink-900'
  }[tone]

  return (
    <Tag
      className={clsx(
        'relative overflow-hidden rounded-3xl border',
        'backdrop-blur-2xl backdrop-saturate-150',
        'shadow-[0_30px_80px_-20px_rgba(60,70,90,0.35),inset_0_1px_0_0_rgba(255,255,255,0.55),inset_0_-1px_0_0_rgba(0,0,0,0.08)]',
        toneClasses,
        className
      )}
    >
      {/* specular top edge */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.9) 50%, transparent 100%)'
        }}
      />
      {/* caustic shimmer — slow radial gradient sweep */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-px opacity-[0.55] mix-blend-overlay"
        style={{
          background:
            'radial-gradient(120% 60% at 30% 0%, rgba(255,255,255,0.65) 0%, transparent 50%), radial-gradient(80% 60% at 80% 100%, rgba(168,181,199,0.45) 0%, transparent 60%)'
        }}
      />
      {/* faint chromatic edge — subliminal premium */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl"
        style={{
          boxShadow:
            'inset 0 0 0 0.5px rgba(125,211,252,0.18), inset 0 0 0 1px rgba(232,220,208,0.06)'
        }}
      />
      <div className="relative h-full w-full">{children}</div>
    </Tag>
  )
}

/**
 * A small liquid-glass pill — for spec badges, CTAs, eyebrow chips.
 */
export function GlassPill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/40',
        'bg-white/30 backdrop-blur-xl backdrop-saturate-150 text-xs tracking-widest uppercase',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]',
        className
      )}
    >
      {children}
    </span>
  )
}
