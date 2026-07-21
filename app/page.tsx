import { IntroSequence } from "@/components/intro-sequence"
import { StarField } from "@/components/star-field"
import { HeroSection } from "@/components/hero-section"
import { MetricsStrip } from "@/components/metrics-strip"
import { DashboardSection } from "@/components/dashboard-section"
import { ContactSection } from "@/components/contact-section"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Intro video → light flash → reveals the portfolio */}
      <IntroSequence />

      {/* Interstellar video background — autoplay + loop */}
      <video
        aria-hidden
        className="fixed inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster="/images/gargantua-bg.png"
      >
        <source src="/videos/interstellar-bg.mp4" type="video/mp4" />
      </video>
      {/* Gargantua fallback layer behind video */}
      <div
        aria-hidden
        className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/gargantua-bg.png')" }}
      />
      {/* Lighter overlay + subtle vignette — keeps the Interstellar glow visible */}
      <div
        aria-hidden
        className="fixed inset-0 bg-background/35"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 65% 35%, transparent 0%, oklch(0.14 0.03 265 / 30%) 60%, oklch(0.11 0.02 265 / 72%) 100%)",
        }}
      />
      <StarField />

      <div className="relative z-10">
        <HeroSection />
        <MetricsStrip />
        <DashboardSection />
        <ContactSection />
      </div>
    </main>
  )
}
