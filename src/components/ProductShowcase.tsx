import { useState, type ReactNode } from 'react'
import iemsLogo from '../assets/iems-logo.png'
import academicsScreenshot from '../assets/iems-academics-management-overview.png'
import dashboardScreenshot from '../assets/modern-school-management-dashboard.png'
import loginScreenshot from '../assets/iems-login-page-reference.png'
import studentDirectoryScreenshot from '../assets/iems-student-directory.png'
import studentProfileAttendanceCalendar from '../assets/student-profile-attendance-calendar.png'
import studentProfileAttendanceSummary from '../assets/student-profile-attendance-summary.png'
import {
  Activity, ArrowDownToLine, ArrowLeft, ArrowRight, Bell, BookOpen, BriefcaseBusiness,
  Building2, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, ClipboardList, CloudUpload, Code2, Ellipsis,
  EyeOff, Fingerprint, GraduationCap, KeyRound, Lightbulb,
  LayoutDashboard, LockKeyhole, Mail, MoreHorizontal, Pencil, Search, Settings,
  MessageCircleMore, ShieldCheck, SlidersHorizontal, Sparkles, UserRound, UsersRound,
  Wallet,
} from 'lucide-react'

type ProductView = 'dashboard' | 'students' | 'profile' | 'payroll' | 'academics' | 'login'
type StudentProfileDesign = 'calendar' | 'summary'

const productViews: { id: ProductView; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'students', label: 'Student list' },
  { id: 'profile', label: 'Student profile' },
  { id: 'payroll', label: 'Create payroll' },
  { id: 'academics', label: 'Academics' },
  { id: 'login', label: 'Sign in' },
]

const studentRows = [
  { initials: 'A', name: 'Aarav Sharma', id: '1', roll: '#1001', className: 'Class X - A', phone: '+91 98765 43210', tone: 'student-blue' },
  { initials: 'D', name: 'Devendra Patel', id: '5', roll: '#1203', className: 'Class XII - Sci', phone: '+91 98765 43214', tone: 'student-lilac' },
  { initials: 'K', name: 'Kavya Iyer', id: '4', roll: '#8012', className: 'Class VIII - A', phone: '+91 98765 43213', tone: 'student-orange' },
  { initials: 'M', name: 'Meera Nair', id: '6', roll: '#7008', className: 'Class VII - C', phone: '+91 98765 43215', tone: 'student-pink' },
  { initials: 'P', name: 'Pooja Verma', id: '2', roll: '#1002', className: 'Class X - A', phone: '+91 98765 43211', tone: 'student-green' },
  { initials: 'R', name: 'Rohan Sengupta', id: '3', roll: '#9005', className: 'Class IX - B', phone: '+91 98765 43212', tone: 'student-blue' },
]

const payrollRows = [
  { name: 'Dr. Vikram Adhikari', role: 'Headmaster & Senior Physicist', salary: '₹92,000' },
  { name: 'Sharmila Sen', role: 'Mathematics Department Head', salary: '₹68,000' },
  { name: "David D'Souza", role: 'Senior English Lecturer', salary: '₹61,000' },
  { name: 'Priyanka Bose', role: 'Chemistry & Lab Supervisor', salary: '₹52,000' },
]

function ProductShowcase() {
  const [activeView, setActiveView] = useState<ProductView>('dashboard')
  const [studentProfileDesign, setStudentProfileDesign] = useState<StudentProfileDesign>('calendar')
  const showcaseScreenshot = activeView === 'dashboard'
    ? dashboardScreenshot
    : activeView === 'academics'
      ? academicsScreenshot
      : activeView === 'students'
        ? studentDirectoryScreenshot
        : activeView === 'profile'
          ? studentProfileDesign === 'calendar'
            ? studentProfileAttendanceCalendar
            : studentProfileAttendanceSummary
          : activeView === 'login'
            ? loginScreenshot
            : null
  const showcaseScreenshotAlt = activeView === 'academics'
    ? 'IEMS academics management overview showing setup progress for school year, boards, classes and sections, subject catalogue, session summary and the academic workflow'
    : activeView === 'profile'
      ? studentProfileDesign === 'calendar'
        ? 'Student profile for Priya Patel showing student details and the attendance calendar'
        : 'Student profile for Priya Patel showing attendance and performance summary with a calendar tracker'
      : activeView === 'login'
        ? 'IEMS Institute Sign In page with the credential form and school management illustration'
        : activeView === 'students'
          ? 'IEMS student directory showing student names, admission and roll numbers, class and section, contacts, guardian details, status and consent'
          : 'IEMS school management dashboard with matching sidebar, student and staff totals, fee summaries, income charts and school activity'
  const screenshotClass = activeView === 'login'
    ? ' product-login-image'
    : activeView === 'profile' && studentProfileDesign === 'calendar'
      ? ' product-profile-chrome-image'
      : ''

  return (
    <section className="showcase-section section-pad" id="product">
      <div className="container product-tour">
        <div className="product-tour-heading">
          <span className="section-kicker">A look inside IEMS</span>
          <h2>Real school workflows.<br /><span>One familiar workspace.</span></h2>
          <p>Explore sample screens inspired by the day-to-day tools school teams use—from student records to payroll and academics.</p>
        </div>
        <div className="product-tour-controls" aria-label="Choose a sample product screen">
          {productViews.map((view) => (
            <button
              className={`product-tour-tab${activeView === view.id ? ' is-active' : ''}`}
              type="button"
              key={view.id}
              aria-pressed={activeView === view.id}
              onClick={() => setActiveView(view.id)}
            >
              {view.label}
            </button>
          ))}
        </div>
        {activeView === 'profile' && (
          <div className="product-tour-controls student-profile-controls" aria-label="Choose a student profile preview">
            <button
              className={`product-tour-tab${studentProfileDesign === 'calendar' ? ' is-active' : ''}`}
              type="button"
              aria-pressed={studentProfileDesign === 'calendar'}
              onClick={() => setStudentProfileDesign('calendar')}
            >
              Attendance calendar
            </button>
            <button
              className={`product-tour-tab${studentProfileDesign === 'summary' ? ' is-active' : ''}`}
              type="button"
              aria-pressed={studentProfileDesign === 'summary'}
              onClick={() => setStudentProfileDesign('summary')}
            >
              Attendance summary
            </button>
          </div>
        )}
        <div className={`product-browser${activeView === 'login' ? ' product-browser-fit' : ''}`}>
          <div className="browser-chrome" aria-hidden="true">
            <span className="browser-dot" /><span className="browser-dot" /><span className="browser-dot" />
            <span className="browser-address">school.iems.app / {activeView === 'login' ? 'login' : activeView}</span>
            <span className="browser-lock"><LockKeyhole size={11} /> Secure workspace</span>
          </div>
          {showcaseScreenshot ? (
            <div className={`product-dashboard-image${screenshotClass}`}>
              <img src={showcaseScreenshot} alt={showcaseScreenshotAlt} />
            </div>
          ) : (
            <>
              {activeView === 'login' ? <LoginMock /> : (
                <div className="erp-screen">
                  <ProductSidebar activeView={activeView} onNavigate={setActiveView} />
                  <div className="erp-main">
                    <ProductTopbar />
                    <div className="erp-page-content">
                      {activeView === 'students' && <StudentDirectoryMock onSelect={() => setActiveView('profile')} />}
                      {activeView === 'profile' && <StudentProfileMock />}
                      {activeView === 'payroll' && <PayrollMock />}
                    </div>
                  </div>
                </div>
              )}
              <div className="product-sample-label"><span><Sparkles size={11} /></span> Product preview · Illustrative interface and sample data</div>
            </>
          )}
        </div>
        <div className="tour-bottom-note">
          <span><ShieldCheck size={17} /> Purpose-built for the everyday work of schools</span>
          <a href="#demo">See the platform for your school <ArrowRight size={15} /></a>
        </div>
      </div>
    </section>
  )
}

