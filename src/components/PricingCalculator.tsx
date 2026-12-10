import { useState } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  BadgePercent,
  CalendarDays,
  Crown,
  Gift,
  Headset,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react'
import {
  calculatePrice,
  formatPricePaise,
  GST_RATE_PERCENT,
  MAX_USER_COUNT,
  pricingTerms,
  primePlan,
} from '../data/pricing'

const defaultTerm = pricingTerms.find(({ id }) => id === 'year-1') ?? pricingTerms[0]
const trustBenefits = [
  { title: 'Genuine Service', description: 'Talk with our school ERP team', href: '/contact', Icon: ShieldCheck },
  { title: 'Instant Activation', description: 'Request a guided start', href: '/contact?purpose=trial', Icon: Zap },
  { title: 'Dedicated Support', description: 'Get help from our team', href: '/contact', Icon: Headset },
  { title: 'Best Price Guarantee', description: 'Compare all available plans', href: '/pricing', Icon: BadgeCheck },
]

function PricingCalculator() {
  const [selectedPlanId, setSelectedPlanId] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const requestedPlanId = params.get('planId') ?? params.get('plan')
    return pricingTerms.some(({ id }) => id === requestedPlanId) || requestedPlanId === primePlan.id
      ? requestedPlanId ?? defaultTerm.id
      : defaultTerm.id
  })
  const [userCount, setUserCount] = useState('1')
  const isPrimePlan = selectedPlanId === primePlan.id
  const selectedTerm = pricingTerms.find(({ id }) => id === selectedPlanId) ?? defaultTerm
  const parsedUserCount = Number(userCount)
  const hasValidUserCount = Number.isSafeInteger(parsedUserCount)
    && parsedUserCount > 0
    && parsedUserCount <= MAX_USER_COUNT
  const quantity = hasValidUserCount ? parsedUserCount : 0
  const unitPrice = isPrimePlan ? primePlan.offerPrice : selectedTerm.offerPerUser
  const estimate = calculatePrice(unitPrice, isPrimePlan ? 1 : quantity)
  const selectedPlanName = isPrimePlan ? primePlan.name : `${selectedTerm.period} plan`
  const primeEstimate = calculatePrice(primePlan.offerPrice, 1)
  const requestParams = new URLSearchParams({
    purpose: 'plan',
    planId: selectedPlanId,
  })
  if (!isPrimePlan && hasValidUserCount) requestParams.set('users', String(quantity))
  const requestHref = `/contact?${requestParams.toString()}`

  return (
    <section className="pricing-calculator" aria-label="Choose a pricing plan">
      <div className="pricing-plan-grid" role="group" aria-label="Available per-user plans">
        {pricingTerms.map((term) => {
          const perUserPrice = calculatePrice(term.offerPerUser, 1)
          return (
            <button
              className={`pricing-plan-card${selectedPlanId === term.id ? ' selected' : ''}${term.id === 'year-1' ? ' popular' : ''}`}
              type="button"
              aria-pressed={selectedPlanId === term.id}
              onClick={() => setSelectedPlanId(term.id)}
              key={term.id}
            >
              <span className="pricing-plan-card-heading">
                <span className="pricing-plan-name"><CalendarDays size={16} aria-hidden="true" /><b>{term.period} / User</b></span>
                {term.id === 'year-1' && <small>MOST POPULAR</small>}
              </span>
              <span className="pricing-plan-offer-label"><BadgePercent size={14} aria-hidden="true" /> OFFER PRICE</span>
              <span className="pricing-plan-offer">{formatPricePaise(Math.round(term.offerPerUser * 100))}</span>
              <span className="pricing-plan-unit">per user · {term.period.toLowerCase()}</span>
              <span className="pricing-plan-card-details">
                <span><span>MRP / user</span><s>{formatPricePaise(Math.round(term.mrpPerUser * 100))}</s></span>
                <span><span>GST ({GST_RATE_PERCENT}%)</span><b>{formatPricePaise(perUserPrice.gstPaise)}</b></span>
                <span className="pricing-plan-card-total"><span>Total / user</span><b>{formatPricePaise(perUserPrice.totalPaise)}</b></span>
                <span><span><Users size={13} aria-hidden="true" /> Extra user credits</span><b>{term.extraUserLimit === null ? 'NA' : term.extraUserLimit}</b></span>
                <span><span><Gift size={13} aria-hidden="true" /> Free months</span><b>{term.freeMonths ?? '—'}</b></span>
              </span>
              <span className="pricing-plan-select">{selectedPlanId === term.id ? 'Plan Selected' : 'Choose This Plan'} <ArrowRight size={14} /></span>
            </button>
          )
        })}
      </div>

      <section className={`pricing-prime-banner${isPrimePlan ? ' selected' : ''}`} aria-labelledby="prime-plan-heading">
        <span className="pricing-prime-icon"><Crown size={24} aria-hidden="true" /></span>
        <div className="pricing-prime-copy">
          <span className="pricing-prime-kicker">LIMITED-TIME SCHOOL OFFER</span>
          <h3 id="prime-plan-heading">5 Years Prime Plan</h3>
          <p>Unlimited users · one simple five-year plan</p>
        </div>
        <div className="pricing-prime-price-box">
          <span>PRIME OFFER</span>
          <b>₹{primePlan.offerPrice.toLocaleString('en-IN')} <small>+ GST</small></b>
          <s>MRP ₹{primePlan.mrp.toLocaleString('en-IN')} + GST</s>
          <em>Total with GST: {formatPricePaise(primeEstimate.totalPaise)}</em>
        </div>
        <button className="pricing-prime-select" type="button" aria-pressed={isPrimePlan} onClick={() => setSelectedPlanId(primePlan.id)}>
          {isPrimePlan ? 'Plan Selected' : 'Choose This Plan'} <ArrowRight size={15} />
        </button>
      </section>

      <ul className="pricing-trust-benefits" aria-label="Customer benefits">
        {trustBenefits.map(({ title, description, href, Icon }) => (
          <li key={title}>
            <a className="pricing-trust-link" href={href}>
              <span className="pricing-trust-icon"><Icon size={18} aria-hidden="true" /></span>
              <span className="pricing-trust-copy"><b>{title}</b><small>{description}</small></span>
              <ArrowRight className="pricing-trust-arrow" size={15} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>

      <div className="pricing-estimate-card" aria-live="polite">
        <div className="pricing-estimate-details">
          <span className="pricing-estimate-kicker">YOUR ESTIMATE</span>
          <h4>{selectedPlanName}</h4>
          {!isPrimePlan && (
            <label className="pricing-user-count">
              Number of users
              <input
                type="number"
                min="1"
                max={MAX_USER_COUNT}
                step="1"
                value={userCount}
                onChange={(event) => setUserCount(event.target.value)}
                aria-describedby={!hasValidUserCount ? 'pricing-user-count-error' : undefined}
                aria-invalid={!hasValidUserCount}
              />
            </label>
          )}
          {isPrimePlan ? (
            <p className="pricing-estimate-note">Unlimited users · 5-year access</p>
          ) : (
            <p className="pricing-estimate-note">
              {selectedTerm.extraUserLimit === null ? 'No extra user credit included' : `${selectedTerm.extraUserLimit} extra user credits`}
              {selectedTerm.freeMonths === null ? '' : ` · ${selectedTerm.freeMonths} free ${selectedTerm.freeMonths === 1 ? 'month' : 'months'}`}
            </p>
          )}
        </div>
        <div className="pricing-estimate-breakdown">
          {(isPrimePlan || hasValidUserCount) && (
            <>
              <div><span>{isPrimePlan ? 'Prime Plan price' : `Offer price × ${quantity} ${quantity === 1 ? 'user' : 'users'}`}</span><b>{formatPricePaise(estimate.subtotalPaise)}</b></div>
              <div><span>GST ({GST_RATE_PERCENT}%)</span><b>{formatPricePaise(estimate.gstPaise)}</b></div>
              <div className="pricing-estimate-total"><span>Total amount</span><b>{formatPricePaise(estimate.totalPaise)}</b></div>
            </>
          )}
          {!hasValidUserCount && !isPrimePlan && <small className="pricing-input-error" id="pricing-user-count-error">Enter a whole number of users between 1 and {MAX_USER_COUNT.toLocaleString('en-IN')}.</small>}
          {hasValidUserCount || isPrimePlan ? (
            <a className="button button-primary button-full" href={requestHref}>
              Enquire about this plan <ArrowRight size={15} />
            </a>
          ) : (
            <button className="button button-primary button-full" type="button" disabled>
              Enter a valid user count <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>
      <p className="pricing-calculator-disclaimer">No online payment is collected here. Final eligibility and invoice are confirmed by the Rafsplaza team.</p>
    </section>
  )
}

export default PricingCalculator
