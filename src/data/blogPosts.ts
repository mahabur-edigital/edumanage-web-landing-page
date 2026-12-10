export interface BlogArticle {
  slug: string
  category: string
  title: string
  excerpt: string
  readTime: string
  theme: 'navy' | 'orange' | 'blue' | 'green'
  icon: 'dashboard' | 'attendance' | 'students' | 'payroll'
  introduction: string
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[]
}

export const blogPosts: BlogArticle[] = [
  {
    slug: 'one-connected-view-school-operations',
    category: 'Platform guide',
    title: 'A clearer view of the school day starts with connected operations',
    excerpt: 'See how a shared school workspace can bring student records, attendance, fees, and academic administration into one view.',
    readTime: '4 min read',
    theme: 'navy',
    icon: 'dashboard',
    introduction: 'School teams often work across multiple processes every day. When records and routine updates live in separate places, finding the right information takes more effort than it should.',
    sections: [
      { heading: 'Bring everyday workflows closer together', paragraphs: ['A school management platform can organize student information, staff administration, attendance, fees, academics, and communication in a coordinated workspace.', 'The goal is not to add more software to a school day. It is to make the work already happening easier to follow and manage.'] },
      { heading: 'Give each team a useful view', paragraphs: ['School leaders need a school-wide picture. Teachers need classroom context. Families need relevant updates. Role-appropriate views help each person focus on the information they need.'] },
      { heading: 'Start with the work your school wants to improve', paragraphs: ['A practical rollout begins with understanding existing processes, identifying priorities, and choosing the relevant modules. A product walkthrough can help your team evaluate how that approach fits your school.'] },
    ],
  },
  {
    slug: 'biometric-card-student-attendance',
    category: 'Attendance',
    title: 'How biometric and ID-card check-ins can simplify student attendance',
    excerpt: 'A practical look at the check-in flow from a student scan or card tap to an attendance entry in the school record.',
    readTime: '5 min read',
    theme: 'orange',
    icon: 'attendance',
    introduction: 'Taking attendance is a familiar school routine. Connected biometric and ID-card devices can help reduce manual check-in steps by recording a student’s entry when they scan or tap at a configured device.',
    sections: [
      { heading: 'A simple check-in flow', paragraphs: ['A student uses a registered biometric identifier or assigned school ID card at the attendance device. The device identifies the student and records the check-in against their school record.', 'The attendance view can then help authorized school staff review entries and understand daily attendance. Device availability and integrations depend on the school’s setup.'] },
      { heading: 'Keep the human workflow in view', paragraphs: ['Automated check-ins can support attendance work, but schools still need a process for exceptions, device issues, late arrivals, and attendance review. A clear workflow helps staff know what to do next.'] },
      { heading: 'Plan for privacy and access', paragraphs: ['Biometric information is sensitive. Schools should consider consent, data protection, applicable local rules, retention, and who can access attendance records before deploying biometric devices. An ID-card option may be appropriate for some students or contexts.'] },
    ],
  },
  {
    slug: 'student-records-from-directory-to-profile',
    category: 'Student management',
    title: 'From student directory to profile: keeping essential records in reach',
    excerpt: 'Explore how a directory and a detailed student profile can help teams navigate important school information.',
    readTime: '4 min read',
    theme: 'blue',
    icon: 'students',
    introduction: 'A directory helps staff locate student records quickly. A well-organized profile can then bring together relevant details such as class, section, roll number, attendance, fees, and academic documents.',
    sections: [
      { heading: 'Make the directory easy to scan', paragraphs: ['Searchable lists and useful filters help staff find a student without browsing through disconnected files. Consistent identifiers and current contact details make records easier to manage.'] },
      { heading: 'Connect the profile to daily work', paragraphs: ['A student profile can provide a starting point for viewing attendance, fee information, examination results, documents, and other relevant records, subject to user permissions.'] },
      { heading: 'Keep access appropriate', paragraphs: ['Student records need careful handling. Schools should define permissions for staff roles, review access when responsibilities change, and follow their data-protection policies.'] },
    ],
  },
  {
    slug: 'staff-payroll-school-operations',
    category: 'Staff & payroll',
    title: 'A more organized monthly payroll workflow for school teams',
    excerpt: 'What to review when preparing a payroll run, from staff records and attendance inputs to deductions and final checks.',
    readTime: '4 min read',
    theme: 'green',
    icon: 'payroll',
    introduction: 'Preparing payroll involves more than calculating salary. School administrators may need to review staff details, attendance inputs, additions, deductions, approvals, and records for the selected pay period.',
    sections: [
      { heading: 'Start with accurate staff information', paragraphs: ['Keep staff records and salary details up to date. A consistent process for reviewing changes can reduce avoidable corrections during a payroll run.'] },
      { heading: 'Review attendance and adjustments', paragraphs: ['Before finalizing payroll, authorized staff should review attendance inputs, applicable adjustments, and any exceptions that need approval. The process should match the school’s payroll policies.'] },
      { heading: 'Keep a clear record of the run', paragraphs: ['A structured payroll workflow can help teams review totals and maintain records for later reference. Final payroll calculations and statutory treatment should always follow the school’s applicable rules and professional advice.'] },
    ],
  },
]
