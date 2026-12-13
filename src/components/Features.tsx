import { useState } from 'react'

const featureIcons = import.meta.glob<string>('../assets/feature-icons/*.png', {
  eager: true,
  import: 'default',
})

const features: { icon: string; title: string; description: string; category: string; tone: string }[] = [
  { icon: 'student-admissions.png', title: 'Student admissions', description: 'Capture applicant details, manage admission steps, and move new learners into the student register.', category: 'Students', tone: 'orange' },
  { icon: 'student-directory.png', title: 'Student directory & profiles', description: 'Keep enrollment, class, guardian, contact, and student records organized in one place.', category: 'Students', tone: 'navy' },
  { icon: 'student-import.png', title: 'Student list & imports', description: 'Browse student lists and bring student data into the school system in a structured workflow.', category: 'Students', tone: 'teal' },
  { icon: 'student-leave.png', title: 'Student leave & events', description: 'Record student leave, review requests, and keep school events visible to the team.', category: 'Students', tone: 'rose' },
  { icon: 'student-alumni.png', title: 'Alumni management', description: 'Maintain former-student records and keep alumni information connected to the school.', category: 'Students', tone: 'purple' },
  { icon: 'staff-directory.png', title: 'Teacher & staff directory', description: 'Manage staff profiles, roles, responsibilities, and essential employment information.', category: 'Staff', tone: 'navy' },
  { icon: 'staff-login.png', title: 'Staff login access', description: 'Organize staff portal access so team members can reach the tools relevant to their roles.', category: 'Staff', tone: 'teal' },
  { icon: 'task-assignment.png', title: 'Task assignment', description: 'Assign school tasks, clarify ownership, and help teams track day-to-day follow-through.', category: 'Staff', tone: 'blue' },
  { icon: 'payroll-runs.png', title: 'Payroll runs', description: 'Prepare payroll runs with staff records and salary information in a clear monthly workflow.', category: 'Payroll', tone: 'green' },
  { icon: 'salary-sheets.png', title: 'Salary sheets', description: 'Review salary details and keep monthly staff payment records easy to follow.', category: 'Payroll', tone: 'gold' },
  { icon: 'salary-parts.png', title: 'Salary parts & templates', description: 'Organize salary components and reusable templates for consistent payroll preparation.', category: 'Payroll', tone: 'purple' },
  { icon: 'payroll-settings.png', title: 'Payroll settings', description: 'Configure payroll preferences and keep salary administration aligned with school processes.', category: 'Payroll', tone: 'slate' },
  { icon: 'academic-planning.png', title: 'Academic planning', description: 'Organize school years, boards, classes, sections, and subjects into a connected academic structure.', category: 'Academics', tone: 'blue' },
  { icon: 'timetable.png', title: 'Timetable & class routine', description: 'Plan class schedules and keep the school routine clear for students, teachers, and administrators.', category: 'Academics', tone: 'purple' },
  { icon: 'attendance-management.png', title: 'Attendance management', description: 'Record daily attendance and review attendance status across student and staff workflows.', category: 'Attendance', tone: 'green' },
  { icon: 'face-attendance.png', title: 'Face attendance', description: 'Connect face-recognition attendance workflows with daily school attendance records.', category: 'Attendance', tone: 'teal' },
  { icon: 'fingerprint-attendance.png', title: 'Fingerprint attendance', description: 'Support fingerprint-device attendance workflows for student and staff check-ins.', category: 'Attendance', tone: 'navy' },
  { icon: 'qr-attendance.png', title: 'QR attendance scanning', description: 'Scan the unique QR code printed on the back of each student ID card to record attendance.', category: 'Attendance', tone: 'orange' },
  { icon: 'examinations-results.png', title: 'Examinations & results', description: 'Plan assessments, manage marks, and prepare academic result records for review.', category: 'Academics', tone: 'rose' },
  { icon: 'fees-accounts.png', title: 'Fees & accounts', description: 'Organize fee structures, payment records, dues, and day-to-day financial administration.', category: 'Finance', tone: 'green' },
  { icon: 'print-documents.png', title: 'Print & documents', description: 'Prepare and print useful school documents, records, and administrative outputs.', category: 'Administration', tone: 'slate' },
  { icon: 'holidays-calendar.png', title: 'Holidays & school calendar', description: 'Plan holidays and school dates so calendars, routines, and attendance share the same context.', category: 'Academics', tone: 'gold' },
  { icon: 'notices-announcements.png', title: 'Notices & announcements', description: 'Share school notices and announcements with the right school community.', category: 'Communication', tone: 'orange' },
  { icon: 'messages-communication.png', title: 'Messages & family communication', description: 'Keep school conversations and parent communication organized around everyday needs.', category: 'Communication', tone: 'teal' },
  { icon: 'email-sms-notifications.png', title: 'Email, SMS & notifications', description: 'Coordinate email, SMS updates, and notification reminders for timely school communication.', category: 'Communication', tone: 'blue' },
  { icon: 'library-management.png', title: 'Library management', description: 'Track books, lending, returns, and the learning resources your students use.', category: 'Campus', tone: 'purple' },
  { icon: 'transport-routes.png', title: 'Transport & routes', description: 'Organize school transport details and route information for smoother coordination.', category: 'Campus', tone: 'navy' },
  { icon: 'hostel-management.png', title: 'Hostel management', description: 'Keep hostel and residential student information accessible alongside school records.', category: 'Campus', tone: 'rose' },
  { icon: 'reports-analytics.png', title: 'Reports & analytics', description: 'Review school information through useful reports that support planning and informed decisions.', category: 'Insights', tone: 'purple' },
  { icon: 'school-settings.png', title: 'School settings & controls', description: 'Manage school preferences and keep administrative workflows configured for your institution.', category: 'Administration', tone: 'slate' },
]

function Features() {
  const [isPaused, setIsPaused] = useState(false)

  const renderFeatureCards = () => features.map(({ icon, title, description, category, tone }) => (
    <article className={`feature-card feature-tone-${tone}`} key={title}>
      <div className="feature-card-top">
        <span className={`feature-category tone-text-${tone}`}>{category}</span>
        <img
          className="feature-illustration"
          src={featureIcons[`../assets/feature-icons/${icon}`]}
          alt=""
          aria-hidden="true"
        />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  ))

  return (
    <section className="features-section section-pad" id="features">
      <div className="container">
        <div className="section-heading section-heading-centered">
          <span className="section-kicker">One platform, connected modules</span>
          <h2 id="features-heading">Every school workflow.{' '}<span>Connected in one place.</span></h2>
          <p>Bring every school workflow together—from student admissions and attendance to staff management, payroll, communication, and reporting.</p>
        </div>
        <div className="feature-carousel">
          <div
            className="feature-slider"
            role="region"
            aria-roledescription="carousel"
            aria-label="School features"
          >
            <div className={`feature-track${isPaused ? ' is-paused' : ''}`} aria-live="off">
              <div className="feature-group">{renderFeatureCards()}</div>
              <div className="feature-group" aria-hidden="true">{renderFeatureCards()}</div>
            </div>
          </div>
          <button
            className="feature-carousel-toggle"
            type="button"
            aria-label={isPaused ? 'Resume feature carousel' : 'Pause feature carousel'}
            aria-pressed={isPaused}
            onClick={() => setIsPaused((paused) => !paused)}
          >
            {isPaused ? 'Play' : 'Pause'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default Features
