'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'
import { GlassButton } from '@/components/ui/glass-button'
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink
} from '@/components/ui/navigation-menu'
import { Cpu, BatteryCharging, ShieldCheck, Award, Users, Star, Newspaper, Mail, Sparkles, Repeat, Infinity, HelpCircle, Menu, X } from 'lucide-react'

type Item = { title: string; href: string; desc?: string; icon?: any }

const technology: Item[] = [
  { title: 'Nano-chip & sensors',   href: '/technology#chip',        desc: 'Six signals on a 4 mm² silicon module.',         icon: Cpu },
  { title: 'Battery & charging',    href: '/technology#battery',     desc: 'Seven days. Ninety minutes to refill.',          icon: BatteryCharging },
  { title: 'Materials & durability',href: '/technology#materials',   desc: 'Grade-5 titanium, sapphire crystal, DLC.',       icon: ShieldCheck },
  { title: 'Certifications',        href: '/technology#certifications', desc: 'FDA Class II, CE, FCC, IP68.',                icon: Award }
]

const company: Item[] = [
  { title: 'Our story',     href: '/about#timeline', desc: 'Five years, told in five moments.', icon: Users },
  { title: 'Reviews',       href: '/#testimonials',  desc: 'People who notice the quiet things.', icon: Star },
  { title: 'Press',         href: '/#press',         desc: 'Bloomberg, CNBC, BBC, CNN, WIRED, Fox.', icon: Newspaper },
  { title: 'Contact',       href: 'mailto:hello@aura.ring', desc: 'hello@aura.ring',           icon: Mail }
]

const subscription: Item[] = [
  { title: 'Basic — free',       href: '/subscription#basic',    desc: 'The numbers that matter, free forever.', icon: Sparkles },
  { title: 'Pro — $9.99/mo',     href: '/subscription#pro',      desc: 'Trends, programs, weekly summary.',      icon: Repeat },
  { title: 'Lifetime — $299',    href: '/subscription#lifetime', desc: 'Pay once, every future feature.',         icon: Infinity },
  { title: 'FAQ',                href: '/subscription#faq',      desc: 'Cancel, data, family, offline.',          icon: HelpCircle }
]

function MenuColumn({ items }: { items: Item[] }) {
  return (
    <ul className="grid w-[640px] grid-cols-2 gap-1 p-2">
      {items.map((it) => (
        <li key={it.href}>
          <NavigationMenuLink asChild>
            <Link href={it.href} className="block group">
              <div className="flex items-start gap-3 rounded-xl px-4 py-3 hover:bg-white/55 transition-colors">
                {it.icon && (
                  <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-lg border border-ink-900/10 bg-white/40">
                    <it.icon className="size-4 text-ink-900/80" aria-hidden />
                  </span>
                )}
                <div>
                  <p className="text-sm font-medium text-ink-900">{it.title}</p>
                  {it.desc && <p className="mt-0.5 text-xs text-pewter-400 leading-snug">{it.desc}</p>}
                </div>
              </div>
            </Link>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  )
}

function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null
  const sections: { label: string; items: Item[] }[] = [
    { label: 'Technology',   items: technology },
    { label: 'About',        items: company },
    { label: 'Subscription', items: subscription }
  ]
  return (
    <div className="fixed inset-0 z-[70] md:hidden">
      <div className="absolute inset-0 bg-ink-900/50 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-x-3 top-3 bottom-3 rounded-3xl bg-dawn-50/95 backdrop-blur-2xl border border-white/60 shadow-2xl overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-pewter-300/40">
          <span className="font-display text-lg tracking-[0.18em] text-ink-900">AURA</span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="w-9 h-9 grid place-items-center rounded-full bg-white/60 hover:bg-white text-ink-900 transition-colors"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="p-4 space-y-6">
          <Link href="/" onClick={onClose} className="block px-3 py-2 text-base text-ink-900 hover:bg-white/60 rounded-xl">
            Home
          </Link>
          {sections.map((sec) => (
            <div key={sec.label}>
              <p className="px-3 mb-2 text-[10px] tracking-[0.32em] uppercase text-pewter-400">{sec.label}</p>
              <ul className="space-y-1">
                {sec.items.map((it) => (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      onClick={onClose}
                      className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-white/60 transition-colors"
                    >
                      {it.icon && (
                        <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-lg border border-ink-900/10 bg-white/40 shrink-0">
                          <it.icon className="size-4 text-ink-900/80" aria-hidden />
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink-900">{it.title}</p>
                        {it.desc && <p className="mt-0.5 text-xs text-pewter-400 leading-snug">{it.desc}</p>}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link href="/#buy" onClick={onClose} className="block">
            <GlassButton size="lg">Buy AURA</GlassButton>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="fixed top-12 left-0 right-0 z-50 pointer-events-none px-3 md:px-4">
        <LiquidGlassCard
          blurIntensity="xl"
          shadowIntensity="sm"
          glowIntensity="xs"
          borderRadius="9999px"
          className="mx-auto max-w-6xl pointer-events-auto"
        >
          <div className="flex items-center justify-between px-4 md:px-6 py-2.5 md:py-3">
            {/* Brand */}
            <Link href="/" className="flex items-center gap-2 md:gap-3 text-ink-900 group min-w-0">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden className="transition-transform group-hover:rotate-6 shrink-0">
                <circle cx="14" cy="14" r="12" stroke="currentColor" strokeWidth="0.8" opacity="0.35" />
                <circle cx="14" cy="14" r="8.5" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="14" cy="14" r="6.5" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
                <rect x="20.2" y="12.4" width="2.4" height="3.2" rx="0.6" fill="#F0A858" />
                <circle cx="14" cy="14" r="1" fill="currentColor" />
              </svg>
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-display text-base md:text-lg tracking-[0.18em] font-medium">AURA</span>
                <span className="hidden md:inline text-[8px] tracking-[0.32em] uppercase text-pewter-400 mt-0.5">Ring . 2nd gen</span>
              </div>
            </Link>

            {/* Desktop dropdowns */}
            <NavigationMenu className="hidden md:flex">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/" className="px-3 py-1.5 text-sm text-pewter-400 hover:text-ink-900 transition-colors rounded-full">
                      Home
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Technology</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <MenuColumn items={technology} />
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>About</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <MenuColumn items={company} />
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Subscription</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <MenuColumn items={subscription} />
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Right side: desktop Buy AURA OR mobile hamburger */}
            <div className="flex items-center gap-2">
              <Link href="/#buy" className="hidden sm:block">
                <GlassButton size="sm">Buy AURA</GlassButton>
              </Link>
              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="md:hidden grid place-items-center w-10 h-10 rounded-full bg-white/55 hover:bg-white border border-white/60 text-ink-900 transition-colors"
              >
                <Menu className="size-4" />
              </button>
            </div>
          </div>
        </LiquidGlassCard>
      </header>
      <MobileDrawer open={open} onClose={() => setOpen(false)} />
    </>
  )
}
