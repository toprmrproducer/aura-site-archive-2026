'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer id="footer" className="bg-ink-900 text-dawn-50 relative z-30">
      <div className="mx-auto max-w-7xl px-8 py-24 grid grid-cols-12 gap-8">
        <div className="col-span-12 md:col-span-6">
          <div className="flex items-center gap-2 mb-8">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="11" cy="11" r="3" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            <span className="font-display text-xl">AURA</span>
          </div>
          <p className="font-display text-3xl leading-tight max-w-md">
            Wellness inspired by nature. Engineered for the body you actually
            live in.
          </p>
          <p className="mt-8 text-sm text-pewter-200 max-w-md">
            Pre-orders open. First 1,000 rings ship in 14 days.
          </p>
        </div>

        <div className="col-span-6 md:col-span-2">
          <p className="eyebrow text-pewter-200 mb-4">Product</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/#buy"          className="hover:text-accent-cyan">The Ring</Link></li>
            <li><Link href="/subscription"  className="hover:text-accent-cyan">Subscription</Link></li>
            <li><Link href="/technology"    className="hover:text-accent-cyan">Technology</Link></li>
            <li><Link href="/#unboxing"     className="hover:text-accent-cyan">In the box</Link></li>
          </ul>
        </div>

        <div className="col-span-6 md:col-span-2">
          <p className="eyebrow text-pewter-200 mb-4">Company</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about"        className="hover:text-accent-cyan">About</Link></li>
            <li><Link href="/about#timeline" className="hover:text-accent-cyan">Story</Link></li>
            <li><Link href="/#press"       className="hover:text-accent-cyan">Press</Link></li>
            <li><a href="mailto:hello@aura.ring" className="hover:text-accent-cyan">Contact</a></li>
          </ul>
        </div>

        <div className="col-span-12 md:col-span-2">
          <p className="eyebrow text-pewter-200 mb-4">Support</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/subscription#faq" className="hover:text-accent-cyan">FAQ</Link></li>
            <li><a href="mailto:help@aura.ring" className="hover:text-accent-cyan">Help</a></li>
            <li><Link href="/subscription"     className="hover:text-accent-cyan">Returns</Link></li>
            <li><Link href="/about"            className="hover:text-accent-cyan">Privacy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-pewter-500/30">
        <div className="mx-auto max-w-7xl px-8 py-6 flex items-center justify-between text-xs text-pewter-200">
          <span>© 2026 AURA Wellness Co.</span>
          <span>Designed in Pune · Built to last</span>
        </div>
      </div>
    </footer>
  )
}
