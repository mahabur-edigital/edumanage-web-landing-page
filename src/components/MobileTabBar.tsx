import { BookOpenText, Headset, House, WalletCards } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { getWhatsAppUrl } from '../data/siteSettings'

function MobileTabBar() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  return (
    <nav className="mobile-tab-bar" aria-label="Mobile quick navigation">
      <a href="/" aria-label="Home" aria-current={path === '/' ? 'page' : undefined}><House size={20} /><span>Home</span></a>
      <a href="/pricing" aria-label="Pricing" aria-current={path === '/payment' || path === '/pricing' ? 'page' : undefined}><WalletCards size={20} /><span>Pricing</span></a>
      <a className="mobile-tab-whatsapp" href={getWhatsAppUrl()} target="_blank" rel="noreferrer" aria-label="Get School ERP help on WhatsApp">
        <span><FaWhatsapp size={24} aria-hidden="true" /></span><small>WhatsApp</small>
      </a>
      <a href="/blog" aria-label="Blog" aria-current={path.startsWith('/blog') ? 'page' : undefined}><BookOpenText size={20} /><span>Blog</span></a>
      <a href="/contact" aria-label="Contact" aria-current={path === '/contact' ? 'page' : undefined}><Headset size={20} /><span>Contact</span></a>
    </nav>
  )
}

export default MobileTabBar
