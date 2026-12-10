export const GST_RATE_PERCENT = 18

export interface PricingTerm {
  id: string
  period: string
  heading: string
  mrpPerUser: number
  offerPerUser: number
  extraUserLimit: number | null
  freeMonths: number | null
}

export const pricingTerms: PricingTerm[] = [
  { id: 'day', period: '1 Day', heading: 'DAY / USER', mrpPerUser: 1, offerPerUser: 0.3, extraUserLimit: null, freeMonths: null },
  { id: 'month', period: '1 Month', heading: 'MONTH / USER', mrpPerUser: 30, offerPerUser: 9, extraUserLimit: null, freeMonths: null },
  { id: 'year-1', period: '1 Year', heading: '1 YEAR / USER', mrpPerUser: 360, offerPerUser: 99, extraUserLimit: 10, freeMonths: 1 },
  { id: 'year-2', period: '2 Years', heading: '2 YEAR / USER', mrpPerUser: 720, offerPerUser: 189, extraUserLimit: 30, freeMonths: 3 },
  { id: 'year-3', period: '3 Years', heading: '3 YEAR / USER', mrpPerUser: 1080, offerPerUser: 270, extraUserLimit: 50, freeMonths: 6 },
  { id: 'year-4', period: '4 Years', heading: '4 YEAR / USER', mrpPerUser: 1440, offerPerUser: 342, extraUserLimit: 70, freeMonths: 10 },
  { id: 'year-5', period: '5 Years', heading: '5 YEAR / USER', mrpPerUser: 1800, offerPerUser: 405, extraUserLimit: 80, freeMonths: 15 },
]

export const primePlan = {
  id: 'prime-five-year',
  name: '5 Years Prime Plan',
  mrp: 225000,
  offerPrice: 100000,
}

export const MAX_USER_COUNT = Math.floor(
  Number.MAX_SAFE_INTEGER / (Math.round(primePlan.offerPrice * 100) * (1 + GST_RATE_PERCENT / 100)),
)

export const calculatePrice = (unitPrice: number, quantity: number) => {
  const unitPricePaise = Math.round(unitPrice * 100)
  const subtotalPaise = unitPricePaise * quantity
  const gstPaise = Math.round(subtotalPaise * GST_RATE_PERCENT / 100)

  return {
    unitPricePaise,
    subtotalPaise,
    gstPaise,
    totalPaise: subtotalPaise + gstPaise,
  }
}

export const formatPricePaise = (amountPaise: number) => `₹${(amountPaise / 100).toLocaleString('en-IN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})}`

export const paidAccess = [
  { title: 'Students & admissions', modules: ['Complete student profiles, guardian contacts & records', 'Admissions, transfers, class promotion & enrollment history', 'Student fee details, dues, receipts & payment history', 'Student IDs, certificates, alumni, leave & incident records'] },
  { title: 'Staff & academics', modules: ['Teacher & staff management', 'Staff ID cards, tasks & approvals', 'Payroll & salary workflows', 'Sessions, classes, sections & subjects'] },
  { title: 'Learning & attendance', modules: ['Biometric and ID-card attendance', 'Timetable, class routines & teacher substitution', 'Exams, marksheets, grades & results', 'Homework, student reports & academic progress'] },
  { title: 'Finance & campus', modules: ['Fee schedules, collection & receipts', 'Income, expenses & finance reports', 'Library and book circulation', 'Transport routes, hostel & campus operations'] },
  { title: 'Communication & insights', modules: ['Parent and teacher mobile access', 'Notifications, notices & messaging', 'Events, activities & school calendar', 'Reports, analytics & school settings'] },
]
