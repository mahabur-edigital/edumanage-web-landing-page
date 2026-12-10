import { useState, type ReactNode } from 'react'
import {
  ArrowDownToLine, ArrowLeft, ArrowRight, Bell, BookOpen, CalendarDays,
  Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleHelp,
  ClipboardList, CreditCard, Ellipsis, GraduationCap, LayoutDashboard, LockKeyhole,
  MoreHorizontal, Pencil, Search, Settings, ShieldCheck, SlidersHorizontal,
  Sparkles, UserRound, UsersRound, Wallet,
} from 'lucide-react'

type ProductView = 'dashboard' | 'students' | 'profile' | 'payroll' | 'academics' | 'login'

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

  return (
    <section className="showcase-section section-pad" id="product">
      <div className="container product-tour">
        <div className="product-tour-heading">
          <span className="section-kicker">A look inside Rafsplaza</span>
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
        <div className="product-browser">
          <div className="browser-chrome" aria-hidden="true">
            <span className="browser-dot" /><span className="browser-dot" /><span className="browser-dot" />
            <span className="browser-address">school.rafsplaza.com / {activeView === 'login' ? 'login' : activeView}</span>
            <span className="browser-lock"><LockKeyhole size={11} /> Secure workspace</span>
          </div>
          {activeView === 'login' ? <LoginMock /> : (
            <div className="erp-screen">
              <ProductSidebar activeView={activeView} onNavigate={setActiveView} />
              <div className="erp-main">
                <ProductTopbar />
                <div className="erp-page-content">
                  {activeView === 'dashboard' && <DashboardMock />}
                  {activeView === 'students' && <StudentDirectoryMock onSelect={() => setActiveView('profile')} />}
                  {activeView === 'profile' && <StudentProfileMock />}
                  {activeView === 'payroll' && <PayrollMock />}
                  {activeView === 'academics' && <AcademicsMock />}
                </div>
              </div>
            </div>
          )}
          <div className="product-sample-label"><span><Sparkles size={11} /></span> Product preview · Illustrative interface and sample data</div>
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
      <div className="erp-sidebar-logo"><span className="erp-logo-glyph"><GraduationCap size={15} /></span><span>rafs</span></div>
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

function DashboardMock() {
  return (
    <>
      <PageTitle title="School Overview Dashboard" description="Real-time enrollment, academic staff metrics, and fee collection overview." action={<span className="erp-period-chip"><CalendarDays size={11} /> Academic Year 2026–27 <ChevronDown size={10} /></span>} />
      <div className="erp-metric-grid">
        <MetricCard label="Total Students" value="1,420" icon={<UsersRound />} tone="metric-blue" />
        <MetricCard label="Total Staff Members" value="86" icon={<UserRound />} tone="metric-orange" />
        <MetricCard label="Fees Collected" value="1,280 students" icon={<Wallet />} tone="metric-green" />
        <MetricCard label="Fees Pending" value="140 students" icon={<CreditCard />} tone="metric-yellow" />
      </div>
      <div className="erp-dashboard-grid">
        <section className="erp-panel erp-cashflow">
          <PanelHeading title="Financial Cashflow (Income & Expense)" subtitle="Monthly revenue vs institutional disbursements" />
          <div className="erp-chart-legend"><span><i className="legend-blue" /> Income</span><span><i className="legend-orange" /> Expense</span></div>
          <div className="erp-demo-chart" aria-label="Illustrative income and expense chart">{[65, 82, 74, 92, 88, 100].map((height, index) => <div className="erp-demo-chart-column" key={index}><span className="erp-demo-bars"><i style={{ height: `${height}%` }} /><i style={{ height: `${height * .59}%` }} /></span><small>{['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'][index]}</small></div>)}</div>
          <div className="erp-cashflow-summary"><span>Monthly inflow<b>₹1,42,500</b></span><span>Monthly outflow<b>₹84,200</b></span><span>Net balance<b>+₹58,300</b></span></div>
        </section>
        <section className="erp-panel erp-years-panel">
          <PanelHeading title="Yearly Student Count" subtitle="Enrollment by academic year" />
          <div className="erp-year-bars">{['2021', '2022', '2023', '2024', '2025', '2026'].map((year, index) => <div className="erp-year-bar" key={year}><span>{year}</span><i style={{ width: `${42 + index * 10}%` }} /><b>{[580, 1120, 1240, 1310, 1385, 1420][index]} students</b></div>)}</div>
        </section>
        <section className="erp-panel erp-pending-panel">
          <PanelHeading title="Pending Student Fees" subtitle="Recent outstanding invoices requiring attention" badge="140 pending" />
          <div className="erp-mini-table">
            <div className="erp-mini-table-head"><span>STUDENT NAME</span><span>CLASS</span><span>AMOUNT</span><span>DUE DATE</span></div>
            {['Aarav Patel', 'Sneha Mukherjee', 'Kabir Sengupta'].map((name, index) => <div className="erp-mini-table-row" key={name}><span><i className="tiny-avatar">{name[0]}</i>{name}</span><span>Class {['X-A', 'VIII-B', 'XI-Sc'][index]}</span><b>₹{['450', '380', '620'][index]}</b><span className={`due-tag${index === 1 ? ' due-soon' : ''}`}>{['Overdue', 'Due soon', 'Overdue'][index]}</span></div>)}
          </div>
        </section>
        <section className="erp-panel erp-notes-panel">
          <PanelHeading title="Quick Notes" subtitle="Reminders & institutional memos" />
          {['Parent-Teacher Council', 'Science Fair Registrations', 'Quarterly Fee Audit'].map((note) => <div className="erp-note-row" key={note}><span>✦</span><b>{note}<small>School office · Reminder for this week</small></b><Ellipsis size={13} /></div>)}
        </section>
      </div>
    </>
  )
}

function MetricCard({ label, value, icon, tone }: { label: string; value: string; icon: ReactNode; tone: string }) {
  return <article className={`erp-metric-card ${tone}`}><div><span>{label}</span><b>{value}</b></div><span className="erp-metric-icon">{icon}</span></article>
}

function PanelHeading({ title, subtitle, badge }: { title: string; subtitle: string; badge?: string }) {
  return <div className="erp-panel-heading"><div><h4>{title}</h4><p>{subtitle}</p></div>{badge && <span className="erp-panel-badge">{badge}</span>}</div>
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

function AcademicsMock() {
  return (
    <>
      <PageTitle eyebrow="✦ ACADEMIC STRUCTURE" title="Academic Sessions" description="Manage your school's academic sessions, classes, sections, and subjects." />
      <div className="erp-info-banner"><CircleHelp size={13} /> Academic setup APIs can connect your school's structure and records.</div>
      <div className="erp-academic-steps"><b>1 · Academic Sessions</b><span>2 · Classes</span><span>3 · Sections</span><span>4 · Subjects</span></div>
      <div className="erp-academic-grid">{['Academic Sessions', 'Classes', 'Sections', 'Subjects'].map((title, index) => <article className={`erp-academic-card${index ? ' locked' : ''}`} key={title}><div><span className="erp-academic-icon"><BookOpen size={14} /></span><h4>{title}<small>{index ? 'Select the previous level first' : 'Manage school year structure'}</small></h4><button type="button" aria-label={`Add ${title}`} disabled={index > 0}>+</button></div><span className="erp-academic-empty">{index ? <LockKeyhole size={17} /> : <CalendarDays size={17} />}</span><b>{index ? `Select ${['', 'an academic year', 'a class', 'a section'][index]} first` : 'No academic sessions yet'}</b><small>{index ? 'Choose the previous level to continue.' : 'Create an academic session to begin building your school structure.'}</small></article>)}</div>
    </>
  )
}

function LoginMock() {
  return (
    <div className="erp-login-screen">
      <div className="erp-login-brand"><span className="erp-logo-glyph"><GraduationCap size={16} /></span> rafs <span>Verified Campus ERP</span></div>
      <div className="erp-login-card">
        <span className="erp-login-kicker">◉ PORTAL ACCESS</span>
        <span className="erp-login-year">Academic 2026–27</span>
        <h3>Institute Sign In</h3>
        <p>Enter your authorized credentials to access administrative tools.</p>
        <label>Email or mobile number<input readOnly value="name@organization.com" aria-label="Sample email address" /></label>
        <label>Password<input readOnly value="••••••••••" aria-label="Sample password" /></label>
        <div className="erp-login-options"><span>□ Remember credentials</span><span>Forgot password?</span></div>
        <button type="button">Sign in to dashboard <ArrowRight size={13} /></button>
        <small>This is an illustrative sign-in screen. It does not authenticate users.</small>
      </div>
      <div className="erp-login-caption"><b>Unified Campus Intelligence Platform</b><span>Academic records, staff workflows, and school administration in one place.</span></div>
    </div>
  )
}

export default ProductShowcase
