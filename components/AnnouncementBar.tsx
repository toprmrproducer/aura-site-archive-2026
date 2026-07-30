'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

/**
 * Top-of-page announcement bar. Rotates through launch + promo messages with
 * a fade transition. Sits above the fixed Nav at z-[60].
 *
 * Order matters: the most important launch message goes first so reload
 * always shows it.
 */
const messages = [
  { tag: 'JUST LAUNCHED', body: 'AURA Ring 2 is here. Pre-orders shipping in 14 days.', href: '/#buy' },
  { tag: 'LAUNCH OFFER',  body: '$50 off your first ring. Code AURA50 at checkout.',     href: '/#buy' },
  { tag: 'WORLDWIDE',     body: 'Free shipping on every order, every country.',           href: '/subscription' },
  { tag: 'LIMITED',       body: 'First 1,000 rings only. Lock in your size now.',         href: '/#buy' }
]

export default function AnnouncementBar() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % messages.length), 4200)
    return () => clearInterval(id)
  }, [])

  const m = messages[idx]
  return (
    <div className="fixed top-0 inset-x-0 z-[60] bg-ink-900 text-dawn-50">
      <div className="mx-auto max-w-7xl px-8 h-9 flex items-center justify-center text-[11px] tracking-[0.18em] uppercase relative">
        <AnimatePresence mode="wait">
          <motion.a
            key={idx}
            href={m.href}
            className="absolute inset-0 flex items-center justify-center gap-3 hover:text-accent-cyan transition-colors"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          >
            <span className="px-2 py-0.5 rounded-full bg-accent-cyan/15 text-accent-cyan text-[10px] tracking-[0.22em]">{m.tag}</span>
            <span className="text-dawn-50/90">{m.body}</span>
            <span aria-hidden className="text-dawn-50/60">→</span>
          </motion.a>
        </AnimatePresence>
      </div>
    </div>
  )
}
