export interface GitHubRepoItem {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  topics?: string[]
  stargazers_count: number
  forks_count: number
  pushed_at: string
}

export const GITHUB_USERNAME = 'Sushankmarathiya'
export const GITHUB_PROFILE_URL = 'https://github.com/Sushankmarathiya'

/**
 * Seeded with your verified public GitHub repositories so projects render immediately,
 * while ProjectsSection also syncs live with the GitHub API when new public repos are pushed.
 */
export const GITHUB_REPOS_SEED: GitHubRepoItem[] = [
  {
    id: 1485822401,
    name: 'CINEVERSE',
    description:
      'CINEVERSE — AI-powered movie & TV discovery platform built with React, TypeScript, Tailwind CSS, Framer Motion, and Recharts, featuring hybrid AI recommendations, natural-language search, mood discovery, and Taste DNA analytics.',
    html_url: 'https://github.com/Sushankmarathiya/CINEVERSE',
    homepage: null,
    language: 'TypeScript',
    topics: ['react', 'typescript', 'vite', 'tailwindcss', 'framer-motion', 'recharts'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-06T13:53:37Z',
  },
  {
    id: 1430430361,
    name: 'mayainfracore',
    description:
      'Maya Infracore — Full-stack real estate platform with multi-criteria property search, mobile OTP auth, mortgage EMI calculator, live Socket.io chat, and multi-role admin audit trail.',
    html_url: 'https://github.com/Sushankmarathiya/mayainfracore',
    homepage: null,
    language: 'JavaScript',
    topics: ['react', 'nodejs', 'express', 'mongodb', 'socketio', 'jwt'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-05T18:12:41Z',
  },
  {
    id: 1481242256,
    name: 'sushank-portfolio',
    description: 'Personal Animated Developer Portfolio',
    html_url: 'https://github.com/Sushankmarathiya/sushank-portfolio',
    homepage: null,
    language: 'TypeScript',
    topics: ['react', 'vite', 'tailwindcss', 'framer-motion', 'threejs'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-02T20:06:46Z',
  },
]
