import { ArrowRight } from 'lucide-react'
import admissionsIcon from '../assets/feature-icons/student-admissions.png'
import planningIcon from '../assets/feature-icons/academic-planning.png'
import teamIcon from '../assets/feature-icons/staff-directory.png'

const steps = [
  { number: '01', icon: admissionsIcon, title: 'Tell us about your school', text: 'Share your goals, current workflows, and the challenges you want to solve.', tone: 'orange' },
  { number: '02', icon: planningIcon, title: 'Shape your setup', text: 'Explore the relevant modules and discuss a configuration that fits your needs.', tone: 'blue' },
  { number: '03', icon: teamIcon, title: 'Get your team started', text: 'Plan onboarding with your team and get ready to bring school operations together.', tone: 'navy' },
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
          {steps.map(({ number, icon, title, text, tone }, index) => (
            <article className={`step-card step-tone-${tone}`} key={number}>
              <div className="step-top">
                <span className="step-number">{number}</span>
                <img className="step-illustration" src={icon} alt="" aria-hidden="true" />
              </div>
              <div className="step-copy">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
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
