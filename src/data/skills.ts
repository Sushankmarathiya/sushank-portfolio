export interface SkillItem {
  name: string
  note: string
}

export interface SkillCategory {
  id: string
  index: string
  title: string
  tagline: string
  accent: 'blue' | 'coral'
  items: SkillItem[]
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'PROGRAMMING',
    tagline: 'Core languages for computation, algorithms, and application logic.',
    accent: 'blue',
    items: [
      { name: 'Python', note: 'Data workflows, ML experimentation & scripting' },
      { name: 'JavaScript', note: 'Interactive web applications & asynchronous logic' },
      { name: 'Java', note: 'Object-oriented systems & foundational data structures' },
      { name: 'SQL', note: 'Relational querying, schema joins & analytical aggregation' },
    ],
  },
  {
    id: 'data-science-ai',
    index: '02',
    title: 'DATA SCIENCE AND AI',
    tagline: 'Statistical reasoning, predictive modeling, and visual analytics.',
    accent: 'coral',
    items: [
      { name: 'Machine Learning', note: 'Predictive modeling, evaluation & feature engineering' },
      { name: 'Deep Learning', note: 'Neural network foundations & representation learning' },
      { name: 'Data Analysis', note: 'Exploratory analysis, cleaning & trend discovery' },
      { name: 'Pandas', note: 'Structured tabular manipulation & data pipelines' },
      { name: 'NumPy', note: 'Vectorized numerical computing & array operations' },
      { name: 'Scikit-learn', note: 'Model training, pipelines & cross-validation' },
      { name: 'Data Visualization', note: 'Clear visual narratives for complex datasets' },
    ],
  },
  {
    id: 'web-development',
    index: '03',
    title: 'WEB DEVELOPMENT',
    tagline: 'End-to-end interfaces, APIs, and responsive client architectures.',
    accent: 'blue',
    items: [
      { name: 'HTML', note: 'Semantic document structure & web accessibility' },
      { name: 'CSS', note: 'Editorial layouts, responsive grids & visual polish' },
      { name: 'React', note: 'Component-driven interfaces & interactive state' },
      { name: 'Node.js', note: 'Server-side JavaScript runtime & backend services' },
      { name: 'Express.js', note: 'Structured routing, middleware & API endpoints' },
      { name: 'REST APIs', note: 'Clean resource design & client-server integration' },
    ],
  },
  {
    id: 'tools-technologies',
    index: '04',
    title: 'TOOLS AND TECHNOLOGIES',
    tagline: 'Version control, notebooks, and database ecosystems.',
    accent: 'coral',
    items: [
      { name: 'Git', note: 'Branching workflows & clean commit history' },
      { name: 'GitHub', note: 'Repository hosting & collaborative code management' },
      { name: 'VS Code', note: 'Primary engineering environment & debugging' },
      { name: 'Jupyter Notebook', note: 'Interactive data science & ML experimentation' },
      { name: 'MySQL', note: 'Structured relational data storage & indexing' },
      { name: 'MongoDB', note: 'Flexible document storage for modern web apps' },
    ],
  },
]
