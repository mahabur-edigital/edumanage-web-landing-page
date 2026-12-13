import Benefits from '../components/Benefits'
import AttendanceAutomation from '../components/AttendanceAutomation'
import ContactForm from '../components/ContactForm'
import DashboardPreview from '../components/DashboardPreview'
import FAQ from '../components/FAQ'
import Features from '../components/Features'
import FeeManagement from '../components/FeeManagement'
import FinalCTA from '../components/FinalCTA'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import MobileAppPreview from '../components/MobileAppPreview'
import Navbar from '../components/Navbar'
import Pricing from '../components/Pricing'
import ProductShowcase from '../components/ProductShowcase'
import TrustSection from '../components/TrustSection'

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductShowcase />
        <TrustSection />
        <Features />
        <section className="dashboard-section section-pad" id="dashboard">
          <div className="container">
            <div className="section-heading dashboard-section-heading">
              <span className="section-kicker">A closer look</span>
              <h2>Everything in view.<br /><span>Nothing left to guess.</span></h2>
              <p>A sample look at how school information can come together in one clear, considered workspace.</p>
            </div>
            <DashboardPreview />
          </div>
        </section>
        <AttendanceAutomation />
        <FeeManagement />
        <MobileAppPreview />
        <Benefits />
        <HowItWorks />
        <Pricing />
        <FAQ />
        <ContactForm />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

export default Home
