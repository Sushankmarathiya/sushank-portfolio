export interface NavItem {
  id: string
  label: string
  index: string
}

export const PROFILE = {
  name: 'Sushank Marathiya',
  monogram: 'SM',
  identityLine: 'Computer Science Engineer | Data Science | AI/ML Developer',
  university: 'SRM Institute of Science and Technology',
  degree: 'B.Tech – Computer Science and Engineering (Data Science)',
  status: 'Final-year student',
  brandStatement: 'Turning Ideas Into Intelligent Digital Experiences.',
  heroHeadline: 'Building Digital Experiences That Make an Impact.',
  heroIntro:
    "I'm Sushank, a developer and technology enthusiast passionate about transforming ideas into intelligent solutions and beautiful digital experiences.",
  roles: [
    'Data Science Developer',
    'AI/ML Enthusiast',
    'Full Stack Developer',
    'Creative Technologist',
  ],
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Data Science',
    'Full Stack Development',
    'Creative Web Development',
    'Interactive Digital Experiences',
  ],
  contactEmail: 'sushankmarathiya45@gmail.com',
  gmailComposeUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=sushankmarathiya45@gmail.com',
  githubUrl: 'https://github.com/Sushankmarathiya',
  linkedinUrl: 'https://www.linkedin.com/in/sushank-marathiya-91b6242a8/',
  resumeUrl: '/resume/Sushank-Marathiya-Resume.pdf',
} as const

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'skills', label: 'Skills', index: '03' },
  { id: 'projects', label: 'Projects', index: '04' },
  { id: 'certificates', label: 'Certificates', index: '05' },
  { id: 'experience', label: 'Experience', index: '06' },
]
