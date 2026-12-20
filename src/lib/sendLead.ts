import { defaultPublicSiteSettings, leadApiUrl } from '../data/siteSettings'

export interface Lead {
  requestType: string
  institutionType: string
  name: string
  school: string
  email: string
  phone: string
  studentCount: string
  message: string
  requestedStudents: string
  planId: string
  planName: string
  planUsers: string
  website: string
}

export type LeadResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors: Partial<Record<string, string>> }

interface ApiAnswer {
  msg?: string
  errors?: { field: string; message: string }[]
}

const otherWays = `call us on ${defaultPublicSiteSettings.supportPhone} or WhatsApp ${defaultPublicSiteSettings.whatsappNumber}.`

/** Sends an enquiry to the IEMS API. Never throws: a failure comes back as a message to show. */
export async function sendLead(lead: Lead): Promise<LeadResult> {
  const failed = { ok: false as const, message: `We couldn’t send your enquiry. Please try again, or ${otherWays}`, fieldErrors: {} }
  try {
    const response = await fetch(leadApiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(20_000),
    })
    if (response.status === 429) {
      return { ...failed, message: `We’ve received too many enquiries just now. Please try again later, or ${otherWays}` }
    }
    const answer = (await response.json()) as ApiAnswer
    if (response.ok) return { ok: true, message: answer.msg ?? 'Thank you. We will contact you soon.' }
    if (response.status === 400 && answer.errors?.length) {
      return {
        ok: false,
        message: 'Please check the highlighted fields and send again.',
        fieldErrors: Object.fromEntries(answer.errors.map(({ field, message }) => [field, message])),
      }
    }
    return failed
  } catch {
    return failed
  }
}
