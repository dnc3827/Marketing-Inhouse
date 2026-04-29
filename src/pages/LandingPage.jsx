import { Navbar, HeroSection, PricingSection, CaseStudySection, Footer, SEO } from '../components'

function LandingPage() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <SEO />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PricingSection />
        <CaseStudySection />
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage
