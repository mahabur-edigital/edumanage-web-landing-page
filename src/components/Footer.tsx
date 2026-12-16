import { ArrowUpRight } from "lucide-react";
import logo from "../assets/iems-logo.png";
import { defaultPublicSiteSettings } from "../data/siteSettings";

const footerLinks = {
  Platform: [
    { label: "Features", href: "/#features" },
    { label: "Product overview", href: "/#product" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog & resources", href: "/blog" },
    { label: "How it works", href: "/#how-it-works" },
  ],
  Company: [
    { label: "For school leaders", href: "/#benefits" },
    { label: "For teachers & staff", href: "/#benefits" },
    { label: "For families", href: "/#benefits" },
    { label: "FAQs", href: "/#faq" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms & conditions", href: "/terms-and-conditions" },
    {
      label: "Refund & cancellation policy",
      href: "/refund-cancellation-policy",
    },
  ],
};

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="footer-brand" href="/#home" aria-label="IEMS home">
              <img src={logo} alt="IEMS — Indian Education Management System" />
            </a>
            <p>
              A more connected way to manage the everyday life of your school.
            </p>
            <small className="footer-powered-by">
              <span>Powered by</span>
              <strong>RAFS eDigital Technologies Pvt. Ltd.</strong>
            </small>
            <a
              className="footer-email"
              href={`mailto:${defaultPublicSiteSettings.supportEmail}`}
            >
              {defaultPublicSiteSettings.supportEmail}{" "}
              <ArrowUpRight size={14} />
            </a>
          </div>
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div
              className={`footer-link-group${heading === "Company" ? " footer-link-group-company" : ""}`}
              key={heading}
            >
              <h3>{heading}</h3>
              {links.map((link) => (
                <a key={link.href + link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          ))}
          <div className="footer-contact">
            <h3>Let’s talk</h3>
            <p>
              {defaultPublicSiteSettings.supportPhone}
              <br />
              {defaultPublicSiteSettings.businessAddress}
            </p>
            <a href="/contact" className="footer-contact-link">
              Contact our team <span>→</span>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} IEMS. All rights reserved.</span>
          <span className="footer-disclaimer">
            Product interface shown for illustrative purposes.
          </span>
          <a href="/#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
