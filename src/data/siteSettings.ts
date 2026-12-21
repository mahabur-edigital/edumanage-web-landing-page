export interface PublicSiteSettings {
  businessName: string
  supportEmail: string
  supportPhone: string
  whatsappNumber: string
  whatsappMessage: string
  businessAddress: string
}

export const defaultPublicSiteSettings: PublicSiteSettings = {
  businessName: 'IEMS – Indian Education Management System',
  supportEmail: 'sales@rafsedigital.com',
  supportPhone: '+91 8001312220',
  whatsappNumber: '+91 96798 68503',
  whatsappMessage: 'Hi, I need help with School Management Software. Please share details about student management, fees, attendance, and other School ERP features.',
  businessAddress: 'RAFS eDigital Technologies Pvt. Ltd., Magnet Chamber, 2nd Floor, Room No 202, 57D, Chittaranjan Avenue, Beside Central Metro - Gate No 2, Kolkata, West Bengal 700012',
}

export const getWhatsAppUrl = () => {
  const number = defaultPublicSiteSettings.whatsappNumber.replace(/\D/g, '')
  const message = encodeURIComponent(defaultPublicSiteSettings.whatsappMessage)
  return `https://wa.me/${number}?text=${message}`
}

// The IEMS API: contact form enquiries (Super Admin → Landing page → Leads) and
// the blog's articles (Super Admin → Landing page → Blog). The API must list this
// site's address in PUBLIC_FORM_ORIGINS. Change this one line when the live API is ready.
export const apiOrigin = 'https://dev-api.iems.app'

export const leadApiUrl = `${apiOrigin}/api/v1/public/leads`
