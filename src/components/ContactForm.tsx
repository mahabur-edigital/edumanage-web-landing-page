import { useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import contactEmailIcon from '../assets/contact-3d-email.png'
import contactLocationIcon from '../assets/contact-3d-location.png'
import contactPhoneIcon from '../assets/contact-3d-phone.png'
import contactIllustration from '../assets/contact-3d-school.png'
import { defaultPublicSiteSettings } from '../data/siteSettings'
import { calculatePrice, formatPricePaise, GST_RATE_PERCENT, MAX_USER_COUNT, pricingTerms, primePlan } from '../data/pricing'
import iemsLogo from '../assets/iems-logo.png'
import { sendLead } from '../lib/sendLead'

type FormField = 'institutionType' | 'name' | 'school' | 'email' | 'phone' | 'studentCount' | 'message'

function ContactForm() {
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [submissionMessage, setSubmissionMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FormField, string>>>({})
  const [attemptedSubmit, setAttemptedSubmit] = useState(false)
  const params = new URLSearchParams(window.location.search)
  const requestedPlanId = params.get('planId')
  const validRequestedPlanId = pricingTerms.some((term) => term.id === requestedPlanId) || requestedPlanId === primePlan.id
  const requestedTerm = pricingTerms.find((term) => term.id === requestedPlanId)
  const isPrimePlan = requestedPlanId === primePlan.id
  const requestedPlan = requestedTerm || isPrimePlan ? requestedTerm ?? primePlan : undefined
  const userCountQuery = Number(params.get('users'))
  const hasValidUserCount = !params.has('users')
    || (Number.isSafeInteger(userCountQuery) && userCountQuery > 0 && userCountQuery <= MAX_USER_COUNT)
  const requestedUserCount = params.has('users') ? hasValidUserCount ? userCountQuery : 0 : 1
  const studentCountQuery = Number(params.get('students'))
  const requestedStudentCount = Number.isSafeInteger(studentCountQuery) && studentCountQuery > 0 ? String(studentCountQuery) : ''
  const studentCountBand = (() => {
    const count = Number(requestedStudentCount)
    if (!count) return ''
    if (count < 500) return 'under-500'
    if (count <= 1500) return '500-1500'
    if (count <= 3000) return '1500-3000'
    return 'over-3000'
  })()
  const initialRequestType = params.get('purpose') === 'trial' || params.get('request') === 'trial'
    ? 'trial'
    : requestedPlan
      ? 'plan'
      : 'demo'
  const [requestSelection, setRequestSelection] = useState(initialRequestType)
  const [selectedPlanId, setSelectedPlanId] = useState(validRequestedPlanId ? requestedPlanId : '')
  const selectedTerm = pricingTerms.find((term) => term.id === selectedPlanId)
  const isSelectedPrimePlan = selectedPlanId === primePlan.id
  const selectedPlan = selectedTerm || isSelectedPrimePlan ? selectedTerm ?? primePlan : undefined
  const selectedUserCount = params.has('users') && selectedPlanId === requestedPlanId
    ? hasValidUserCount ? requestedUserCount : 1
    : 1
  const selectedPlanEstimate = selectedPlan && (isSelectedPrimePlan || selectedUserCount)
    ? calculatePrice(isSelectedPrimePlan ? primePlan.offerPrice : selectedTerm?.offerPerUser ?? 0, isSelectedPrimePlan ? 1 : selectedUserCount)
    : null
  const selectedPlanName = isSelectedPrimePlan
    ? primePlan.name
    : selectedTerm
      ? `${selectedTerm.period} plan`
      : ''
  const selectedPlanRateDescription = selectedPlan
    ? isSelectedPrimePlan
      ? '₹1,00,000 + GST · unlimited users'
      : `${formatPricePaise(Math.round((selectedTerm?.offerPerUser ?? 0) * 100))} / user / ${selectedTerm?.period ?? ''}`
    : ''
  const selectedPlanTotalDescription = selectedPlanEstimate
    ? `${formatPricePaise(selectedPlanEstimate.totalPaise)}${isSelectedPrimePlan ? ' for unlimited users' : ` for ${selectedUserCount} ${selectedUserCount === 1 ? 'user' : 'users'}`}`
    : ''
  const requestType = requestSelection === 'plan' ? 'plan' : requestSelection

  const validateField = (field: FormField, value: string) => {
    const trimmedValue = value.trim()
    if (!trimmedValue) return 'This field is required.'
    if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) return 'Enter a valid email address.'
    if (field === 'phone') {
      const digits = trimmedValue.replace(/\D/g, '')
      if (!/^\+?[0-9()\s.-]+$/.test(trimmedValue) || digits.length < 7 || digits.length > 15) {
        return 'Enter a valid phone number with 7–15 digits.'
      }
    }
    if (field === 'message' && trimmedValue.length < 10) return 'Please add at least 10 characters so we understand your request.'
    return ''
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const phone = String(data.get('phone') ?? '').trim()
    const fields: FormField[] = ['institutionType', 'name', 'school', 'email', 'phone', 'studentCount', 'message']
    const errors = Object.fromEntries(fields.map((field) => [field, validateField(field, String(data.get(field) ?? ''))])) as Partial<Record<FormField, string>>
    setAttemptedSubmit(true)
    setFieldErrors(errors)
    if (fields.some((field) => errors[field])) {
      const firstInvalidField = fields.find((field) => errors[field])
      const invalidElement = firstInvalidField ? form.elements.namedItem(firstInvalidField) : null
      if (invalidElement instanceof HTMLElement) invalidElement.focus()
      return
    }

    setSubmissionStatus('sending')
    setSubmissionMessage('')
    const result = await sendLead({
      requestType,
      institutionType: String(data.get('institutionType') ?? ''),
      name: String(data.get('name') ?? ''),
      school: String(data.get('school') ?? ''),
      email: String(data.get('email') ?? ''),
      phone,
      studentCount: String(data.get('studentCount') ?? ''),
      message: String(data.get('message') ?? ''),
      requestedStudents: requestedStudentCount,
      planId: selectedPlan?.id ?? '',
      planName: selectedPlanName,
      planUsers: selectedPlan && !isSelectedPrimePlan ? String(selectedUserCount) : '',
      website: String(data.get('website') ?? ''),
    })
    if (result.ok) {
      setSubmissionStatus('success')
      setSubmissionMessage(result.message)
      setAttemptedSubmit(false)
      form.reset()
      return
    }
    const shownErrors = fields.filter((field) => result.fieldErrors[field])
    const hiddenError = Object.keys(result.fieldErrors).some((field) => !(fields as readonly string[]).includes(field))
    setFieldErrors(Object.fromEntries(shownErrors.map((field) => [field, result.fieldErrors[field]])))
    setSubmissionStatus('error')
    // An error only on a field the visitor cannot see (plan details from the page link) has nothing to highlight.
    setSubmissionMessage(shownErrors.length === 0 && hiddenError
      ? 'Some plan details from this page’s link were not accepted. Please open the contact form from the menu and send again.'
      : result.message)
  }

  return (
    <section className="contact-section section-pad" id="demo">
      <div className="container contact-layout">
        <div className="contact-copy">
          <span className="section-kicker">Let’s start a conversation</span>
          <h2>Tell us what your institution <span>needs.</span></h2>
          <p>Whether you’re exploring a demo, a 7-day trial, or a school-wide rollout, share a few details and our team can follow up.</p>
          <div className="contact-details">
            <div><span><img src={contactEmailIcon} alt="" /></span><div><small>Email</small><b><a href={`mailto:${defaultPublicSiteSettings.supportEmail}`}>{defaultPublicSiteSettings.supportEmail}</a></b></div></div>
            <div><span><img src={contactPhoneIcon} alt="" /></span><div><small>Phone</small><b><a href={`tel:${defaultPublicSiteSettings.supportPhone.replace(/\s/g, '')}`}>{defaultPublicSiteSettings.supportPhone}</a></b></div></div>
            <div><span><img src={contactLocationIcon} alt="" /></span><div><small>Office address</small><b>{defaultPublicSiteSettings.businessAddress}</b></div></div>
          </div>
          <div className="contact-note"><img src={iemsLogo} alt="IEMS" /><span>Indian Education Management System for schools, colleges, universities, and institutes.</span></div>
          <img
            className="contact-illustration"
            src={contactIllustration}
            alt="3D illustration of a school, support team, and checklist"
          />
        </div>
        <div className="contact-card">
          <div className="contact-card-heading"><div><span className="section-kicker">CONTACT IEMS</span><h3>How can we help?</h3></div><span className="form-mark"><ArrowRight size={19} /></span></div>
          {submissionStatus !== 'idle' && <div className={`form-feedback form-feedback-${submissionStatus}`} role={submissionStatus === 'sending' ? 'status' : submissionStatus === 'error' ? 'alert' : 'status'}>{submissionStatus === 'success' && <CheckCircle2 size={18} />}<span>{submissionStatus === 'sending' ? 'Sending your message…' : submissionMessage}</span></div>}
          {selectedPlan && (
            <div className="selected-plan-summary" aria-label="Selected plan">
              <span className="selected-plan-check"><CheckCircle2 size={16} /></span>
              <div><small>PLAN YOU SELECTED</small><b>{selectedPlanName} · {selectedPlanRateDescription}</b><span>{selectedPlanEstimate ? `${GST_RATE_PERCENT}% GST · ${formatPricePaise(selectedPlanEstimate.gstPaise)} GST · Estimated total ${selectedPlanTotalDescription}` : selectedPlanTotalDescription}</span><em>Full Pro access included</em></div>
            </div>
          )}
          <form noValidate onSubmit={handleSubmit} onChange={(event) => {
            if (submissionStatus === 'error' || submissionStatus === 'success') { setSubmissionStatus('idle'); setSubmissionMessage('') }
            if (attemptedSubmit) {
              const target = event.nativeEvent.target
              if (target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement) {
                const field = (['institutionType', 'name', 'school', 'email', 'phone', 'studentCount', 'message'] as const).find((name) => name === target.name)
                if (field) setFieldErrors((current) => ({ ...current, [field]: validateField(field, target.value) }))
              }
            }
          }}>
            <label><span className="contact-label-text">What are you looking for? <b>*</b></span>
              <select
                name="requestType"
                value={requestSelection === 'plan' ? `plan:${selectedPlanId}` : requestSelection}
                onChange={(event) => {
                  const value = event.target.value
                  if (value.startsWith('plan:')) {
                    setSelectedPlanId(value.slice('plan:'.length))
                    setRequestSelection('plan')
                  } else {
                    setRequestSelection(value)
                    setSelectedPlanId('')
                  }
                }}
              >
                <option value="trial">7-day full-access free trial</option>
                <option value="demo">Product demo</option>
                <option value="pricing">Pricing conversation</option>
                {pricingTerms.map((term) => (
                  <option key={term.id} value={`plan:${term.id}`}>{term.period} plan</option>
                ))}
                <option value={`plan:${primePlan.id}`}>{primePlan.name}</option>
              </select>
            </label>
            <label><span className="contact-label-text">Institution type <b>*</b></span>
              <select name="institutionType" defaultValue="" aria-required="true" aria-invalid={Boolean(fieldErrors.institutionType)} aria-describedby={fieldErrors.institutionType ? 'institutionType-error' : undefined}>
                <option value="" disabled>Select your institution type</option>
                <option value="school">School</option>
                <option value="college">College</option>
                <option value="university">University</option>
                <option value="institute">Other institute</option>
              </select>
              {fieldErrors.institutionType && <small className="field-error" id="institutionType-error">{fieldErrors.institutionType}</small>}
            </label>
            <div className="form-row">
              <label><span className="contact-label-text">Full name <b>*</b></span><input autoComplete="name" name="name" maxLength={200} placeholder="Your name" aria-required="true" aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? 'name-error' : undefined} />{fieldErrors.name && <small className="field-error" id="name-error">{fieldErrors.name}</small>}</label>
              <label><span className="contact-label-text">School name <b>*</b></span><input autoComplete="organization" name="school" maxLength={200} placeholder="Your school" aria-required="true" aria-invalid={Boolean(fieldErrors.school)} aria-describedby={fieldErrors.school ? 'school-error' : undefined} />{fieldErrors.school && <small className="field-error" id="school-error">{fieldErrors.school}</small>}</label>
            </div>
            <div className="form-row">
              <label><span className="contact-label-text">Work email <b>*</b></span><input autoComplete="email" name="email" type="email" maxLength={200} placeholder="you@school.edu" aria-required="true" aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'email-error' : undefined} />{fieldErrors.email && <small className="field-error" id="email-error">{fieldErrors.email}</small>}</label>
              <label><span className="contact-label-text">Phone number <b>*</b></span><input autoComplete="tel" name="phone" type="tel" maxLength={20} inputMode="tel" placeholder="+91 98765 43210" aria-required="true" aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? 'phone-error' : undefined} title="Use 7–15 digits, with an optional country code." />{fieldErrors.phone && <small className="field-error" id="phone-error">{fieldErrors.phone}</small>}</label>
            </div>
            <label><span className="contact-label-text">Approximate student count <b>*</b></span>
              <select name="studentCount" defaultValue={studentCountBand} aria-required="true" aria-invalid={Boolean(fieldErrors.studentCount)} aria-describedby={fieldErrors.studentCount ? 'studentCount-error' : undefined}>
                <option value="" disabled>Select your school size</option>
                <option value="under-500">Under 500 students</option>
                <option value="500-1500">500–1,500 students</option>
                <option value="1500-3000">1,500–3,000 students</option>
                <option value="over-3000">Over 3,000 students</option>
                <option value="multiple">Multiple campuses</option>
              </select>
              {fieldErrors.studentCount && <small className="field-error" id="studentCount-error">{fieldErrors.studentCount}</small>}
            </label>
            {requestedStudentCount && <input type="hidden" name="requestedStudents" value={requestedStudentCount} />}
            <label><span className="contact-label-text">Tell us what you need <b>*</b></span><textarea name="message" rows={4} maxLength={2000} placeholder="Tell us about your goals, the features you need, or your preferred way to get started." aria-required="true" aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? 'message-error' : undefined} />{fieldErrors.message && <small className="field-error" id="message-error">{fieldErrors.message}</small>}</label>
            {/* Left empty by people; bots fill it in and the API drops their request. */}
            <div hidden><input type="text" name="website" tabIndex={-1} autoComplete="off" /></div>
            <button type="submit" className="button button-primary button-full" disabled={submissionStatus === 'sending'}>{submissionStatus === 'sending' ? 'Sending…' : 'Send your enquiry'} <ArrowRight size={17} /></button>
            <p className="form-privacy">Your enquiry goes directly to the IEMS team.</p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
