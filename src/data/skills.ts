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
      { name: 'Python', note: 'Data workflows, FastAPI/Django backends, ETL & ML experimentation' },
      { name: 'TypeScript', note: 'Type-safe React frontends & scalable web architectures' },
      { name: 'JavaScript', note: 'Interactive web applications & asynchronous logic' },
      { name: 'SQL', note: 'PostgreSQL querying, schema joins, RLS & analytical aggregation' },
      { name: 'Java', note: 'Object-oriented systems & foundational data structures' },
    ],
  },
  {
    id: 'data-science-ai',
    index: '02',
    title: 'DATA SCIENCE AND AI',
    tagline: 'Data engineering pipelines, RAG architectures, modeling, and BI analytics.',
    accent: 'coral',
    items: [
      { name: 'Machine Learning', note: 'Predictive modeling, evaluation & feature engineering' },
      { name: 'RAG & AI Agents', note: 'Hybrid dense + BM25 retrieval, citations & tool-calling agents' },
      { name: 'Data Analysis', note: 'Exploratory analysis, cleaning & trend discovery' },
      { name: 'Pandas', note: 'Structured tabular manipulation & data pipelines' },
      { name: 'NumPy', note: 'Vectorized numerical computing & array operations' },
      { name: 'Scikit-learn', note: 'Model training, pipelines & cross-validation' },
      { name: 'Power BI', note: 'Interactive BI dashboards & stakeholder reporting' },
      { name: 'ETL Pipelines', note: 'Bronze-Silver-Gold medallion flows & data modeling' },
      { name: 'Apache Airflow', note: 'DAG orchestration, backfill scheduling & data quality checks' },
      { name: 'dbt Core', note: 'Modular SQL transformations & analytical Gold marts' },
    ],
  },
  {
    id: 'web-development',
    index: '03',
    title: 'WEB DEVELOPMENT',
    tagline: 'End-to-end interfaces, Python & Node APIs, and interactive data apps.',
    accent: 'blue',
    items: [
      { name: 'React', note: 'Component-driven interfaces & interactive state' },
      { name: 'Tailwind CSS', note: 'Utility-first responsive layouts & editorial styling' },
      { name: 'FastAPI', note: 'High-performance async Python APIs, streaming & RBAC' },
      { name: 'Django', note: 'Full-stack Python web platforms & relational database backends' },
      { name: 'Node.js', note: 'Server-side JavaScript runtime & backend services' },
      { name: 'Express.js', note: 'Structured routing, middleware & Socket.io APIs' },
      { name: 'Streamlit', note: 'Interactive Python + Plotly data intelligence dashboards' },
      { name: 'HTML & CSS', note: 'Semantic markup, accessibility & responsive layout systems' },
    ],
  },
  {
    id: 'tools-technologies',
    index: '04',
    title: 'TOOLS AND TECHNOLOGIES',
    tagline: 'Databases, vector stores, cloud storage, containers, and version control.',
    accent: 'coral',
    items: [
      { name: 'PostgreSQL', note: 'Relational warehousing, Alembic migrations & row-level security' },
      { name: 'Qdrant', note: 'Multi-tenant vector search & payload-filtered retrieval' },
      { name: 'Redis', note: 'Async background worker queues & caching' },
      { name: 'MongoDB', note: 'Flexible document storage for modern web apps' },
      { name: 'AWS S3', note: 'Raw-to-processed cloud data lake archiving' },
      { name: 'Docker', note: 'Multi-service containerized stacks & production builds' },
      { name: 'Git & GitHub', note: 'Branching workflows, repositories & clean commit history' },
      { name: 'VS Code', note: 'Primary engineering environment & debugging' },
    ],
  },
]
