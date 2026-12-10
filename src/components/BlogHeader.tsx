import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/iems-logo.png'

interface BlogHeaderProps {
  activePage?: 'resources' | 'pricing' | 'contact' | 'legal'
}

function BlogHeader({ activePage = 'resources' }: BlogHeaderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  return (
    <header className="site-header blog-header">
      <nav className="navbar container" aria-label="Blog navigation">
        <a className="brand" href="/" onClick={closeMenu} aria-label="IEMS home"><img src={logo} alt="IEMS — Indian Education Management Solution" /></a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="blog-primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        <div id="blog-primary-navigation" className={`blog-nav-links${isOpen ? ' is-open' : ''}`}>
          <a href="/" onClick={closeMenu}>Platform</a>
          <a href="/pricing" aria-current={activePage === 'pricing' ? 'page' : undefined} onClick={closeMenu}>Pricing</a>
          <a href="/blog" aria-current={activePage === 'resources' ? 'page' : undefined} onClick={closeMenu}>Resources</a>
          <a href="/contact" aria-current={activePage === 'contact' ? 'page' : undefined} onClick={closeMenu}>Contact</a>
          <a className="button button-primary" href="/contact" onClick={closeMenu}>Book a demo <span aria-hidden="true">→</span></a>
        </div>
      </nav>
    </header>
  )
}

export default BlogHeader
