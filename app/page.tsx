import dynamic from 'next/dynamic'
import Nav from '@/components/Nav'
import AnnouncementBar from '@/components/AnnouncementBar'
import Hero from '@/components/sections/Hero'
import PressStrip from '@/components/sections/PressStrip'
import About from '@/components/sections/About'
import Benefits from '@/components/sections/Benefits'
import CompanionApp from '@/components/sections/CompanionApp'
import Unboxing from '@/components/sections/Unboxing'
import BuyNow from '@/components/sections/BuyNow'
import Testimonials from '@/components/sections/Testimonials'
import PremiumBanner from '@/components/sections/PremiumBanner'
import Footer from '@/components/sections/Footer'

const ScrollScene = dynamic(() => import('@/components/ScrollScene'), { ssr: false })

/**
 * Page order — ChargingDock removed per user request.
 *   hero → press → about → benefits → app → unboxing → buy →
 *   testimonials → premium-banner → footer
 */
export default function Page() {
  return (
    <>
      <AnnouncementBar />
      <Nav />
      <ScrollScene />
      <main>
        <Hero />
        <PressStrip />
        <About />
        <Benefits />
        <CompanionApp />
        <Unboxing />
        <BuyNow />
        <Testimonials />
        <PremiumBanner />
      </main>
      <Footer />
    </>
  )
}
