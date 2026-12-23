export const profile = {
  name: 'Bintang Putra Dwi Pamungkas',
  fullName: 'Bintang Putra Dwi Pamungkas',
  role: 'Web Developer & Information Systems Graduate',
  introduction: 'I’m an Information Systems graduate currently working as an Information Technology Intern at PT Colliers International Indonesia. I build web applications with PHP, Laravel, and MySQL, with a focus on backend development and business workflows.',
  university: 'Universitas Pamulang',
  degree: 'Information Systems',
  educationPeriod: 'September 2022 – August 2026',
  gpa: '3.60',
  email: 'bintangputra363@gmail.com',
  githubUrl: 'https://github.com/bintangputradwi',
  linkedinUrl: 'https://www.linkedin.com/in/bintang-putra/',
  cvUrl: `${import.meta.env.BASE_URL}documents/bintang-putra-cv.pdf`,
}

export const experience = [
  { role: 'Information Technology Intern', company: 'PT Colliers International Indonesia', period: 'October 2026 – Present', description: 'Developed a Laravel dashboard with PHP, JavaScript, and Bootstrap for financial summaries and project status. Integrated an interactive Gantt chart with task management and Microsoft Project schedule imports, an S-curve comparing planned and actual progress, contractor and work-package filters, donut charts, and database-backed detail modals.' },
  { role: 'Production Operator', company: 'PT Roda Prima Lancar', period: 'July 2023 – December 2025', description: 'Logged daily production data, inspected the production line, and flagged irregularities for the technical team.' },
  { role: 'Admin', company: 'Kamsia Boba', period: 'April 2020 – September 2022', description: 'Conducted physical inventory counts and used Microsoft Excel to track stock levels and record daily and monthly expenses.' },
]

