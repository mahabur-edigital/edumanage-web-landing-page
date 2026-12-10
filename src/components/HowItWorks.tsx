import { ArrowRight, ClipboardCheck, Settings2, Sparkles } from 'lucide-react'

const steps = [
  { number: '01', icon: ClipboardCheck, title: 'Tell us about your school', text: 'Share your goals, current workflows, and the challenges you want to solve.' },
  { number: '02', icon: Settings2, title: 'Shape your setup', text: 'Explore the relevant modules and discuss a configuration that fits your needs.' },
  { number: '03', icon: Sparkles, title: 'Get your team started', text: 'Plan onboarding with your team and get ready to bring school operations together.' },
]

function HowItWorks() {
  return (
    <section className="how-section section-pad" id="how-it-works">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">A straightforward start</span>
          <h2>From first conversation<br /><span>to a more connected school.</span></h2>
        </div>
        <div className="steps-grid">
          {steps.map(({ number, icon: Icon, title, text }, index) => (
            <article className="step-card" key={number}>
              <div className="step-top"><span>{number}</span><div className="step-icon"><Icon size={20} /></div></div>
              <h3>{title}</h3>
              <p>{text}</p>
              {index < steps.length - 1 && <ArrowRight className="step-arrow" size={18} aria-hidden="true" />}
            </article>
          ))}
        </div>
        <p className="process-note">Every school is different. We’ll work with you to understand the right next steps.</p>
      </div>
    </section>
  )
}

export default HowItWorks
