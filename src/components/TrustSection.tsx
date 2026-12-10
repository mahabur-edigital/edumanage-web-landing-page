import { BookOpenCheck, Layers3, ShieldCheck, Sparkles } from 'lucide-react'

const principles = [
  {
    icon: Layers3,
    title: 'Connected by design',
    text: 'Bring everyday school operations together in one coordinated workspace.',
  },
  {
    icon: ShieldCheck,
    title: 'Clarity you can act on',
    text: 'Keep important information organized, visible, and easy to understand.',
  },
  {
    icon: BookOpenCheck,
    title: 'Made for school life',
    text: 'Purposeful tools for administrators, educators, students, and families.',
  },
  {
    icon: Sparkles,
    title: 'Room to grow',
    text: 'A flexible foundation that can support your school as it evolves.',
  },
]

function TrustSection() {
  return (
    <section className="trust-section section-pad" id="trust">
      <div className="container">
        <div className="trust-heading">
          <div>
            <span className="section-kicker">A better way to work</span>
            <h2>Less time chasing details.<br /><span>More focus on students.</span></h2>
          </div>
          <p>School administration is complex. IEMS brings daily workflows into one clear, connected workspace.</p>
        </div>
        <div className="trust-grid">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <article className="trust-item" key={title}>
              <div className={`trust-icon trust-icon-${index + 1}`}><Icon size={21} strokeWidth={1.8} /></div>
              <span className="trust-index" aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustSection
