import {
  Navbar,
  HeroSection,
  PricingSection,
  WorkflowSection,
  FAQSection,
  Footer,
  SEO,
  FloatingContact
} from '../components'

function LandingPage() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <SEO />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PricingSection />
        <WorkflowSection />
        <FAQSection />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}

export default LandingPage
