import { useState, type ReactNode } from 'react'
import {
  ArrowRight, Bell, BookOpenCheck, CalendarCheck2, CheckCircle2, ChevronRight,
  GraduationCap, House, Menu, NotebookPen, UsersRound, WalletCards,
  type LucideIcon,
} from 'lucide-react'
import appLogo from '../assets/iems-logo.png'

type AppRole = 'student' | 'teacher'
type AppTab = 'home' | 'fees' | 'attendance' | 'homework' | 'classes'

type TabConfig = {
  id: AppTab
  label: string
  icon: LucideIcon
}

type QuickTool = {
  title: string
  detail: string
  icon: LucideIcon
  tone: string
}

const appTabs: Record<AppRole, TabConfig[]> = {
  student: [
    { id: 'home', label: 'Home', icon: House },
    { id: 'fees', label: 'Fees', icon: WalletCards },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck2 },
    { id: 'homework', label: 'Homework', icon: BookOpenCheck },
  ],
  teacher: [
    { id: 'home', label: 'Home', icon: House },
    { id: 'classes', label: 'Classes', icon: UsersRound },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck2 },
    { id: 'homework', label: 'Homework', icon: NotebookPen },
  ],
}

const quickTools: Record<AppRole, QuickTool[]> = {
  student: [
    { title: 'Attendance', detail: 'View records', icon: CalendarCheck2, tone: 'orange' },
    { title: 'Homework', detail: 'Check assignments', icon: BookOpenCheck, tone: 'purple' },
    { title: 'Fee details', detail: 'See fee status', icon: WalletCards, tone: 'blue' },
    { title: 'School notices', detail: 'Latest updates', icon: Bell, tone: 'green' },
  ],
  teacher: [
    { title: 'My classes', detail: 'Open class list', icon: UsersRound, tone: 'blue' },
    { title: 'Attendance', detail: 'Mark students', icon: CalendarCheck2, tone: 'orange' },
    { title: 'Homework', detail: 'Assign and review', icon: NotebookPen, tone: 'purple' },
    { title: 'Class updates', detail: 'Share a notice', icon: Bell, tone: 'green' },
  ],
}

function MobileAppPreview() {
  const [role, setRole] = useState<AppRole>('student')
  const [activeTab, setActiveTab] = useState<AppTab>('home')
  const tabs = appTabs[role]

  const selectRole = (nextRole: AppRole) => {
    setRole(nextRole)
    setActiveTab('home')
  }

  return (
    <section className="mobile-app-section section-pad" id="mobile-app">
      <div className="container mobile-app-layout">
        <div className="mobile-app-copy">
          <span className="section-kicker">The school app, made for everyone</span>
          <h2>One school app. <span>The right view for every role.</span></h2>
          <p>Students can check attendance, homework, fees, and school updates. Teachers can manage classes, mark attendance, and share learning updates—all from a phone.</p>
          <div className="mobile-role-details">
            <div>
              <span className="mobile-role-icon student-role-icon"><GraduationCap size={18} /></span>
              <span><b>For students</b><small>School-day essentials, all in one place.</small></span>
              <CheckCircle2 size={16} />
            </div>
            <div>
              <span className="mobile-role-icon teacher-role-icon"><UsersRound size={17} /></span>
              <span><b>For teachers</b><small>Class tools and updates on the go.</small></span>
              <CheckCircle2 size={16} />
            </div>
          </div>
          <p className="mobile-app-access-note">Each role sees the tools enabled for their account. The preview uses sample data.</p>
          <a href="#demo" className="text-link">Explore the IEMS experience <ArrowRight size={15} /></a>
        </div>

        <div className="mobile-app-visual">
          <div className="mobile-app-orbit" />
          <div className="mobile-app-role-switch" role="group" aria-label="Choose a mobile app preview">
            <button type="button" className={role === 'student' ? 'active' : ''} aria-pressed={role === 'student'} onClick={() => selectRole('student')}>Student</button>
            <button type="button" className={role === 'teacher' ? 'active' : ''} aria-pressed={role === 'teacher'} onClick={() => selectRole('teacher')}>Teacher</button>
          </div>
          <div className="parent-phone">
            <div className="phone-frame">
              <div className="phone-camera" />
              <div className="phone-status"><span>9:41</span><span>●●● ◒</span></div>
              <div className="phone-app-top">
                <button className="phone-menu-button" type="button" aria-label="Open menu"><Menu size={17} /></button>
                <img src={appLogo} alt="IEMS" />
                <span className={`phone-role-badge ${role}`}>{role}</span>
                <button className="phone-notification-button" type="button" aria-label="Notifications"><Bell size={16} /><i /></button>
                <span className="phone-user">{role === 'student' ? 'RE' : 'MR'}</span>
              </div>
              <div className="phone-welcome">
                <span>{role === 'student' ? 'STUDENT DASHBOARD' : 'TEACHER DASHBOARD'}</span>
                <h3>Welcome back, {role === 'student' ? 'Rafi' : 'Ms. Rahman'}</h3>
                <p>Here’s what’s happening at school today.</p>
              </div>
              <PhoneSchoolCard role={role} />
              <div className="phone-tab-content" id="app-preview-content" role="tabpanel" aria-labelledby={`app-tab-${activeTab}`}>
                {activeTab === 'home' && <PhoneHome role={role} />}
                {activeTab === 'attendance' && <PhoneAttendance role={role} />}
                {activeTab === 'homework' && <PhoneHomework role={role} />}
                {activeTab === 'fees' && role === 'student' && <PhoneFees />}
                {activeTab === 'classes' && role === 'teacher' && <PhoneClasses />}
              </div>
              <div className="phone-bottom-nav" role="tablist" aria-label={`${role} mobile app preview`}>
                {tabs.map(({ id, label, icon: Icon }) => (
                  <PhoneTab key={id} id={id} active={activeTab === id} label={label} onClick={() => setActiveTab(id)}>
                    <Icon size={16} />
                  </PhoneTab>
                ))}
              </div>
            </div>
          </div>
          <span className="mobile-preview-caption">Student and teacher app preview · Sample school data</span>
        </div>
      </div>
    </section>
  )
}

function PhoneSchoolCard({ role }: { role: AppRole }) {
  return (
    <div className="phone-school-card">
      <div className="phone-school-heading">
        <span className="phone-school-avatar">RE</span>
        <span><b>RAFS eDigital</b><small>School account</small></span>
        <GraduationCap size={19} />
      </div>
      <div className="phone-school-details">
        {role === 'student' ? (
          <>
            <div><small>GRADE</small><b>8</b></div>
            <div><small>SECTION</small><b>A</b></div>
            <div><small>ROLL NO.</small><b>24</b></div>
          </>
        ) : (
          <>
            <div><small>ROLE</small><b>TEACHER</b></div>
            <div><small>SUBJECT</small><b>English</b></div>
            <div><small>CLASSES</small><b>6</b></div>
          </>
        )}
      </div>
    </div>
  )
}

function PhoneHome({ role }: { role: AppRole }) {
  const tools = quickTools[role]

  return (
    <>
      <div className="phone-content-heading">
        <span><b>At a glance</b><small>{role === 'student' ? 'Your learning overview' : 'Your teaching overview'}</small></span>
        <ChevronRight size={15} />
      </div>
      <div className="phone-overview-grid">
        <OverviewCard value={role === 'student' ? '96%' : '31/32'} label="Attendance" detail={role === 'student' ? 'This month' : 'Present today'} tone="orange" />
        <OverviewCard value={role === 'student' ? '2' : '8'} label={role === 'student' ? 'Homework' : 'To review'} detail={role === 'student' ? 'Due this week' : 'Assignments'} tone="purple" />
      </div>
      <div className="phone-tools-heading">
        <span><b>{role === 'student' ? 'Your learning tools' : 'Your teaching tools'}</b><small>Quick access</small></span>
        <ChevronRight size={15} />
      </div>
      <div className="phone-tools-grid">
        {tools.map(({ title, detail, icon: Icon, tone }) => (
          <div className="phone-tool-card" key={title}>
            <span className={`phone-tool-icon ${tone}`}><Icon size={17} /></span>
            <b>{title}</b>
            <small>{detail}</small>
          </div>
        ))}
      </div>
    </>
  )
}

function OverviewCard({ value, label, detail, tone }: { value: string; label: string; detail: string; tone: string }) {
  return (
    <div className="phone-overview-card">
      <span className={`phone-progress-ring ${tone}`}><b>{value}</b></span>
      <span><b>{label}</b><small>{detail}</small></span>
    </div>
  )
}

function PhoneAttendance({ role }: { role: AppRole }) {
  return (
    <>
      <PhonePanelHeading title="Attendance" subtitle={role === 'student' ? 'Your recent school days' : 'Class attendance overview'} />
      <div className="phone-attendance-summary"><CalendarCheck2 size={20} /><span><b>{role === 'student' ? '96% attendance' : '31 of 32 present'}</b><small>{role === 'student' ? 'Your monthly summary' : 'Class 8A · Today'}</small></span></div>
      <PhoneListRow title={role === 'student' ? 'Today' : 'Class 8A'} detail={role === 'student' ? 'Present · 8:04 AM' : '31 students present'} status="Present" />
      <PhoneListRow title={role === 'student' ? 'Yesterday' : 'Class 8B'} detail={role === 'student' ? 'Present · 8:02 AM' : '28 students present'} status="Present" />
      <p className="phone-sample-note">Illustrative attendance information.</p>
    </>
  )
}

function PhoneHomework({ role }: { role: AppRole }) {
  return (
    <>
      <PhonePanelHeading title={role === 'student' ? 'My homework' : 'Homework'} subtitle={role === 'student' ? '2 tasks due this week' : 'Assignments for your classes'} />
      <div className="phone-homework-card"><span className="homework-subject">MATHEMATICS</span><b>{role === 'student' ? 'Practice exercise 4.2' : 'Class 8A · Exercise 4.2'}</b><small>{role === 'student' ? 'Complete questions 1–8 from your workbook.' : 'Review submitted practice work.'}</small><span className="homework-due">{role === 'student' ? 'Due tomorrow' : '8 to review'} <ChevronRight size={11} /></span></div>
      <div className="phone-homework-card"><span className="homework-subject homework-subject-blue">SCIENCE</span><b>{role === 'student' ? 'Read chapter 6' : 'Class 8B · Chapter 6'}</b><small>{role === 'student' ? 'Review the chapter before your next class.' : 'Share reading reminder with the class.'}</small><span className="homework-due">{role === 'student' ? 'Due Friday' : 'View class'} <ChevronRight size={11} /></span></div>
      <p className="phone-sample-note">Homework shown is illustrative sample content.</p>
    </>
  )
}

function PhoneFees() {
  return (
    <>
      <PhonePanelHeading title="Fee details" subtitle="Your account summary" />
      <div className="phone-fee-card"><span>OUTSTANDING BALANCE</span><b>₹4,500</b><small>Sample fee information</small></div>
      <PhoneListRow title="Term fee" detail="Due 30 November" status="Pending" />
      <PhoneListRow title="Transport" detail="Current term" status="Paid" />
      <p className="phone-sample-note">Fee details depend on your school account.</p>
    </>
  )
}

function PhoneClasses() {
  return (
    <>
      <PhonePanelHeading title="My classes" subtitle="Your teaching schedule" />
      <PhoneListRow title="Class 8A" detail="English · 9:00 AM" status="Today" />
      <PhoneListRow title="Class 7B" detail="English · 10:30 AM" status="Today" />
      <PhoneListRow title="Class 6A" detail="English · 12:00 PM" status="Today" />
      <p className="phone-sample-note">Class schedule shown is illustrative sample content.</p>
    </>
  )
}

function PhonePanelHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return <div className="phone-panel-heading"><b>{title}</b><small>{subtitle}</small></div>
}

function PhoneListRow({ title, detail, status }: { title: string; detail: string; status: string }) {
  return (
    <div className="phone-list-row">
      <span className="phone-list-check"><CheckCircle2 size={15} /></span>
      <span><b>{title}</b><small>{detail}</small></span>
      <small className="phone-list-status">{status}</small>
    </div>
  )
}

function PhoneTab({ active, id, label, onClick, children }: { active: boolean; id: AppTab; label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button id={`app-tab-${id}`} className={`phone-nav-tab${active ? ' active' : ''}`} type="button" role="tab" aria-selected={active} aria-controls="app-preview-content" onClick={onClick}>
      {children}<span>{label}</span>
    </button>
  )
}

export default MobileAppPreview
