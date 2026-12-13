import type { SpriteName } from '~/data/sprites'

export const profile = {
  name: 'Zyad Wael',
  role: 'Software Developer',
  location: 'Cairo, Egypt',
  email: 'zyadwaelmo@gmail.com',
  phone: '+201127321975',
} as const

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
] as const

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zyadwaelmo' },
  { label: 'GitHub', href: 'https://github.com/ZyadWaelMo' },
  { label: 'YouTube', href: 'https://www.youtube.com/@ZyadWaelMo/videos' },
] as const

export interface StatRow {
  label: string
  value: string
  /** Filled pips out of 5, for the language rows. */
  pips?: number
}

export const stats: StatRow[] = [
  { label: 'Name', value: 'Zyad Wael' },
  { label: 'Class', value: 'Software Developer' },
  { label: 'Base', value: 'Cairo, Egypt' },
  { label: 'Main stack', value: 'Vue.js, Nuxt, TypeScript, Tailwind CSS' },
  { label: 'Arabic', value: 'Native', pips: 5 },
  { label: 'English', value: 'Professional working', pips: 4 },
]

export const toolSkills = [
  'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'Nuxt', 'Nuxt UI',
  'Vue Router', 'Zod', 'Git', 'GitHub', 'Bun', 'Figma', 'Bruno',
]

export const conceptSkills = [
  'Data Structures', 'Algorithms', 'OOP', 'Database Systems', 'Computer Architecture',
  'State Management', 'REST APIs', 'SSR / SSG', 'UI/UX Design', 'Responsive Design',
  'Cross-Browser Compatibility', 'Web Accessibility', 'SEO',
]

export interface Experience {
  role: string
  org: string
  period: string
  summary: string
  current?: boolean
}

export const experience: Experience[] = [
  {
    role: 'Frontend Developer',
    org: '34ML Software House',
    period: 'Jan 2026 to now',
    current: true,
    summary:
      'Developing and maintaining responsive web applications with Vue.js, Nuxt, TypeScript and Tailwind CSS, working with cross-functional teams to ship maintainable, user-friendly products.',
  },
  {
    role: 'Frontend Developer Trainee',
    org: 'Digital Egypt Pioneers Initiative (DEPI)',
    period: 'Jun 2025 to Dec 2025',
    summary:
      'Trained in React.js, JavaScript and Tailwind CSS, and built a medical services application with Node.js and Docker.',
  },
  {
    role: 'Data Labeller',
    org: 'Micro Engineering Tech Inc. (METI)',
    period: 'Oct 2024 to Jan 2025',
    summary: 'Annotated image, video and LiDAR datasets for AI and computer vision applications.',
  },
]

export interface Project {
  title: string
  kind: string
  description: string
  tags: string[]
  sprite: SpriteName
  wide?: boolean
}

export const projects: Project[] = [
  {
    title: 'New Avenue Consultancy',
    kind: 'Corporate site and ERP',
    sprite: 'building',
    wide: true,
    description:
      'A corporate website and ERP system. I built responsive pages with Nuxt, Vue.js, TypeScript and Tailwind CSS, and worked with backend developers on API integration and ERP enhancements.',
    tags: ['Nuxt', 'Vue.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Zamalek Art Gallery',
    kind: 'Art gallery',
    sprite: 'frame',
    description:
      'A gallery website with API integration, improved performance, accessibility, responsiveness and SEO.',
    tags: ['Vue.js', 'APIs', 'SEO', 'Accessibility'],
  },
  {
    title: 'Fillcart',
    kind: 'E-commerce',
    sprite: 'cart',
    description:
      'Maintained a production e-commerce platform through design and functionality audits, resolving UI inconsistencies and refining the experience.',
    tags: ['UI audit', 'Production'],
  },
  {
    title: 'Quills',
    kind: 'B2B e-commerce',
    sprite: 'box',
    description:
      'Contributed to a B2B e-commerce app through UI and functionality audits, with a focus on responsive UI and reusable components.',
    tags: ['Responsive UI', 'Components'],
  },
  {
    title: 'plat',
    kind: 'Recipe app',
    sprite: 'chef',
    description: 'A server-side rendered recipe application built with Nuxt 4, REST APIs and SEO optimization.',
    tags: ['Nuxt 4', 'Vue.js', 'REST APIs', 'SSR'],
  },
  {
    title: 'Expense Tracker',
    kind: 'Finance tool',
    sprite: 'bars',
    description: 'A responsive tracker with real-time calculations and Local Storage persistence.',
    tags: ['Vue 3', 'Local Storage'],
  },
  {
    title: 'Plant Diseases Infection Recognition',
    kind: 'Graduation project, grade A',
    sprite: 'leaf',
    wide: true,
    description:
      'A plant disease detection system built with Faster R-CNN and YOLOv8, serving real-time predictions through a web interface.',
    tags: ['Faster R-CNN', 'YOLOv8', 'Computer vision', 'Web app'],
  },
]

export interface Certificate {
  title: string
  issuer: string
  href: string
}

export const certificates: Certificate[] = [
  {
    title: 'Front-End Web Development',
    issuer: 'DEPI',
    href: 'https://drive.google.com/file/d/1s43DAlH6xG23zKXoK62DQN4ZQ63EnsIC/view?usp=sharing',
  },
  {
    title: 'CI/CD Pipeline Secure and Compliant with GitLab',
    issuer: 'Certificate',
    href: 'https://drive.google.com/file/d/1VKhtH0Uoz-UetDC9QENfebl1iLjqYaw_/view?usp=sharing',
  },
  {
    title: 'UI/UX Design',
    issuer: 'Sprints × Microsoft',
    href: 'https://sprints.ai/en-eg/journeys/learning/ID%20-%20SPR%20-%20PB1947/view-certificate-serial',
  },
  {
    title: 'Technology and Community',
    issuer: 'Intel® Learn',
    href: 'https://drive.google.com/file/d/1OYrAEhS5X4kunP1vAdMC0ihAnq7cLCJY/view?usp=sharing',
  },
]

export const volunteering = {
  title: 'ASU Employment Fair and Support Student Activity',
  summary: 'Supported event registration, attendee reporting, trainer preparation, media and design activities.',
  href: 'https://drive.google.com/file/d/1t4NXrNdTLcGLECuY5-m1iFtYMR1BnPIT/view?usp=sharing',
}

export const education = {
  degree: 'B.Sc. in Computer Science',
  school: 'Ain Shams University, Scientific Computing Department, 2020 to 2024',
  project: 'Graduation project: Plant Diseases Infection Recognition.',
  grade: 'Grade A',
}
