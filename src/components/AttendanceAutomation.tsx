import {
  ArrowRight, BadgeCheck, Check, ChevronRight, CreditCard, Fingerprint,
  Radio, ShieldCheck, Smartphone, Wifi,
} from 'lucide-react'

const recentEntries = [
  { name: 'Aarav Sharma', className: 'Class X · Section A', time: '08:04 AM', method: 'Biometric', initials: 'AS', tone: 'entry-blue' },
  { name: 'Kavya Iyer', className: 'Class VIII · Section A', time: '08:06 AM', method: 'ID card', initials: 'KI', tone: 'entry-orange' },
  { name: 'Devendra Patel', className: 'Class XII · Science', time: '08:09 AM', method: 'Biometric', initials: 'DP', tone: 'entry-lilac' },
]

function AttendanceAutomation() {
  return (
    <section className="attendance-section section-pad" id="attendance">
      <div className="container attendance-layout">
        <div className="attendance-copy">
          <span className="section-kicker">Attendance that keeps up</span>
          <h2>From a quick scan to a clear school record. <span>Automatically.</span></h2>
          <p>Students can check in using a biometric device or their school ID card. Attendance entries flow into the school’s attendance view—without a teacher needing to mark every check-in manually.</p>
          <div className="attendance-methods">
            <article><span className="method-icon method-fingerprint"><Fingerprint size={19} /></span><div><b>Biometric check-in</b><small>Identify a registered student at the attendance device.</small></div><BadgeCheck size={16} /></article>
            <article><span className="method-icon method-card"><CreditCard size={19} /></span><div><b>School ID card tap</b><small>Record a check-in when a student taps their assigned card.</small></div><BadgeCheck size={16} /></article>
          </div>
          <div className="attendance-reassurance"><ShieldCheck size={15} /> Attendance records appear in the student and school views.</div>
          <a className="text-link" href="#demo">Ask us about attendance devices <span aria-hidden="true">→</span></a>
        </div>
        <div className="attendance-visual">
          <div className="attendance-glow" />
          <div className="attendance-device">
            <div className="device-top"><span className="device-brand"><span /> SCHOOL ACCESS</span><Wifi size={14} /></div>
            <div className="device-display">
              <span className="device-live"><i /> READY TO SCAN</span>
              <div className="device-sensor"><Fingerprint size={48} strokeWidth={1.35} /></div>
              <b>Biometric or ID card</b>
              <span>Tap or scan to mark attendance</span>
            </div>
            <div className="device-card-reader"><span className="reader-wave"><Radio size={19} /></span><div><b>Card reader</b><small>Contactless ID enabled</small></div><CreditCard size={18} /></div>
            <div className="device-foot"><span><i /> Device connected</span><span>Campus entrance</span></div>
          </div>
          <div className="attendance-flow-arrow"><ArrowRight size={19} /></div>
          <div className="attendance-feed">
            <div className="feed-heading"><div><b>Attendance feed</b><small>Today · October 21</small></div><span className="feed-live"><i /> LIVE</span></div>
            {recentEntries.map((entry) => <div className="feed-entry" key={entry.name}><span className={`entry-avatar ${entry.tone}`}>{entry.initials}</span><span className="entry-person"><b>{entry.name}</b><small>{entry.className}</small></span><span className="entry-check"><Check size={11} /></span><span className="entry-meta"><b>{entry.time}</b><small>{entry.method}</small></span></div>)}
            <div className="feed-record-link"><span><Smartphone size={13} /> Student record updated</span><ChevronRight size={14} /></div>
          </div>
          <div className="attendance-sample-caption">Illustrative device and sample attendance entries</div>
        </div>
      </div>
    </section>
  )
}

export default AttendanceAutomation
