export interface ProcessStep {
  id: string
  index: string
  title: string
  body: string
  artifacts: string[]
}

/* How a product gets from an idea to something people actually use. */
export const processSteps: ProcessStep[] = [
  {
    id: 'frame',
    index: '01',
    title: 'Frame',
    body:
      'Before code, the question. I find the real problem users and stakeholders face and surface constraints early so they shape the product design and workflow instead of turning into late rework.',
    artifacts: ['Problem statement', 'User flows', 'Sprint goals'],
  },
  {
    id: 'architect',
    index: '02',
    title: 'Design & Architect',
    body:
      'Wireframes in Figma paired with a modular full-stack foundation—clean RESTful APIs, MongoDB schemas, and role-based access designed so web and Flutter apps share predictable data.',
    artifacts: ['Figma prototypes', 'REST API map', 'MongoDB schema'],
  },
  {
    id: 'build',
    index: '03',
    title: 'Build',
    body:
      'Agile vertical slices across React.js, Flutter, Node.js, and Express.js. Reusable components, authentication, and CRUD workflows shipped incrementally in Scrum sprints.',
    artifacts: ['React.js & Flutter UI', 'Express.js APIs', 'Reusable components'],
  },
  {
    id: 'ship',
    index: '04',
    title: 'Test & Ship',
    body:
      'End-to-end API verification in Postman, cross-device debugging, and clean Git/GitHub releases—delivering responsive web and mobile products ready for real users.',
    artifacts: ['Postman API checks', 'Cross-device QA', 'GitHub releases'],
  },
  {
    id: 'measure',
    index: '05',
    title: 'Iterate',
    body:
      'Gather real client and user feedback, refine performance and code maintainability, and evolve features with each sprint.',
    artifacts: ['Client feedback', 'UI polish', 'Sprint retrospectives'],
  },
]
