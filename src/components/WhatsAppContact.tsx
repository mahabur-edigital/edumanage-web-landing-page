import { FaWhatsapp } from 'react-icons/fa'
import { getWhatsAppUrl } from '../data/siteSettings'

function WhatsAppContact() {
  return (
    <a
      className="whatsapp-float"
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Message IEMS on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <span className="whatsapp-contact-icon"><FaWhatsapp size={26} aria-hidden="true" /></span>
    </a>
  )
}

export default WhatsAppContact