function ProductSidebar({ activeView, onNavigate }: { activeView: ProductView; onNavigate: (view: ProductView) => void }) {
  return (
    <aside className="erp-sidebar">
      <div className="erp-sidebar-logo"><img src={iemsLogo} alt="IEMS" /></div>
      <span className="erp-sidebar-caption">MAIN MENU</span>
      <button type="button" className={`erp-sidebar-link${activeView === 'dashboard' ? ' selected' : ''}`} onClick={() => onNavigate('dashboard')}><LayoutDashboard />Dashboard</button>
      <button type="button" className={`erp-sidebar-link${activeView === 'students' || activeView === 'profile' ? ' selected' : ''}`} onClick={() => onNavigate('students')}><UsersRound />Students<ChevronDown className="erp-link-chevron" /></button>
      <button type="button" className="erp-sidebar-link"><UserRound />Teachers / Staff<ChevronDown className="erp-link-chevron" /></button>
      <button type="button" className={`erp-sidebar-link${activeView === 'academics' ? ' selected' : ''}`} onClick={() => onNavigate('academics')}><BookOpen />Academics<ChevronDown className="erp-link-chevron" /></button>
      <button type="button" className="erp-sidebar-link"><CalendarDays />Timetable<ChevronDown className="erp-link-chevron" /></button>
      <button type="button" className="erp-sidebar-link"><CheckCircle2 />Attendance<ChevronDown className="erp-link-chevron" /></button>
      <button type="button" className="erp-sidebar-link"><ClipboardList />Examination<ChevronDown className="erp-link-chevron" /></button>
      <button type="button" className={`erp-sidebar-link${activeView === 'payroll' ? ' selected' : ''}`} onClick={() => onNavigate('payroll')}><Wallet />Fees / Finance<ChevronDown className="erp-link-chevron" /></button>
      <button type="button" className="erp-sidebar-link"><Settings />Settings<ChevronDown className="erp-link-chevron" /></button>
      <div className="erp-support"><CircleHelp size={13} /><span>Contact Support<small>We're here to help</small></span></div>
    </aside>
  )
}

function ProductTopbar() {
  return (
    <div className="erp-topbar">
      <div className="erp-school-picker"><GraduationCap size={13} /><span>Oxford Model School</span><ChevronDown size={12} /></div>
      <div className="erp-global-search"><Search size={12} /><span>Search students, staff, roll no, fees...</span></div>
      <div className="erp-top-actions"><span className="erp-notification"><Bell size={14} /><i /></span><span className="erp-user-avatar">DA</span><span className="erp-user-name">Demo Admin<small>Administrator</small></span><ChevronDown size={11} /></div>
    </div>
  )
}

function PageTitle({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="erp-page-title">
      <div>{eyebrow && <span className="erp-page-eyebrow">{eyebrow}</span>}<h3>{title}</h3>{description && <p>{description}</p>}</div>
      {action && <div className="erp-page-action">{action}</div>}
    </div>
  )
}

function StudentDirectoryMock({ onSelect }: { onSelect: () => void }) {
  return (
    <>
      <PageTitle title="Student Directory" description="Manage student records, enrollment, and school contacts." action={<button type="button" className="erp-action-button"><UsersRound size={12} /> Enroll Student</button>} />
      <div className="erp-table-toolbar"><span><Search size={12} /> Search student name, ID, roll number, or phone</span><button type="button"><SlidersHorizontal size={12} /> Filters</button><button type="button"><Ellipsis size={13} /> Columns</button></div>
      <div className="erp-data-table">
        <div className="erp-data-head"><span>Student name ↕</span><span>Student ID ↕</span><span>Class roll no. ↕</span><span>Class & section ↕</span><span>Contact</span><span>Status</span><span /></div>
        {studentRows.map((student) => <button type="button" className="erp-student-row" onClick={onSelect} key={student.name}>
          <span className="erp-student-name"><i className={`erp-student-avatar ${student.tone}`}>{student.initials}</i><b>{student.name}</b></span>
          <span><i className="erp-id-pill">{student.id}</i></span>
          <span><i className="erp-id-pill">{student.roll}</i></span>
          <span>{student.className}<small>No branch · School</small></span>
          <span>{student.phone}</span>
          <span><i className="erp-status-active"><Check size={9} /> Active</i></span>
          <span className="erp-row-more"><MoreHorizontal size={14} /></span>
        </button>)}
        <div className="erp-table-footer"><span>Showing 1–6 of 1,420 students</span><span className="erp-pagination"><button type="button"><ChevronLeft size={12} /></button><b>1</b><button type="button"><ChevronRight size={12} /></button></span></div>
      </div>
    </>
  )
}

