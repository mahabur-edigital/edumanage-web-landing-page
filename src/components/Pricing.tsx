import { ArrowRight, BadgePercent, CalendarDays, Clock3, Crown, LockKeyhole, Smartphone, Users } from 'lucide-react'
import { calculatePrice, formatPricePaise, pricingTerms, primePlan } from '../data/pricing'

function Pricing() {
  const primePrice = calculatePrice(primePlan.offerPrice, 1)

  return (
    <section className="pricing-section section-pad" id="pricing">
      <div className="container pricing-container">
        <div className="pricing-heading">
          <span className="section-kicker">Simple options, clear billing</span>
          <h2>Find the right plan for <span>your school.</span></h2>
          <p>See every per-user rate, GST-inclusive total, included user credit, and free month on our dedicated pricing page.</p>
        </div>
        <div className="pricing-preview-grid" aria-label="Starting prices">
          {pricingTerms.slice(0, 3).map((term) => {
            const price = calculatePrice(term.offerPerUser, 1)
            return (
              <a className={`pricing-preview-card${term.id === 'year-1' ? ' featured' : ''}`} href={`/pricing?planId=${term.id}`} key={term.id}>
                <span className="pricing-preview-card-heading">
                  <span className="pricing-preview-term"><CalendarDays size={15} aria-hidden="true" />{term.period} / User</span>
                  {term.id === 'year-1' && <small className="pricing-preview-badge">MOST POPULAR</small>}
                </span>
                <span className="pricing-preview-offer-label"><BadgePercent size={14} aria-hidden="true" /> OFFER PRICE</span>
                <b>{formatPricePaise(Math.round(term.offerPerUser * 100))}</b>
                <span className="pricing-preview-unit">per user · {term.period.toLowerCase()}</span>
                <span className="pricing-preview-mrp">MRP <s>{formatPricePaise(Math.round(term.mrpPerUser * 100))} / user</s></span>
                <span className="pricing-preview-total"><span>Total / user with GST</span><strong>{formatPricePaise(price.totalPaise)}</strong></span>
                <span className="pricing-preview-card-action">View plan <ArrowRight size={13} aria-hidden="true" /></span>
              </a>
            )
          })}
          <a className="pricing-preview-card pricing-preview-prime" href={`/pricing?planId=${primePlan.id}`}>
            <span className="pricing-preview-card-heading">
              <span className="pricing-preview-term"><Crown size={15} aria-hidden="true" />5 Years Prime</span>
            </span>
            <span className="pricing-preview-offer-label"><BadgePercent size={14} aria-hidden="true" /> PRIME OFFER</span>
            <b>₹1,00,000</b>
            <span className="pricing-preview-unit"><Users size={13} aria-hidden="true" /> Unlimited users · 5-year access</span>
            <span className="pricing-preview-mrp">MRP <s>₹2,25,000 + GST</s></span>
            <span className="pricing-preview-total"><span>Total with GST</span><strong>{formatPricePaise(primePrice.totalPaise)}</strong></span>
            <span className="pricing-preview-card-action">View plan <ArrowRight size={13} aria-hidden="true" /></span>
          </a>
        </div>
        <div className="pricing-page-actions">
          <div>
            <strong>Need more pricing options?</strong>
            <span>Compare all seven terms, GST totals, and plan benefits.</span>
          </div>
          <a className="pricing-view-all-button" href="/pricing">View all prices <ArrowRight size={17} /></a>
        </div>
        <div className="trial-banner">
          <div className="trial-banner-icon"><Clock3 size={20} /></div>
          <div className="trial-banner-copy">
            <span>7-DAY FULL-ACCESS TRIAL</span>
            <h3>Try every Pro feature, free for one week.</h3>
            <p>Available to schools, colleges, universities, and institutes. Explore the web platform and mobile app with all features during your 7-day trial.</p>
            <small>After the trial, a paid plan is needed to access school data and features. Users can still sign in. Trial activation and expiry require account setup by the Rafsplaza team.</small>
          </div>
          <a className="button button-primary trial-button" href="/contact?purpose=trial">Request your free trial <ArrowRight size={15} /></a>
          <span className="trial-phone-icon"><Smartphone size={21} /></span>
        </div>
        <div className="pricing-assurance"><LockKeyhole size={15} /> <span>No online payment is taken here. Visit the pricing page to compare plans and send an enquiry.</span></div>
      </div>
    </section>
  )
}

export default Pricing
