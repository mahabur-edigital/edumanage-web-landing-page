import { ArrowDown, ArrowRight, Check } from 'lucide-react'
import heroDevices from '../assets/UntitledDesign.png'

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> School management, made clearer</div>
          <h1>One school.<br />Every workflow.<br /><span>In sync.</span></h1>
          <p className="hero-description">
            Bring admissions, attendance, fees, academics, and family communication
            into one connected school platform.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#demo">
              Book a product demo <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-secondary" href="#features">
              Explore the platform
            </a>
          </div>
          <div className="hero-assurance">
            <span><Check size={15} aria-hidden="true" /> Built for school teams</span>
            <span><Check size={15} aria-hidden="true" /> One connected workspace</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <img
            className="hero-device-image"
            src={heroDevices}
            alt="Rafsplaza school dashboard displayed on a desktop monitor, laptop, tablet, and phone."
          />
        </div>
      </div>
      <a href="#trust" className="hero-scroll" aria-label="Scroll to platform benefits">
        <ArrowDown size={16} aria-hidden="true" /> Discover the difference
      </a>
    </section>
  )
}

export default Hero