function StudentProfileMock() {
  return (
    <>
      <div className="erp-profile-back"><ArrowLeft size={12} /> Student Directory</div>
      <section className="erp-profile-header">
        <div className="erp-profile-main"><i className="erp-profile-avatar">A</i><div><span className="erp-page-eyebrow">STUDENT PROFILE</span><h3>Aarav Sharma</h3><span className="erp-status-active"><Check size={9} /> Active</span><span className="erp-profile-meta"> · Male · Emergency contact</span></div></div>
        <div className="erp-profile-actions"><button type="button"><ArrowDownToLine size={11} /> Download form</button><button type="button"><Pencil size={11} /> Edit student</button></div>
        <div className="erp-profile-facts"><span>Class name<b>Class X</b></span><span>Section<b>A</b></span><span>Class roll number<b>1001</b></span><span>Admin session<b>2025–26</b></span><span>Admission date<b>12 Apr 2024</b></span><span>Contact number<b>9876543210</b></span></div>
      </section>
      <div className="erp-profile-tabs"><span>Details</span><span>Fees</span><b>Attendance</b><span>Mark Sheets</span><span>School Routing</span><span>Documents</span></div>
      <section className="erp-attendance-preview">
        <div className="erp-attendance-heading"><div><h4>Student Attendance</h4><p>Monthly attendance from linked student records</p></div><span>October 2026</span></div>
        <div className="erp-attendance-stats"><span>Present days<b>15</b></span><span>Absent days<b>2</b></span><span>Open days with attendance<b>16</b></span><span>Official school days<b>21</b></span></div>
        <div className="erp-calendar-title"><ChevronLeft size={14} /><b>October 2026</b><ChevronRight size={14} /></div>
        <div className="erp-calendar-week">{['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => <span key={day}>{day}</span>)}</div>
        <div className="erp-calendar-grid">{Array.from({ length: 35 }, (_, index) => {
          const day = index - 3
          const status = day < 1 || day > 31 ? 'empty' : [2, 4, 7, 11, 15, 18, 19, 25].includes(day) ? 'absent' : [17].includes(day) ? 'event' : day > 21 ? 'no-record' : 'present'
          return <div className={`erp-calendar-day calendar-${status}`} key={index}>{day > 0 && day < 32 && <><b>{day}</b><small>{status === 'present' ? 'Present' : status === 'absent' ? 'School closed' : status === 'event' ? 'School event' : 'No record'}</small></>}</div>
        })}</div>
      </section>
    </>
  )
}

function PayrollMock() {
  return (
    <>
      <PageTitle title="Create payroll" description="Review staff attendance and prepare the monthly salary run." action={<button type="button" className="erp-plain-action"><ArrowLeft size={11} /> Back to payroll</button>} />
      <section className="erp-payroll-panel">
        <div className="erp-payroll-month"><label>Payroll month <b>*</b><select defaultValue="September 2026" aria-label="Payroll month"><option>September 2026</option><option>October 2026</option></select></label><span><i /> Active staff only. Attendance defaults to school calendar days.</span></div>
        <div className="erp-payroll-table">
          <div className="erp-payroll-head"><span>STAFF MEMBER</span><span>MONTHLY SALARY</span><span>TOTAL DAYS</span><span>PRESENT</span><span>EARNED SALARY</span><span>BONUS</span><span>NET SALARY</span></div>
          {payrollRows.map((row) => <div className="erp-payroll-row" key={row.name}><span><b>{row.name}</b><small>{row.role}</small></span><span>{row.salary}</span><span>30</span><span><input aria-label={`Present days for ${row.name}`} defaultValue="30" /></span><span>{row.salary}</span><span><input aria-label={`Bonus for ${row.name}`} defaultValue="₹ 0" /></span><strong>{row.salary}</strong></div>)}
        </div>
        <div className="erp-payroll-footer"><span>Total payable <b>₹3,93,000</b></span><button type="button" className="erp-action-button"><Check size={12} /> Create payroll</button></div>
      </section>
    </>
  )
}

function LoginMock() {
  return (
    <div className="erp-login-screen">
      <header className="erp-login-header">
        <img src={iemsLogo} alt="IEMS – Indian Education Management System" />
        <span className="erp-login-verified"><ShieldCheck size={12} /> Verified Campus ERP</span>
        <a href="/contact"><CircleHelp size={12} /> Need Help?</a>
      </header>
      <div className="erp-login-body">
        <section className="erp-login-card">
          <div className="erp-login-card-heading">
            <span className="erp-login-kicker"><Building2 size={11} /> PORTAL ACCESS</span>
            <span className="erp-login-year">Academic 2026-27</span>
          </div>
          <h3>Institute Sign In</h3>
          <p>Enter your authorized credentials to access administrative tools.</p>
          <label htmlFor="preview-login-email"><Mail size={12} /> Email or mobile number <span>*</span></label>
          <div className="erp-login-input"><UserRound size={13} /><input id="preview-login-email" readOnly placeholder="name@organization.com or mobile number" aria-label="Email or mobile number" /></div>
          <label htmlFor="preview-login-password"><LockKeyhole size={12} /> Password <span>*</span></label>
          <div className="erp-login-input is-focused"><KeyRound size={13} /><input id="preview-login-password" readOnly type="password" placeholder="Enter your security password" aria-label="Password" /><EyeOff size={13} className="erp-login-eye" /></div>
          <div className="erp-login-options"><a href="/contact">Forgot password?</a></div>
          <button type="button">Sign In to Dashboard <ArrowRight size={13} /></button>
        </section>
        <section className="erp-login-visual" aria-label="Illustration of the IEMS school management platform">
          <div className="erp-login-orbit-ring" />
          <div className="erp-login-accent-icon erp-accent-book"><BookOpen size={22} /></div>
          <div className="erp-login-accent-icon erp-accent-bulb"><Lightbulb size={22} /></div>
          <div className="erp-login-accent-icon erp-accent-cap"><GraduationCap size={24} /></div>
          <div className="erp-login-accent-icon erp-accent-code"><Code2 size={22} /></div>
          <div className="erp-login-cloud"><CloudUpload size={27} /></div>
          <div className="erp-login-module erp-module-admissions"><UsersRound size={15} /><span>Admissions</span></div>
          <div className="erp-login-module erp-module-attendance"><Fingerprint size={15} /><span>Attendance</span></div>
          <div className="erp-login-module erp-module-exams"><ClipboardList size={15} /><span>Exams &amp; Results</span></div>
          <div className="erp-login-module erp-module-timetable"><CalendarDays size={15} /><span>Timetable</span></div>
          <div className="erp-login-module erp-module-fees"><Wallet size={15} /><span>Fees &amp; Accounts</span></div>
          <div className="erp-login-module erp-module-students"><UsersRound size={15} /><span>Student Management</span></div>
          <div className="erp-login-module erp-module-staff"><BriefcaseBusiness size={15} /><span>Staff Management</span></div>
          <div className="erp-login-module erp-module-communication"><MessageCircleMore size={15} /><span>Communication</span></div>
          <div className="erp-login-module erp-module-reports"><Activity size={15} /><span>Reports &amp; Analytics</span></div>
          <div className="erp-login-dashboard-card">
            <div className="erp-login-dash-top"><span><GraduationCap size={12} /> Education Management System</span><i /><i /><i /></div>
            <div className="erp-login-dash-metrics"><i /><i /><i /><i /></div>
            <div className="erp-login-dash-content"><div className="erp-login-dash-chart"><i /><i /><i /><i /><i /><i /></div><div className="erp-login-dash-donut" /></div>
          </div>
          <div className="erp-login-book-stack"><i /><i /><GraduationCap size={28} /></div>
          <div className="erp-login-floating-note"><span><Wallet size={12} /></span><div><b>Instant Fee Collection</b><small>Automated Invoicing &amp; SMS</small></div></div>
          <div className="erp-login-caption"><b>Unified Campus Intelligence Platform</b><span>Seamless academic records, staff payroll, transportation routes, and fee accounting.</span></div>
        </section>
      </div>
      <footer className="erp-login-footer"><span><LockKeyhole size={9} /> 256-bit SSL encrypted</span><i /> School Management ERP © 2026 <i /> All rights reserved</footer>
    </div>
  )
}

export default ProductShowcase
