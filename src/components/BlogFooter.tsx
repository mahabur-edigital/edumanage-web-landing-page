import { defaultPublicSiteSettings, getWhatsAppUrl } from '../data/siteSettings'

function BlogFooter() {
  return (
    <footer className="blog-footer">
      <div className="container blog-footer-inner">
        <a href="/" className="blog-footer-brand">Rafsplaza <span>School ERP</span></a>
        <span className="inner-footer-copy">© {new Date().getFullYear()} Rafsplaza · School management for education teams.</span>
        <nav className="inner-footer-links" aria-label="Legal and support links">
          <a href="/pricing">Pricing</a>
          <a href="/privacy-policy">Privacy policy</a>
          <a href="/terms-and-conditions">Terms & conditions</a>
          <a href="/contact">Contact</a>
        </nav>
        <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer">WhatsApp</a>
        <a href={`mailto:${defaultPublicSiteSettings.supportEmail}`}>{defaultPublicSiteSettings.supportEmail}</a>
      </div>
    </footer>
  )
}

export default BlogFooter
