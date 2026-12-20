import type { Project } from '../types'

/* -------------------------------------------------------------------------- *
 *  PROJECTS — sourced directly from Mohan S's resume.pdf.                     *
 *                                                                             *
 *  Flagships (pinned horizontal reel):                                        *
 *    01 Dayflow.app                    — Integrated SaaS ecosystem            *
 *    02 Miraz                          — Agile software management platform   *
 *    03 Smart Attendance Management    — Face + Wi-Fi + QR attendance suite   *
 *    04 DairyLink / MilkLink           — Role-based milk management platform  *
 * -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    id: 'dayflow',
    name: 'Dayflow.app',
    repo: 'debugmode06/dayflow',
    year: '2026 – Present',
    platform: 'SaaS Startup · Web Platform',
    tagline: 'An integrated SaaS ecosystem covering ERP, CRM, HRMS, and Education Management.',
    description:
      'Founded and engineering Dayflow.app to unify core business and institutional operations inside one modular SaaS ecosystem. Designed with role-based access, centralized workflows, and a scalable full-stack architecture tailored for growing organizations.',
    features: [
      'Unified modular suite spanning ERP, CRM, HRMS, and Education Management',
      'Role-based access control across administrative and team workflows',
      'Centralized operational pipelines built for multi-team scalability',
      'RESTful backend architecture with clean data modeling and authentication',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'RBAC'],
    github: 'https://github.com/debugmode06',
    accent: '#20B8D0',
    accentGlow: 'rgba(32,184,208,0.22)',
    category: 'SaaS Ecosystem',
    status: 'in-development',
    tier: 'flagship',
    highlights: [
      { label: 'Modules', value: 'ERP · CRM · HRMS' },
      { label: 'Vertical', value: 'Education Mgmt' },
      { label: 'Access', value: 'Role-Based' },
      { label: 'Role', value: 'Founder & Dev' },
    ],
  },
  {
    id: 'miraz',
    name: 'Miraz',
    repo: 'debugmode06/miraz',
    year: '2026',
    platform: 'Web Application',
    tagline: 'An Agile project management platform inspired by Jira, supporting Scrum and Kanban workflows.',
    description:
      'Developing Miraz, a full-stack Agile software management platform built with React.js, Node.js, and MongoDB. Supports end-to-end engineering delivery with Sprint Planning, Task Tracking, Workflow Management, and Role-Based Access.',
    features: [
      'Supports both Scrum sprints and Kanban workflow boards',
      'Sprint Planning and structured backlog-to-delivery task tracking',
      'Customizable Workflow Management tailored to Agile team processes',
      'Role-Based Access control for team members and project leads',
    ],
    tech: ['React.js', 'Node.js', 'MongoDB', 'REST APIs', 'Scrum', 'Kanban'],
    github: 'https://github.com/debugmode06',
    accent: '#6366f1',
    accentGlow: 'rgba(99,102,241,0.22)',
    category: 'Agile Management',
    status: 'in-development',
    tier: 'flagship',
    highlights: [
      { label: 'Workflows', value: 'Scrum & Kanban' },
      { label: 'Planning', value: 'Sprint Tracking' },
      { label: 'Security', value: 'Role-Based' },
      { label: 'Stack', value: 'MERN' },
    ],
  },
  {
    id: 'smart-attendance',
    name: 'Smart Attendance System',
    repo: 'debugmode06/smart-attendance',
    year: '2025 – 2026',
    platform: 'Mobile & Web Application',
    tagline: 'Face Recognition with Wi-Fi Fingerprinting, QR check-ins, and smart academic scheduling.',
    description:
      'Built a cross-platform attendance and academic scheduling platform using Flutter, React.js, Node.js, and MongoDB. Verifies student identity and physical classroom presence via Face Recognition paired with Wi-Fi Fingerprinting, alongside QR-based attendance and Smart Timetable optimization.',
    features: [
      'Face Recognition paired with Wi-Fi Fingerprinting to verify identity and classroom presence',
      'QR-based attendance with real-time tracking and role-based access control',
      'Smart Timetable and Free Period Optimization for better academic scheduling and resource use',
      'Cross-platform mobile client in Flutter backed by React.js web dashboards and Node.js APIs',
    ],
    tech: ['Flutter', 'React.js', 'Node.js', 'MongoDB', 'Face Recognition', 'Wi-Fi Fingerprinting'],
    github: 'https://github.com/debugmode06',
    accent: '#10b981',
    accentGlow: 'rgba(16,185,129,0.2)',
    category: 'Mobile & Web · EdTech',
    status: 'shipped',
    tier: 'flagship',
    highlights: [
      { label: 'Verification', value: 'Face + Wi-Fi' },
      { label: 'Check-in', value: 'QR + Real-time' },
      { label: 'Scheduling', value: 'Smart Timetable' },
      { label: 'Platforms', value: 'Mobile & Web' },
    ],
  },
  {
    id: 'dairylink',
    name: 'DairyLink / MilkLink',
    repo: 'debugmode06/dairylink',
    year: '2025',
    platform: 'Mobile & Web Application',
    tagline: 'A role-based milk management platform for farmers, societies, and administrators.',
    description:
      'Built an end-to-end dairy operations platform using Flutter, Node.js, and MongoDB. Provides dedicated role-based workflows and dashboards for farmers, collection societies, and administrators with real-time tracking, analytics, reporting, authentication, and CRUD operations.',
    features: [
      'Role-based platform tailored for farmers, milk societies, and administrators',
      'Real-time milk collection tracking, analytics, and operational reporting dashboards',
      'Secure authentication and full CRUD management backed by Node.js and MongoDB',
      'Cross-platform Flutter mobile experience designed for daily field usability',
    ],
    tech: ['Flutter', 'Dart', 'Node.js', 'MongoDB', 'REST APIs', 'Authentication'],
    github: 'https://github.com/debugmode06',
    accent: '#0ea5e9',
    accentGlow: 'rgba(14,165,233,0.2)',
    category: 'Mobile & Web · Operations',
    status: 'shipped',
    tier: 'flagship',
    highlights: [
      { label: 'Roles', value: 'Farmer · Society · Admin' },
      { label: 'Insights', value: 'Analytics & Reports' },
      { label: 'Tracking', value: 'Real-time' },
      { label: 'Platforms', value: 'Mobile & Web' },
    ],
  },
]

export const flagshipProjects = projects.filter(p => p.tier === 'flagship')
export const secondaryProjects = projects.filter(p => p.tier === 'secondary')
