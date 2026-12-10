import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import logo from '../assets/iems-logo.png'

const navLinks = [
  { label: 'Platform', href: '#features' },
  { label: 'Attendance', href: '#attendance' },
  { label: 'Mobile app', href: '#mobile-app' },
  { label: 'Solutions', href: '#benefits' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="IEMS home">
          <img src={logo} alt="IEMS — Indian Education Management Solution" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div
          id="primary-navigation"
          className={`nav-content${isOpen ? ' is-open' : ''}`}
        >
          <div className="nav-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
          </div>
          <a className="button button-primary nav-cta" href="#demo" onClick={closeMenu}>
            Book a demo <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
