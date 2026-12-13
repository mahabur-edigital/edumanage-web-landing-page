import feeManagementHero from '../assets/fee-management-hero.png'
import feeGenerationArt from '../assets/fee-step-generate.png'
import feeNotificationArt from '../assets/fee-step-notification.png'
import feePaymentArt from '../assets/fee-step-payment.png'
import feeReceiptArt from '../assets/fee-step-receipt.png'

const feeSteps = [
  {
    image: feeGenerationArt,
    alt: '3D illustration of a school fee invoice and calculator',
    title: 'Create and assign fees',
    description: 'Set tuition, transport, exam, and custom fee heads, then assign them by class or student.',
  },
  {
    image: feeNotificationArt,
    alt: '3D illustration of a mobile phone receiving a fee notification',
    title: 'Notify families instantly',
    description: 'Send fee updates and due dates straight to parents and students on their mobile.',
  },
  {
    image: feePaymentArt,
    alt: '3D illustration of a mobile phone making a fee payment',
    title: 'Pay by mobile with UPI',
    description: 'Families can review the fee details and make a UPI payment from the student app.',
  },
  {
    image: feeReceiptArt,
    alt: '3D illustration of a printer producing a paid fee receipt',
    title: 'Track dues and receipts',
    description: 'See collected and outstanding fees, with payment records and receipts kept together.',
  },
]

function FeeManagement() {
  return (
    <section className="fee-management-section section-pad" id="fee-management">
      <div className="container">
        <div className="fee-management-hero">
          <div className="fee-management-copy">
            <span className="section-kicker">Fee management, made effortless</span>
            <h2>Every fee accounted for. <span>Every family in the loop.</span></h2>
            <p>Create fee structures, generate student-wise bills, notify families instantly, collect through UPI, and track paid and due amounts—all from one connected workflow.</p>
            <a className="text-link" href="#demo">Ask us about fee management <span aria-hidden="true">→</span></a>
          </div>
          <figure className="fee-management-visual">
            <img
              src={feeManagementHero}
              alt="3D illustration of a student mobile fee account, UPI payment, and paid receipt."
            />
          </figure>
        </div>

        <div className="fee-process">
          <div className="fee-process-heading">
            <span className="section-kicker">The complete fee workflow</span>
            <h3>A clear process for schools and families.</h3>
          </div>
          <div className="fee-process-grid">
            {feeSteps.map(({ image, alt, title, description }, index) => (
              <article className="fee-process-card" key={title}>
                <div className="fee-process-art">
                  <img src={image} alt={alt} loading="lazy" />
                </div>
                <div className="fee-process-copy">
                  <span className="fee-process-number">STEP 0{index + 1}</span>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeeManagement
