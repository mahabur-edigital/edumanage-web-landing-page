import { useEffect } from 'react'
import { BellRing, Check, Clock3, LockKeyhole, ShieldCheck, Smartphone } from 'lucide-react'
import BlogFooter from '../components/BlogFooter'
import BlogHeader from '../components/BlogHeader'
import PricingCalculator from '../components/PricingCalculator'
import { paidAccess } from '../data/pricing'

function PricingPage() {
  useEffect(() => {
    document.title = 'Pricing | Rafsplaza School ERP'
    document.querySelector('meta[name="description"]')?.setAttribute(
      'content',
      'View every Rafsplaza School ERP plan price, compare per-user terms, estimate GST, and explore the unlimited-user Prime Plan.',
    )
  }, [])

  return (
    <div className="standalone-page payment-page">
      <BlogHeader activePage="pricing" />
      <main>
        <section className="commerce-hero">
          <div className="container commerce-hero-inner">
            <span className="section-kicker">PRICING</span>
            <h1>Clear pricing for every school.<br /><span>Flexible plans that fit.</span></h1>
            <p>Every paid plan includes access to the Rafsplaza school platform, mobile experiences, and notifications for connected school workflows.</p>
            <div className="commerce-hero-points"><span><Check size={14} /> All listed Pro modules</span><span><Smartphone size={14} /> Web & supported mobile access</span><span><BellRing size={14} /> School notifications</span></div>
          </div>
        </section>
        <section className="payment-main section-pad" id="pricing">
          <div className="container">
            <div className="payment-section-heading">
              <span className="section-kicker">Compare every rate</span>
              <h2>Choose the plan that <span>fits your school.</span></h2>
            </div>
            <PricingCalculator />

            <div className="payment-support-notes">
              <div className="trial-payment-note"><Clock3 size={17} /><div><b>Try the full platform free for 7 days</b><span>Web and supported mobile app access, including all Pro features. After the trial, users can still sign in, but paid access is required to view school data and use features. Trial activation is arranged by the Rafsplaza team.</span><a href="/contact?purpose=trial">Request a free trial <span aria-hidden="true">→</span></a></div></div>
              <div className="payment-security-note"><LockKeyhole size={15} /> No online payment is collected on this site. Our team will contact you about invoicing and payment arrangements.</div>
            </div>

            <section className="pro-access-section">
              <div className="pro-access-heading">
                <span className="pro-access-icon"><ShieldCheck size={20} /></span>
                <div><span className="section-kicker">EVERY PAID PLAN INCLUDES</span><h2>Your complete school management toolkit.</h2><p>All modules below are included across billing options; actual availability depends on school setup and relevant integrations.</p></div>
              </div>
              <div className="pro-feature-groups">
                {paidAccess.map((group) => (
                  <article className="pro-feature-group" key={group.title}>
                    <h3><Check size={15} />{group.title}</h3>
                    {group.modules.map((module) => <div className="pro-feature-row" key={module}><Check size={13} />{module}</div>)}
                  </article>
                ))}
              </div>
              <div className="notification-inclusions">
                <span className="notification-icon"><BellRing size={18} /></span>
                <div><b>Notifications that help everyone stay in the loop</b><p>School notices, attendance updates, homework and academic updates, fee reminders, and relevant parent/teacher communications—based on enabled modules, user permissions, and school configuration.</p></div>
              </div>
            </section>

          </div>
        </section>
      </main>
      <BlogFooter />
    </div>
  )
}

export default PricingPage
