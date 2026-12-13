import trustClarity from '../assets/trust-clarity.png'
import trustConnected from '../assets/trust-connected.png'
import trustGrowth from '../assets/trust-growth.png'
import trustSchoolLife from '../assets/trust-school-life.png'

const principles = [
  {
    icon: trustConnected,
    tone: 'blue',
    title: 'Connected by design',
    text: 'Bring everyday school operations together in one coordinated workspace.',
  },
  {
    icon: trustClarity,
    tone: 'orange',
    title: 'Clarity you can act on',
    text: 'Keep important information organized, visible, and easy to understand.',
  },
  {
    icon: trustSchoolLife,
    tone: 'green',
    title: 'Made for school life',
    text: 'Purposeful tools for administrators, educators, students, and families.',
  },
  {
    icon: trustGrowth,
    tone: 'yellow',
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
          {principles.map(({ icon, tone, title, text }, index) => (
            <article className={`trust-item trust-tone-${tone}`} key={title}>
              <img className="trust-icon" src={icon} alt="" aria-hidden="true" />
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
