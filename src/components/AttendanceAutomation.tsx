import attendanceVisual from '../assets/attendance-automation-visual.png'
import {
  BadgeCheck, BellRing, ClipboardCheck, CreditCard, Fingerprint, QrCode, ScanFace, ShieldCheck, Wallet,
} from 'lucide-react'

const attendanceMethods = [
  {
    icon: Fingerprint,
    tone: 'method-fingerprint',
    title: 'Fingerprint Attendance',
    description: 'Scan a registered fingerprint for quick, reliable check-in.',
  },
  {
    icon: ScanFace,
    tone: 'method-face',
    title: 'Face Recognition Attendance',
    description: 'Contactless face scan for instant student check-in.',
  },
  {
    icon: CreditCard,
    tone: 'method-card',
    title: 'School ID Card Tap (RFID)',
    description: 'Tap-and-go attendance using contactless smart cards.',
  },
  {
    icon: QrCode,
    tone: 'method-qr',
    title: 'QR Code on Student ID Card',
    description: 'Scan the unique QR code printed on the back of each student card.',
  },
]

const automatedUpdates = [
  {
    icon: BellRing,
    tone: 'update-blue',
    title: 'Entry and exit alerts',
    description: 'Send an automatic mobile notification when a student’s arrival or departure is recorded.',
  },
  {
    icon: ClipboardCheck,
    tone: 'update-orange',
    title: 'Task assignment updates',
    description: 'Notify staff on mobile when a task is assigned to them, so they can follow up promptly.',
  },
  {
    icon: Wallet,
    tone: 'update-green',
    title: 'Fee alerts and UPI payments',
    description: 'Notify families when a fee is generated or payment is received, and collect fees through UPI.',
  },
]

function AttendanceAutomation() {
  return (
    <section className="attendance-section section-pad" id="attendance">
      <div className="container">
        <div className="attendance-layout">
          <div className="attendance-copy">
            <span className="section-kicker">Attendance that keeps up</span>
            <h2>From a quick scan to a clear school record. <span>Automatically.</span></h2>
            <p>Students can check in with fingerprint scanning, face recognition, RFID card taps, or the QR code printed on the back of their student card. Each entry flows directly into the school system, keeping records current without manual data entry.</p>
            <div className="attendance-methods">
              {attendanceMethods.map(({ icon: Icon, tone, title, description }) => (
                <article key={title}>
                  <span className={`method-icon ${tone}`}><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                  <div><b>{title}</b><small>{description}</small></div>
                  <BadgeCheck size={17} aria-hidden="true" />
                </article>
              ))}
            </div>
            <div className="attendance-reassurance"><ShieldCheck size={15} aria-hidden="true" /> Attendance records appear instantly in student and school views.</div>
            <a className="text-link" href="#demo">Ask us about attendance devices <span aria-hidden="true">→</span></a>
          </div>
          <figure className="attendance-visual">
            <img
              src={attendanceVisual}
              alt="Illustration of face recognition, fingerprint, RFID card, and QR code attendance in a live school attendance feed."
            />
          </figure>
        </div>
        <div className="attendance-updates">
          <div className="attendance-updates-heading">
            <span className="section-kicker">More than attendance</span>
            <h3>Important updates, sent straight to mobile.</h3>
          </div>
          <div className="attendance-updates-grid">
            {automatedUpdates.map(({ icon: Icon, tone, title, description }) => (
              <article className="attendance-update-card" key={title}>
                <span className={`attendance-update-icon ${tone}`}><Icon size={19} aria-hidden="true" /></span>
                <div><h4>{title}</h4><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AttendanceAutomation
