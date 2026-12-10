import { useEffect } from 'react'
import { Clock3, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import BlogFooter from '../components/BlogFooter'
import BlogHeader from '../components/BlogHeader'
import ContactForm from '../components/ContactForm'
import { defaultPublicSiteSettings } from '../data/siteSettings'

function Contact() {
  useEffect(() => {
    document.title = 'Contact Rafsplaza | School ERP Enquiries'
    document.querySelector('meta[name="description"]')?.setAttribute(
      'content',
      'Contact Rafsplaza about a product demo, 7-day trial, School ERP pricing, or implementation for your institution.',
    )
  }, [])

  return (
    <div className="standalone-page contact-page">
      <BlogHeader activePage="contact" />
      <main>
        <section className="inner-page-hero contact-page-hero">
          <div className="container inner-page-hero-copy">
            <span className="section-kicker">CONTACT OUR TEAM</span>
            <h1>Let’s talk about<br /><span>your institution.</span></h1>
            <p>Ask about the platform, request a demo, or start your 7-day full-access trial. Share your needs and the Rafsplaza team can follow up.</p>
            <div className="contact-hero-chips"><span><Clock3 size={14} /> Trial and demo enquiries</span><span><ShieldCheck size={14} /> School-focused support</span></div>
          </div>
        </section>
        <section className="contact-details-section">
          <div className="container">
            <div className="company-details-grid">
              <article><span><Mail size={18} /></span><div><small>EMAIL</small><b><a href={`mailto:${defaultPublicSiteSettings.supportEmail}`}>{defaultPublicSiteSettings.supportEmail}</a></b><p>Send product, pricing, and trial enquiries to our team.</p></div></article>
              <article><span><Phone size={18} /></span><div><small>PHONE & WHATSAPP</small><b><a href={`tel:${defaultPublicSiteSettings.supportPhone.replace(/\s/g, '')}`}>{defaultPublicSiteSettings.supportPhone}</a></b><p><a href={`https://wa.me/${defaultPublicSiteSettings.whatsappNumber.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">Message us on WhatsApp</a></p></div></article>
              <article><span><MapPin size={18} /></span><div><small>OFFICE</small><b>{defaultPublicSiteSettings.businessName}</b><p>{defaultPublicSiteSettings.businessAddress}</p></div></article>
            </div>
          </div>
        </section>
        <ContactForm />
      </main>
      <BlogFooter />
    </div>
  )
}

export default Contact
