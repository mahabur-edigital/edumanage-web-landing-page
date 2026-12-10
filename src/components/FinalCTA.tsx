import { ArrowRight, Sparkles } from 'lucide-react'

function FinalCTA() {
  return (
    <section className="final-cta-section">
      <div className="container final-cta">
        <div className="cta-spark cta-spark-one"><Sparkles size={18} /></div>
        <div className="cta-spark cta-spark-two"><Sparkles size={12} /></div>
        <div className="final-cta-copy"><span className="cta-eyebrow">Make room for better school days</span><h2>Let’s make school<br />work <span>beautifully.</span></h2></div>
        <div className="final-cta-action"><p>Start with a conversation about what your school needs.</p><a className="button button-light" href="#demo">Request your demo <ArrowRight size={17} /></a></div>
      </div>
    </section>
  )
}

export default FinalCTA
