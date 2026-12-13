import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import faqIllustration from '../assets/faq-3d-question-help.png'

const questions = [
  { question: 'What is a School ERP system?', answer: 'A School ERP brings core school operations—such as student records, attendance, fees, academics, and communication—into a coordinated digital platform.' },
  { question: 'Can IEMS work for our school’s existing processes?', answer: 'The best setup depends on your workflows and requirements. Book a conversation to discuss how your school currently works and which platform modules are relevant.' },
  { question: 'What pricing options are available?', answer: 'Choose daily, monthly, or 1–5 year plans billed per user, or the unlimited-user Prime Plan. The dedicated pricing page shows every rate, 18% GST, total price, extra user credits, and free months. Every paid option includes all Pro modules; confirm your school’s setup and final quote with our team.' },
  { question: 'Can we pay online from the pricing page?', answer: 'The current checkout is an illustrative preview and does not process payments. A live checkout requires a payment provider account and a secure server integration.' },
  { question: 'How long does setup and onboarding take?', answer: 'Timing depends on your school’s scope, data, and rollout preferences. We’ll discuss the steps and a realistic onboarding plan during your consultation.' },
  { question: 'Can parents and teachers access the platform?', answer: 'IEMS is designed to support the different people involved in school life. Available access and workflows can be discussed during a product walkthrough.' },
  { question: 'What can families and teachers do from mobile?', answer: 'The mobile experience is designed to let parents and teachers access student reports, homework updates, and relevant school information from a phone.' },
  { question: 'How do we request a product demo?', answer: 'Use the demo request form below to share your contact details and school size. The form currently provides a local confirmation only; it does not send your information to a server.' },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="faq-section section-pad" id="faq">
      <div className="container faq-layout">
        <div className="faq-intro">
          <span className="section-kicker">Good questions, clear answers</span>
          <h2>Things you may<br /><span>want to know.</span></h2>
          <p>Still wondering if it’s right for your school? We’d be happy to talk it through.</p>
          <a className="text-link" href="#demo">Talk to our team <span aria-hidden="true">→</span></a>
          <img
            className="faq-illustration"
            src={faqIllustration}
            alt="3D school question mark with a teacher and learning icons"
          />
        </div>
        <div className="faq-list">
          {questions.map(({ question, answer }, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-panel-${index}`
            return (
              <article className={`faq-item${isOpen ? ' is-open' : ''}`} key={question}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenIndex(isOpen ? null : index)}>
                    <span className="faq-question-icon" aria-hidden="true">?</span>
                    <span className="faq-question-label">{question}</span>
                    <span className="faq-chevron"><ChevronDown size={18} /></span>
                  </button>
                </h3>
                <div className="faq-answer" id={panelId} hidden={!isOpen}><p>{answer}</p></div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQ
