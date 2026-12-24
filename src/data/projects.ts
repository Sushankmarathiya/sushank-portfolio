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
    id: 1509720273,
    name: 'Financial-Fraud-Detection-System',
    description:
      'Explainable FinTech ML platform scoring credit card transactions with Random Forest, XGBoost, and SHAP TreeExplainer, persisted in PostgreSQL via FastAPI + Alembic with a Streamlit + Plotly monitoring dashboard.',
    html_url: 'https://github.com/Sushankmarathiya/Financial-Fraud-Detection-System',
    homepage: null,
    language: 'Python',
    topics: ['python', 'scikit-learn', 'xgboost', 'shap', 'fastapi', 'postgresql', 'streamlit'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-24T06:41:09Z',
  },
  {
    id: 1506897875,
    name: 'Enterprise-AI-Knowledge-Assistant',
    description:
      'NEXUS AI — Multi-tenant Enterprise Knowledge Intelligence Platform built with FastAPI, React, TypeScript, PostgreSQL (RLS), Qdrant, Redis, Hybrid RAG (Ollama/OpenAI), and tool-calling AI Agents.',
    html_url: 'https://github.com/Sushankmarathiya/Enterprise-AI-Knowledge-Assistant',
    homepage: null,
    language: 'Python',
    topics: ['python', 'fastapi', 'react', 'postgresql', 'qdrant', 'redis', 'docker'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-22T09:41:11Z',
  },
  {
    id: 1490940590,
    name: 'Automated-Weather-Data-Engineering-Platform',
    description:
      'DATAFLOW — End-to-end Medallion Lakehouse (Bronze → Silver → Gold) weather intelligence platform across 238 Indian cities using Python, Open-Meteo API, AWS S3, PostgreSQL, Alembic, Apache Airflow, dbt Core, Docker, and Streamlit.',
    html_url: 'https://github.com/Sushankmarathiya/Automated-Weather-Data-Engineering-Platform',
    homepage: null,
    language: 'Python',
    topics: ['python', 'apache-airflow', 'dbt-core', 'postgresql', 'aws-s3', 'docker', 'streamlit'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-17T07:36:23Z',
  },
  {
    id: 1485822401,
    name: 'CINEVERSE',
    description:
      'CINEVERSE — AI-powered movie & TV discovery platform built with React, TypeScript, Tailwind CSS, Framer Motion, and Recharts, featuring hybrid AI recommendations, natural-language search, mood discovery, and Taste DNA analytics.',
    html_url: 'https://github.com/Sushankmarathiya/CINEVERSE',
    homepage: 'https://cineverse-beta-ruddy.vercel.app',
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
    homepage: 'https://mayainfracore.vercel.app',
    language: 'JavaScript',
    topics: ['react', 'nodejs', 'express', 'mongodb', 'socketio', 'jwt'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-08T18:44:46Z',
  },
  {
    id: 1481242256,
    name: 'sushank-portfolio',
    description: 'Personal Animated Developer Portfolio',
    html_url: 'https://github.com/Sushankmarathiya/sushank-portfolio',
    homepage: 'https://sushank-portfolio-delta.vercel.app',
    language: 'TypeScript',
    topics: ['react', 'vite', 'tailwindcss', 'framer-motion', 'threejs'],
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2026-12-08T16:38:54Z',
  },
]
