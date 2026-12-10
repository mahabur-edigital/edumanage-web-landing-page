import { MessageCircle, PhoneCall } from 'lucide-react'
import { getWhatsAppUrl } from '../data/siteSettings'

function WhatsAppContact() {
  return (
    <a
      className="whatsapp-float"
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Message Rafsplaza on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <span className="whatsapp-contact-icon"><MessageCircle size={25} strokeWidth={2.1} aria-hidden="true" /><PhoneCall size={11} strokeWidth={2.6} aria-hidden="true" /></span>
    </a>
  )
}

export default WhatsAppContact
