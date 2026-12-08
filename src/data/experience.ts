export interface ExperienceEntry {
  id: string
  role: string
  organization: string
  period: string
  type: 'Internship' | 'Experience' | 'Achievement'
  summary: string
}

export const EDUCATION = {
  degree: 'B.Tech – Computer Science and Engineering (Data Science)',
  institution: 'SRM Institute of Science and Technology',
  status: 'Final-year student',
  summary:
    'Pursuing undergraduate studies in Computer Science and Engineering with a Data Science specialization, building strong foundations in algorithms, machine learning, data analysis, and full stack web engineering.',
} as const

/**
 * Add verified internships, roles, or achievements below when ready.
 * Kept empty by default so no fabricated experience or achievements are displayed.
 */
export const EXPERIENCE_ITEMS: ExperienceEntry[] = []
