// ─────────────────────────────────────────────────────────────
// All editable site content lives here. Edit text/projects in this
// one file — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const BASE = import.meta.env.BASE_URL // '/resume-porfolio/'

export const profile = {
  name: 'Siddh Shah',
  role: 'Web Developer',
  location: 'Ahmedabad, Gujarat',
  initials: 'SS',
  tagline:
    'Web Developer building clean, reliable backends and interfaces — PHP (Laravel & CodeIgniter) and ReactJS.',
  // Warmer, first-person about paragraph (drafted from the resume summary).
  about: [
    "I'm a web developer based in Ahmedabad with over a year of professional experience plus internships across product and client teams.",
    "I specialize in PHP — Laravel and CodeIgniter — and ReactJS, and I've shipped channel partner portals, CI-based business applications, and client projects end-to-end.",
    "I care most about clean backend logic, well-designed databases, and REST APIs that just work. I like turning fuzzy requirements into reliable, maintainable software.",
  ],
  resumeFile: 'resume.pdf', // sits in /public, served from BASE
}

export const contact = {
  email: 'siddhshah53208@gmail.com',
  phone: '9377676891',
  linkedin: 'https://www.linkedin.com/in/siddh-shah-b8472422b/',
  github: 'https://github.com/SIDDH5320',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export const skills = [
  { group: 'Languages', items: ['Java', 'C++', 'JavaScript', 'PHP'] },
  {
    group: 'Libraries & Frameworks',
    items: ['React.js', 'Next.js', 'Laravel', 'CodeIgniter', 'jQuery', 'Bootstrap'],
  },
  {
    group: 'Web & Database',
    items: ['HTML', 'CSS', 'WordPress', 'RESTful APIs', 'MySQL', 'MongoDB'],
  },
  { group: 'Dev Tools', items: ['VS Code', 'Git', 'Android Studio'] },
  { group: 'Foundations', items: ['DSA', 'OOPS'] },
]

export const experience = [
  {
    company: "Let's Enkindle",
    role: 'Web Developer',
    period: 'Jun 2025 — Present',
    location: 'Ahmedabad',
    points: [
      'Built the PUCHO.ai Channel Partner Portal in Laravel: partner onboarding, lead-conversion tracking across clients, and commission-management workflows.',
      'Developed core backend modules and REST API integrations for EmpowerHH (CodeIgniter).',
      'Implemented backend business logic, DB design and CRUD modules for SG Vetcare / Rakesh Pharma (CodeIgniter).',
    ],
  },
  {
    company: 'Aha Technocrats',
    role: 'Software Developer Intern',
    period: 'Oct 2024 — Apr 2025',
    location: 'Noida',
    points: [
      'Contributed to 5+ client projects across React.js, Laravel, Angular and Vue.js.',
      'Built a fitness e-commerce platform that lifted engagement by 25%, and an aerospace inventory system that cut manual tracking by 40%.',
      'Worked on the AMU-CDOE admission portal (1000+ students) and a golfer social platform (+20% growth).',
    ],
  },
  {
    company: 'Anudip Foundation',
    role: 'Web Development Intern',
    period: 'Sep 2022 — Mar 2023',
    location: 'Ahmedabad',
    points: [
      'Built PHP/Laravel backends with REST APIs.',
      'Optimized MySQL queries, reducing response time by 30%.',
    ],
  },
  {
    company: 'R.S Business Software',
    role: 'PHP Intern',
    period: 'Feb 2022 — Jun 2022',
    location: 'Ahmedabad',
    points: [
      'Worked on a travel e-commerce backend (PHP, Laravel, CodeIgniter).',
      'Handled bug fixes and performance improvements.',
    ],
  },
]

// Described-only cards. Client work is internal/NDA → no screenshots.
export const projects = [
  {
    title: 'PUCHO.ai — Channel Partner Portal',
    blurb:
      'A Laravel portal for partner onboarding, cross-client lead-conversion tracking, and commission-management workflows.',
    tags: ['Laravel', 'PHP', 'MySQL', 'REST API'],
    type: 'Client · Internal',
    links: [],
  },
  {
    title: 'EmpowerHH',
    blurb:
      'Core backend modules and REST API integrations for a healthcare-focused platform, built on CodeIgniter.',
    tags: ['CodeIgniter', 'PHP', 'REST API', 'MySQL'],
    type: 'Client · Internal',
    links: [],
  },
  {
    title: 'SG Vetcare / Rakesh Pharma',
    blurb:
      'Backend business logic, database design and CRUD modules for a pharma/vetcare business application.',
    tags: ['CodeIgniter', 'PHP', 'MySQL'],
    type: 'Client · Internal',
    links: [],
  },
  {
    title: 'Amazon Clone',
    blurb:
      'An e-commerce frontend with product browsing and cart, global state via Redux Toolkit, and Firebase deployment.',
    tags: ['ReactJS', 'Redux Toolkit', 'React Router', 'Firebase'],
    type: 'Personal · Public',
    links: [
      { label: 'GitHub', href: 'https://github.com/SIDDH5320/Amazon_Clone' },
      { label: 'Live', href: 'https://challenge-beee1.web.app/' },
    ],
  },
  {
    title: 'Car Rental by Sid',
    blurb:
      'A car rental site with user authentication, booking and full CRUD, built in core PHP with MySQL.',
    tags: ['Core PHP', 'MySQL'],
    type: 'Personal · Public',
    links: [{ label: 'GitHub', href: 'https://github.com/SIDDH5320/Car-Rental-by-Siddh' }],
  },
]

export const education = {
  school: 'Ahmedabad Institute of Technology',
  degree: 'B.E. Computer Engineering',
  period: '2018 — 2022',
  score: '80.40%',
}

export const trainings = [
  {
    name: 'Coding Ninjas — Full Stack Web Development',
    period: 'Feb 2023 — Feb 2024',
    detail: 'Backend, Frontend, Data Structures',
  },
]
