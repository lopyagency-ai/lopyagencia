import { Navbar } from "@/components/lopy/navbar"
import { Hero } from "@/components/lopy/hero"
import { Ticker } from "@/components/lopy/ticker"
import { Journey } from "@/components/lopy/journey"
import { ValueProposition } from "@/components/lopy/value-proposition"
import { Services } from "@/components/lopy/services"
import { Cases } from "@/components/lopy/cases"
import { FAQ } from "@/components/lopy/faq"
import { CTA } from "@/components/lopy/cta"
import { Footer } from "@/components/lopy/footer"
import { WhatsAppButton } from "@/components/lopy/whatsapp-button"
import { ScrollProgress } from "@/components/lopy/scroll-progress"
import { SmoothScroll } from "@/components/lopy/smooth-scroll"

export default function LopyPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-[#f5f5f5]">
      {/* Smooth Scroll */}
      <SmoothScroll />
      
      {/* Scroll Progress Bar */}
      <ScrollProgress />
      
      <Navbar />
      <Hero />
      <Ticker />
      <Journey />
      <ValueProposition />
      <Services />
      <Cases />
      <FAQ />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
