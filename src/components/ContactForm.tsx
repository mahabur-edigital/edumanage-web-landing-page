import { useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import emailjs from '@emailjs/browser'
import contactEmailIcon from '../assets/contact-3d-email.png'
import contactLocationIcon from '../assets/contact-3d-location.png'
import contactPhoneIcon from '../assets/contact-3d-phone.png'
import contactIllustration from '../assets/contact-3d-school.png'
import { defaultPublicSiteSettings } from '../data/siteSettings'
import { calculatePrice, formatPricePaise, GST_RATE_PERCENT, MAX_USER_COUNT, pricingTerms, primePlan } from '../data/pricing'
import iemsLogo from '../assets/iems-logo.png'

type FormField = 'institutionType' | 'name' | 'school' | 'email' | 'phone' | 'studentCount' | 'message'

function ContactForm() {
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [submissionMessage, setSubmissionMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FormField, string>>>({})
  const [attemptedSubmit, setAttemptedSubmit] = useState(false)
  const params = new URLSearchParams(window.location.search)
  const requestedPlanId = params.get('planId')
  const requestedTerm = pricingTerms.find((term) => term.id === requestedPlanId)
  const isPrimePlan = requestedPlanId === primePlan.id
  const requestedPlan = requestedTerm || isPrimePlan ? requestedTerm ?? primePlan : undefined
  const userCountQuery = Number(params.get('users'))
  const hasValidUserCount = !params.has('users')
    || (Number.isSafeInteger(userCountQuery) && userCountQuery > 0 && userCountQuery <= MAX_USER_COUNT)
  const requestedUserCount = params.has('users') ? hasValidUserCount ? userCountQuery : 0 : 1
  const planEstimate = requestedPlan && (isPrimePlan || hasValidUserCount)
    ? calculatePrice(isPrimePlan ? primePlan.offerPrice : requestedTerm?.offerPerUser ?? 0, isPrimePlan ? 1 : requestedUserCount)
    : null
  const studentCountQuery = Number(params.get('students'))
  const requestedStudentCount = Number.isSafeInteger(studentCountQuery) && studentCountQuery > 0 ? String(studentCountQuery) : ''
  const planName = isPrimePlan ? primePlan.name : requestedTerm ? `${requestedTerm.period} plan` : ''
  const planRateDescription = requestedPlan
    ? isPrimePlan
      ? '₹1,00,000 + GST · unlimited users'
      : `${formatPricePaise(Math.round((requestedTerm?.offerPerUser ?? 0) * 100))} / user / ${requestedTerm?.period ?? ''}`
    : ''
  const planTotalDescription = planEstimate
    ? `${formatPricePaise(planEstimate.totalPaise)}${isPrimePlan ? ' for unlimited users' : ` for ${requestedUserCount} ${requestedUserCount === 1 ? 'user' : 'users'}`}`
    : ''
  const studentCountBand = (() => {
    const count = Number(requestedStudentCount)
    if (!count) return ''
    if (count < 500) return 'under-500'
    if (count <= 1500) return '500-1500'
    if (count <= 3000) return '1500-3000'
    return 'over-3000'
  })()
  const requestType = params.get('purpose') === 'trial' || params.get('request') === 'trial'
    ? 'trial'
    : requestedPlan
      ? 'plan'
      : 'demo'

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

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setSubmissionStatus('error')
      setSubmissionMessage('The contact form is not connected yet. Please contact the IEMS team directly while EmailJS setup is completed.')
      return
    }

    setSubmissionStatus('sending')
    setSubmissionMessage('')
    try {
      await emailjs.send(serviceId, templateId, {
        name: String(data.get('name') ?? ''),
        school_name: String(data.get('school') ?? ''),
        institution_type: String(data.get('institutionType') ?? ''),
        email: String(data.get('email') ?? ''),
        phone,
        student_count: requestedStudentCount || String(data.get('studentCount') ?? ''),
        purpose: requestType,
        plan_id: requestedPlan?.id ?? '',
        plan_name: planName,
        plan_price: planRateDescription,
        plan_unit_price: planRateDescription,
        plan_users: isPrimePlan ? 'Unlimited' : requestedPlan ? String(requestedUserCount) : '',
        plan_subtotal: planEstimate ? formatPricePaise(planEstimate.subtotalPaise) : '',
        requested_students: requestedStudentCount,
        plan_gst: planEstimate ? formatPricePaise(planEstimate.gstPaise) : '',
        plan_total: planTotalDescription,
        message: String(data.get('message') ?? ''),
      }, { publicKey })
      setSubmissionStatus('success')
      setSubmissionMessage('Your message was sent to the IEMS team. We’ll follow up using the contact details you provided.')
      form.reset()
    } catch (error) {
      setSubmissionStatus('error')
      setSubmissionMessage(error instanceof Error ? `We couldn't send your message: ${error.message}` : 'We couldn’t send your message. Please try again or contact the IEMS team directly.')
    }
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
          {requestedPlan && (
            <div className="selected-plan-summary" aria-label="Selected plan">
              <span className="selected-plan-check"><CheckCircle2 size={16} /></span>
              <div><small>PLAN YOU SELECTED</small><b>{planName} · {planRateDescription}</b><span>{planEstimate ? `${GST_RATE_PERCENT}% GST · ${formatPricePaise(planEstimate.gstPaise)} GST · Estimated total ${planTotalDescription}` : planTotalDescription || 'Choose a valid user count to calculate your estimate.'}</span><em>Full Pro access included</em></div>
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
              <select name="requestType" value={requestType} disabled>
                <option value="trial">7-day full-access free trial</option>
                <option value="demo">Product demo</option>
                <option value="pricing">Pricing conversation</option>
                <option value="plan">Selected plan enquiry</option>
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
              <label><span className="contact-label-text">Full name <b>*</b></span><input autoComplete="name" name="name" placeholder="Your name" aria-required="true" aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? 'name-error' : undefined} />{fieldErrors.name && <small className="field-error" id="name-error">{fieldErrors.name}</small>}</label>
              <label><span className="contact-label-text">School name <b>*</b></span><input autoComplete="organization" name="school" placeholder="Your school" aria-required="true" aria-invalid={Boolean(fieldErrors.school)} aria-describedby={fieldErrors.school ? 'school-error' : undefined} />{fieldErrors.school && <small className="field-error" id="school-error">{fieldErrors.school}</small>}</label>
            </div>
            <div className="form-row">
              <label><span className="contact-label-text">Work email <b>*</b></span><input autoComplete="email" name="email" type="email" placeholder="you@school.edu" aria-required="true" aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'email-error' : undefined} />{fieldErrors.email && <small className="field-error" id="email-error">{fieldErrors.email}</small>}</label>
              <label><span className="contact-label-text">Phone number <b>*</b></span><input autoComplete="tel" name="phone" type="tel" inputMode="tel" placeholder="+91 98765 43210" aria-required="true" aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? 'phone-error' : undefined} title="Use 7–15 digits, with an optional country code." />{fieldErrors.phone && <small className="field-error" id="phone-error">{fieldErrors.phone}</small>}</label>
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
            <label><span className="contact-label-text">Tell us what you need <b>*</b></span><textarea name="message" rows={4} placeholder="Tell us about your goals, the features you need, or your preferred way to get started." aria-required="true" aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? 'message-error' : undefined} />{fieldErrors.message && <small className="field-error" id="message-error">{fieldErrors.message}</small>}</label>
            <button type="submit" className="button button-primary button-full" disabled={submissionStatus === 'sending'}>{submissionStatus === 'sending' ? 'Sending…' : 'Send your enquiry'} <ArrowRight size={17} /></button>
            <p className="form-privacy">Your enquiry is sent using EmailJS when service, template, and public-key settings are configured.</p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
