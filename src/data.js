export const profile = {
  name: 'Pranith Bitling',
  email: 'pranithbitling2845@gmail.com',
  phone: '+91 96402 62480',
  location: 'Hyderabad, Telangana, India',
  githubUrl: 'https://github.com/Pranith15',
  linkedinUrl: 'https://www.linkedin.com/in/pranith-bitling-274269262',
  leetcodeUrl: '',
  resumeUrl: '/assets/pranith-bitling-resume.pdf',
}

export const skills = [
  {
    title: 'Programming',
    icon: 'Code2',
    items: ['Python', 'JavaScript (ES6+)', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: 'Layers3',
    items: ['HTML5', 'CSS3', 'React.js', 'Responsive design'],
  },
  {
    title: 'Backend & APIs',
    icon: 'Database',
    items: ['Django', 'Django REST Framework', 'REST APIs', 'Authentication'],
  },
  {
    title: 'Data & tools',
    icon: 'BriefcaseBusiness',
    items: ['SQLite', 'MySQL', 'MongoDB', 'Git & GitHub', 'VS Code'],
  },
]

export const projects = [
  {
    name: 'Brew Haven',
    category: 'RESPONSIVE COFFEE SHOP WEBSITE',
    type: 'brew-haven',
    description:
      'A responsive coffee shop website with an interactive menu, gallery, testimonials, and table reservation experience.',
    highlights: [
      'Designed responsive layouts and navigation for desktop, tablet, and mobile devices.',
      'Added dynamic menu functionality, reservation validation, and Local Storage data handling.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Flexbox', 'CSS Grid'],
    screenshot: '/assets/brew-haven-preview.png',
    liveUrl: '',
    githubUrl: 'https://github.com/Pranith15/Brew-Haven',
  },
  {
    name: 'Employee Management System',
    category: 'FULL-STACK HR MANAGEMENT',
    type: 'employee-management',
    description:
      'A full-stack employee management application for streamlining HR operations and record management.',
    highlights: [
      'Built Django REST Framework APIs with CRUD operations for employees, departments, attendance, and leave.',
      'Integrated a React.js frontend with authentication, protected routes, and role-based access control.',
    ],
    stack: ['Python', 'Django', 'Django REST Framework', 'React.js', 'Vite', 'SQLite', 'REST APIs'],
    screenshot: '/assets/employee-management-preview.png',
    liveUrl: '',
    githubUrl: 'https://github.com/Pranith15/Employee-Management-System',
  },
]

export const experience = []

export const education = [
  {
    degree: 'B.Tech · Computer Science and Engineering (Data Science)',
    school: 'Kommuri Pratap Reddy Institute of Technology, Ghatkesar',
    period: '2022 — 2026',
    result: 'CGPA 8.6 / 10',
  },
  {
    degree: 'Intermediate (12th)',
    school: 'Deeksha Junior College, Nirmal',
    period: '2020 — 2022',
    result: '90%',
  },
  {
    degree: 'Secondary School Certificate',
    school: 'Zilla Parishad High School',
    period: '2019 — 2020',
    result: 'CGPA 9.3',
  },
]

export const certifications = [
  {
    name: 'Introduction to MongoDB',
    provider: 'MongoDB',
  },
  {
    name: 'Python Programming',
    provider: 'Udemy',
  },
]
