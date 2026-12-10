import {
  Activity, Banknote, BookOpen, BriefcaseBusiness, CalendarCheck2, ClipboardList,
  GraduationCap, LibraryBig, MessageCircleMore, UsersRound, type LucideIcon,
} from 'lucide-react'

const features: { icon: LucideIcon; title: string; description: string; tone: string }[] = [
  { icon: GraduationCap, title: 'Student management', description: 'Keep profiles, enrollment, and student records together and up to date.', tone: 'orange' },
  { icon: BriefcaseBusiness, title: 'Teacher & staff', description: 'Coordinate staff information, responsibilities, and day-to-day administration.', tone: 'navy' },
  { icon: CalendarCheck2, title: 'Attendance', description: 'Record attendance and make patterns easier for the right people to follow.', tone: 'blue' },
  { icon: Banknote, title: 'Fees & accounts', description: 'Organize fee schedules, payment records, and financial administration.', tone: 'green' },
  { icon: ClipboardList, title: 'Exams & results', description: 'Plan assessments, manage marks, and prepare clear academic reports.', tone: 'purple' },
  { icon: LibraryBig, title: 'Library', description: 'Track books, lending, returns, and the resources your learners use.', tone: 'orange' },
  { icon: Activity, title: 'Reports & analytics', description: 'Turn school data into useful views that support informed decisions.', tone: 'blue' },
  { icon: MessageCircleMore, title: 'Family communication', description: 'Keep school updates and parent communication organized in one place.', tone: 'green' },
  { icon: BookOpen, title: 'Academic planning', description: 'Bring classes, timetables, and learning administration into clearer focus.', tone: 'purple' },
  { icon: UsersRound, title: 'Admissions', description: 'Keep applicant details and enrollment steps easier to manage.', tone: 'navy' },
]

function Features() {
  return (
    <section className="features-section section-pad" id="features">
      <div className="container">
        <div className="section-heading section-heading-centered">
          <span className="section-kicker">One platform, connected modules</span>
          <h2>Everything your school needs.<br /><span>Nothing it doesn’t.</span></h2>
          <p>Bring essential school workflows under one roof, with room to shape the platform around your needs.</p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, description, tone }) => (
            <article className="feature-card" key={title}>
              <div className={`feature-icon tone-${tone}`}><Icon size={21} strokeWidth={1.8} /></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