export const training = {
  provider: 'Techpolitan',
  name: 'Full Stack Intensive Bootcamp',
  period: 'February – April 2023',
  description: 'Completed scholarship-funded training in Node.js, Express.js, MySQL, and REST APIs.',
}

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const skillGroups = [
  { name: 'Frontend', description: 'Structure, styling, and interaction', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap'] },
  { name: 'Backend knowledge', description: 'Application logic and frameworks', skills: ['PHP', 'Laravel', 'Node.js (learning)'] },
  { name: 'Database', description: 'Working with structured data', skills: ['MySQL', 'SQL'] },
  { name: 'QA Testing', description: 'Software testing and quality checks', skills: ['Manual Testing', 'Black-Box Testing', 'Functional Testing', 'Regression Testing', 'Test Case Drafting', 'PHPUnit', 'Postman'] },
  { name: 'Tools', description: 'Development and version control', skills: ['Git', 'GitHub', 'VS Code', 'Laragon', 'XAMPP', 'Microsoft Excel'] },
  { name: 'IT', description: 'Understanding and resolving issues', skills: ['Troubleshooting', 'IT Support', 'Windows installation', 'LAN / Wi-Fi basics', 'Printers & peripherals'] },
]

export const projectFilters = ['All', 'Web Application', 'Frontend', 'Full Stack']

/**
 * @typedef {Object} Project
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {string[]} technologies Only confirmed technologies.
 * @property {string} category
 * @property {string[] | undefined} categories Additional matching filter categories.
 * @property {boolean | undefined} featured Whether to give the project the wide layout.
 * @property {string | null} githubUrl
 * @property {string | null} liveDemoUrl
 * @property {boolean} isPlaceholder
 * @property {{type: string, overview: string, features: string[]}} details
 */

/** @type {Project[]} */
export const projects = [
  {
    id: 'academic-information-system',
    name: 'Sistem Informasi Akademik SMP Negeri 4 Kota Tangerang',
    description: 'An academic information system bringing school administration, scheduling, attendance, and grades into one application. The project also included 172 manual black-box test scenarios for CRUD and authorization flows, all with valid results.',
    category: 'Full Stack',
    categories: ['Web Application', 'Full Stack'],
    featured: true,
    technologies: ['PHP', 'JavaScript', 'Tailwind CSS', 'MySQL'],
    githubUrl: null,
    liveDemoUrl: null,
    isPlaceholder: false,
    details: {
      type: 'Final project · 2026',
      overview: 'A final-year project for SMP Negeri 4 Kota Tangerang, built with PHP, JavaScript, Tailwind CSS, and MySQL. Its custom MVC structure connects school administration with classroom activities, from student records and schedules to learning materials and report cards.',
      features: ['Student and teacher management', 'Classes and academic schedules', 'Attendance and grades', 'Learning materials and assignments', 'Quizzes and announcements', 'Report cards and academic reports', 'Input validation and CRUD operations', '172 manual black-box test scenarios across CRUD and authorization flows, with all results valid', 'Access for administration, teachers, students, and school leadership'],
    },
  },
  {
    id: 'bsi-management-system',
    name: 'BSI Management System',
    description: 'A web application for Bilyet Giro requests, stock movements, approvals, and petty-cash records.',
    category: 'Full Stack',
    categories: ['Web Application', 'Full Stack'],
    technologies: ['PHP', 'Laravel', 'Blade', 'Bootstrap', 'MySQL'],
    // TODO: Add verified public repository and demo URLs when supplied.
    githubUrl: null,
    liveDemoUrl: null,
    isPlaceholder: false,
    details: {
      type: 'Web development project',
      overview: 'A Laravel application that models Bilyet Giro and petty-cash workflows for the BSI KCP Jakarta Kemang context described in the project documentation. It connects requests, incoming and outgoing stock, customer records, and approval stages, with PDF and Excel reporting.',
      features: ['Customer and Bilyet Giro request management', 'Bilyet types and batch records', 'Incoming and outgoing stock transactions', 'Checker and approval workflows', 'Approved-transaction stock summaries', 'Petty-cash entries and expense details', 'PDF and Excel reports', 'User management and role-based access'],
    },
  },
  {
    id: 'employee-decision-support',
    name: 'SPK Karyawan Terbaik dengan Metode TOPSIS',
    description: 'An employee evaluation application that calculates rankings from weighted criteria using the TOPSIS method.',
    category: 'Full Stack',
    categories: ['Web Application', 'Full Stack'],
    technologies: ['PHP', 'JavaScript', 'Bootstrap', 'MySQL', 'Chart.js'],
    // TODO: Add verified public project URLs when supplied.
    githubUrl: null,
    liveDemoUrl: null,
    isPlaceholder: false,
    details: {
      type: 'Web development project',
      overview: 'A PHP and MySQL decision-support application for the PT Petromas Kencana context described in the project documentation. The system manages employees, evaluation periods, scores, and weighted benefit/cost criteria, then calculates preference values and rankings using TOPSIS.',
      features: ['Employee and evaluation-period management', 'Weighted benefit and cost criteria', 'Employee scoring by evaluation period', 'TOPSIS calculations and ranking', 'Weight simulation and employee comparisons', 'Leadership validation of evaluations', 'Evaluation history and report exports', 'Administrator and leadership access'],
    },
  },
  {
    id: 'student-activity-monitoring',
    name: 'Sistem Monitoring Kegiatan Siswa',
    description: 'A student activity monitoring application with scheduled check-ins, teacher verification, progress tracking, and class reports.',
    category: 'Full Stack',
    categories: ['Web Application', 'Full Stack'],
    technologies: ['PHP', 'Laravel', 'Livewire', 'Tailwind CSS', 'MySQL'],
    githubUrl: null,
    liveDemoUrl: null,
    isPlaceholder: false,
    details: {
      type: 'Web development project',
      overview: 'A Laravel and Livewire application for monitoring student activities at SMP Negeri 4 Kota Tangerang. Students submit activity check-ins, teachers review submissions, and school staff track progress by class and date. Reports can be exported as PDF or CSV.',
      features: ['Student, teacher, class, and activity management', 'Activity assignments for students and classes', 'Activity check-ins with on-time and late status', 'Duplicate check-in prevention', 'Teacher approval or rejection with a recorded reason', 'Student progress and activity reports', 'Class monitoring with PDF and CSV exports', 'Access for administrators, school leadership, teachers, and students'],
    },
  },
]

// TODO: Replace every placeholder field with verified information before adding
// this template to projects. It stays unpublished to avoid implying extra work.
export const projectTemplate = {
  id: 'replace-with-project-id',
  name: '[Replace with project name]',
  description: '[Replace with a factual project description]',
  category: 'Frontend',
  technologies: [],
  githubUrl: null,
  liveDemoUrl: null,
  isPlaceholder: true,
  details: {
    type: '[Replace with project type]',
    overview: '[Replace with the project context and your contribution]',
    features: [],
  },
}
