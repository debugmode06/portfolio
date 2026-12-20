import type { Experience, Education, Certification, Skill } from '../types'

export const experience: Experience[] = [
  {
    role: 'Founder & Full-Stack Developer — Dayflow.app',
    company: 'Dayflow.app (SaaS Startup)',
    location: 'Coimbatore, India',
    period: '2026 – Present',
    current: true,
    bullets: [
      'Building an integrated SaaS ecosystem covering ERP, CRM, HRMS, and Education Management.',
      'Developing modular solutions with role-based access, centralized workflows, and scalable architecture for growing organizations.',
    ],
  },
  {
    role: 'Frontend & Mobile Developer Intern',
    company: 'Infygain Technologies',
    location: 'Coimbatore, India',
    period: '14 May 2026 – 15 June 2026',
    bullets: [
      'Contributed to 4 real-world projects, developing cross-platform mobile features using Flutter and Dart and responsive web interfaces using React.js, HTML, CSS, and JavaScript.',
      'Integrated RESTful APIs, authentication, and CRUD operations; improved code maintainability through reusable components, debugging, and testing.',
    ],
  },
  {
    role: 'Freelance Mobile & Web Developer',
    company: 'Independent Contractor',
    location: 'Remote · Coimbatore, India',
    period: '2024 – Present',
    current: true,
    bullets: [
      'Delivered 5+ mobile and web applications using Flutter, React.js, and Node.js.',
      'Developed client-focused solutions with responsive UI, REST API integration, scalable architecture, and MongoDB data management.',
    ],
  },
]

export const education: Education[] = [
  {
    degree: 'B.E. in Computer Science and Engineering',
    institution: 'Hindusthan Institute of Technology, Coimbatore',
    period: 'Expected Graduation: 2028',
    note: 'CGPA: 8.54',
  },
]

export const certifications: Certification[] = [
  {
    name: 'Python for Data Science',
    issuer: 'NPTEL',
    year: 'Elite · 73%',
  },
  {
    name: 'Cyber Security and Ethical Hacking',
    issuer: 'CodTech IT Solutions',
    year: 'Certified',
  },
  {
    name: 'Introduction to Front-End Development',
    issuer: 'Meta (Coursera)',
    year: 'Certified',
  },
  {
    name: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    year: 'Certified',
  },
]

/* Skills — sourced directly from resume.pdf and grouped by architectural layer. */
export const skills: Skill[] = [
  // Languages & Core Concepts
  { name: 'JavaScript', category: 'Core' },
  { name: 'Dart', category: 'Core' },
  { name: 'REST APIs', category: 'Core' },
  { name: 'Authentication', category: 'Core' },
  { name: 'CRUD', category: 'Core' },

  // Frontend Web
  { name: 'React.js', category: 'Web' },
  { name: 'HTML5', category: 'Web' },
  { name: 'CSS3', category: 'Web' },
  { name: 'Responsive Web Design', category: 'Web' },

  // Mobile
  { name: 'Flutter', category: 'Mobile' },
  { name: 'Dart', category: 'Mobile' },
  { name: 'Cross-Platform Apps', category: 'Mobile' },

  // Backend & Database
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'RESTful APIs', category: 'Backend' },
  { name: 'MongoDB', category: 'Backend' },

  // UI/UX & Tools
  { name: 'Figma', category: 'Design' },
  { name: 'UI/UX Design', category: 'Design' },
  { name: 'Git', category: 'Design' },
  { name: 'GitHub', category: 'Design' },
  { name: 'Postman', category: 'Design' },

  // Workflow & Concepts
  { name: 'Agile', category: 'Systems' },
  { name: 'Scrum', category: 'Systems' },
  { name: 'Role-Based Access', category: 'Systems' },
  { name: 'Scalable Architecture', category: 'Systems' },
]
