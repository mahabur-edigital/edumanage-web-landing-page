import { HeartHandshake, School, UserRoundCheck } from 'lucide-react'

const audiences = [
  { number: '01', icon: School, title: 'For school leaders', subtitle: 'See the whole picture.', body: 'Bring key school operations into a clearer view, support better decisions, and spend less time stitching together updates.' },
  { number: '02', icon: UserRoundCheck, title: 'For teachers & staff', subtitle: 'Make everyday work flow.', body: 'Give your team a more organized way to manage classroom administration, student information, and recurring tasks.' },
  { number: '03', icon: HeartHandshake, title: 'For parents & families', subtitle: 'Stay closer to school life.', body: 'Create a more connected school experience with timely communication and clearer access to relevant information.' },
]

function Benefits() {
  return (
    <section className="benefits-section section-pad" id="benefits">
      <div className="container benefits-layout">
        <div className="benefits-intro">
          <span className="section-kicker">Designed for the whole community</span>
          <h2>Good school days start with <span>everyone in sync.</span></h2>
          <p>Rafsplaza brings each school community closer to the information and workflows that help them do their best work.</p>
          <a className="text-link" href="#demo">Find the right fit for your school <span aria-hidden="true">→</span></a>
        </div>
        <div className="audience-list">
          {audiences.map(({ number, icon: Icon, title, subtitle, body }) => (
            <article className="audience-card" key={number}>
              <span className="audience-number">{number}</span>
              <div className="audience-icon"><Icon size={20} strokeWidth={1.8} /></div>
              <div className="audience-copy"><h3>{title}</h3><h4>{subtitle}</h4><p>{body}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits
