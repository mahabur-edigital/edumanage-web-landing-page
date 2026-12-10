import {
  ArrowDownRight, ArrowUpRight, Bell, BookOpen, CalendarDays, CheckCircle2,
  ChevronDown, CircleHelp, ClipboardList, GraduationCap, LayoutDashboard,
  MoreHorizontal, Search, Settings, UsersRound, Wallet,
} from 'lucide-react'

interface DashboardPreviewProps {
  compact?: boolean
}

const activity = [
  { initials: 'AM', name: 'Aarav Mehta', detail: 'Grade 8 · Attendance marked', time: '9:42 AM', color: 'avatar-orange' },
  { initials: 'SK', name: 'Sara Khan', detail: 'Grade 10 · Fee payment recorded', time: '9:18 AM', color: 'avatar-lilac' },
  { initials: 'RV', name: 'Rohan Verma', detail: 'Grade 6 · New admission', time: '8:56 AM', color: 'avatar-blue' },
]

function DashboardPreview({ compact = false }: DashboardPreviewProps) {
  return (
    <div className={`dashboard-window${compact ? ' dashboard-compact' : ''}`}>
      <aside className="dashboard-sidebar" aria-label="Illustrative dashboard navigation">
        <div className="dashboard-brand"><span className="dashboard-brand-mark"><GraduationCap size={17} /></span><span>rafs</span></div>
        <div className="sidebar-label">MAIN MENU</div>
        <div className="sidebar-link active"><LayoutDashboard size={16} /> Dashboard</div>
        <div className="sidebar-link"><UsersRound size={16} /> Students <ChevronDown size={11} /></div>
        <div className="sidebar-link"><UsersRound size={16} /> Teachers / Staff <ChevronDown size={11} /></div>
        <div className="sidebar-link"><BookOpen size={16} /> Academics <ChevronDown size={11} /></div>
        <div className="sidebar-link"><CalendarDays size={16} /> Timetable <ChevronDown size={11} /></div>
        <div className="sidebar-link"><CheckCircle2 size={16} /> Attendance <ChevronDown size={11} /></div>
        <div className="sidebar-link"><ClipboardList size={16} /> Examination <ChevronDown size={11} /></div>
        <div className="sidebar-link"><Wallet size={16} /> Fees / Finance <ChevronDown size={11} /></div>
        <div className="sidebar-link"><Settings size={16} /> Settings <ChevronDown size={11} /></div>
        <div className="sidebar-spacer" />
        <div className="sidebar-support"><CircleHelp size={15} /><div><b>Contact Support</b><small>We're here to help</small></div></div>
      </aside>
      <div className="dashboard-main">
        <div className="dashboard-topbar">
          <div className="dashboard-breadcrumb">Workspace <span>/</span> Overview</div>
          <div className="dashboard-tools"><span className="dashboard-search"><Search size={13} /> Search</span><span className="dashboard-bell"><Bell size={15} /><i /></span><div className="dashboard-top-avatar">AD</div></div>
        </div>
        <div className="dashboard-content">
          <div className="dashboard-welcome"><div><div className="dashboard-date">MONDAY, 21 OCTOBER 2026</div><h3>Good morning, Admin <span>✦</span></h3><p>Here’s what’s happening across your school today.</p></div><button type="button" className="dashboard-period">This month <ChevronDown size={13} /></button></div>
          <div className="dashboard-stats">
            <article className="stat-card"><div className="stat-label">Total students <UsersRound size={15} /></div><div className="stat-value">1,284</div><div className="stat-note"><span className="stat-up"><ArrowUpRight size={12} /> 4.8%</span> vs. last term</div></article>
            <article className="stat-card"><div className="stat-label">Present today <CalendarDays size={15} /></div><div className="stat-value">1,196</div><div className="stat-note"><span className="stat-up"><ArrowUpRight size={12} /> 93.1%</span> attendance</div></article>
            <article className="stat-card"><div className="stat-label">Fee collection <span className="rupee">₹</span></div><div className="stat-value">₹8.4L</div><div className="stat-note"><span className="stat-down"><ArrowDownRight size={12} /> 12 pending</span> this week</div></article>
          </div>
          <div className="dashboard-lower">
            <article className="chart-card"><div className="chart-head"><div><h4>Attendance overview</h4><p>Weekly school attendance</p></div><MoreHorizontal size={17} /></div><div className="chart-legend"><i /> Present <i className="legend-absent" /> Absent</div><div className="bar-chart" aria-label="Illustrative weekly attendance chart"><div className="chart-y-labels"><span>100%</span><span>75%</span><span>50%</span></div><div className="chart-bars">{[72, 85, 66, 91, 77, 96, 82].map((height, index) => <div className="bar-group" key={index}><div className="bar-pair"><i style={{ height: `${height}%` }} /><i style={{ height: `${Math.max(height - 28, 16)}%` }} /></div><small>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</small></div>)}</div></div></article>
            <article className="activity-card"><div className="chart-head"><div><h4>Recent activity</h4><p>Latest updates from your school</p></div><MoreHorizontal size={17} /></div><div className="activity-list">{activity.map((item) => <div className="activity-row" key={item.name}><div className={`activity-avatar ${item.color}`}>{item.initials}</div><div className="activity-copy"><b>{item.name}</b><small>{item.detail}</small></div><time>{item.time}</time></div>)}</div></article>
          </div>
          <div className="dashboard-disclaimer">Illustrative dashboard · Sample school data</div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPreview
