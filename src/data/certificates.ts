export interface CertificateItem {
  id: string
  title: string
  issuer: string
  date: string
  category: 'Internship & Training' | 'Data Science & BI' | 'Software & Agile' | 'Communication'
  roleType?: string
  summary?: string
  fileType: 'pdf' | 'image'
  fileUrl: string
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cdot-project-training-2026',
    title: 'Project Trainee — HSS Node Configuration Automation',
    issuer: 'Centre for Development of Telematics (C-DOT), Ministry of Communication',
    date: '08 Jun 2026 – 08 Sep 2026',
    category: 'Internship & Training',
    roleType: 'Internship',
    summary:
      'Completed project training at C-DOT, New Delhi on the development of an automation tool for configuration file generation of the HSS telecom core node (Ref: C-DOT-D/KMG-W/20260375).',
    fileType: 'pdf',
    fileUrl: '/certificates/CDOT-Internship-Certificate.pdf',
  },
  {
    id: 'bleep-ecell-internship',
    title: 'Data Analytics Intern',
    issuer: 'Bleep Education × E-Cell, IIT Bombay',
    date: 'Dec 2025 – Mar 2026',
    category: 'Internship & Training',
    roleType: 'Internship',
    summary:
      'Completed a three-month Data Analytics internship program focused on exploratory data analysis, structured reporting, and actionable insight generation (Student ID: 65894782).',
    fileType: 'pdf',
    fileUrl: '/certificates/Internship Certificate.pdf',
  },
  {
    id: 'bleep-ecell-experience',
    title: 'Data Analytics Experience Certificate',
    issuer: 'Bleep Education × E-Cell, IIT Bombay',
    date: 'Dec 2025 – Mar 2026',
    category: 'Internship & Training',
    roleType: 'Experience',
    summary:
      'Applied Python (Pandas), Excel, data modeling, and interactive Power BI dashboards to clean raw datasets and communicate findings through summary reports.',
    fileType: 'pdf',
    fileUrl: '/certificates/Experience Certification.pdf',
  },
  {
    id: 'bleep-ecell-training',
    title: 'Data Analytics Training Certificate',
    issuer: 'Bleep Education × E-Cell, IIT Bombay',
    date: 'Dec 2025 – Mar 2026',
    category: 'Internship & Training',
    roleType: 'Training',
    summary:
      'Completed structured practical training across Data Analytics workflows, data preparation, and business visualization.',
    fileType: 'pdf',
    fileUrl: '/certificates/Training certificate.pdf',
  },
  {
    id: 'infosys-data-science',
    title: 'Data Science',
    issuer: 'Infosys Springboard',
    date: 'Feb 24, 2026',
    category: 'Data Science & BI',
    fileType: 'pdf',
    fileUrl: '/certificates/Data Science - infosys.pdf',
  },
  {
    id: 'infosys-power-bi-professionals',
    title: 'Power BI for Business Professionals',
    issuer: 'Infosys Springboard',
    date: 'Feb 25, 2026',
    category: 'Data Science & BI',
    fileType: 'pdf',
    fileUrl: '/certificates/Power BI for Business Professionals - infosys.pdf',
  },
  {
    id: 'infosys-excel',
    title: 'Excel',
    issuer: 'Infosys Springboard',
    date: 'Feb 28, 2026',
    category: 'Data Science & BI',
    fileType: 'pdf',
    fileUrl: '/certificates/Excel - infosys.pdf',
  },
  {
    id: 'infosys-learning-power-bi',
    title: 'Learning Microsoft Power BI',
    issuer: 'Infosys Springboard',
    date: 'Jun 20, 2025',
    category: 'Data Science & BI',
    fileType: 'pdf',
    fileUrl: '/certificates/Learning Microsoft Power Bi - infosys.pdf',
  },
  {
    id: 'infosys-dbms',
    title: 'Database Management System - Science Graduates',
    issuer: 'Infosys Springboard',
    date: 'Jun 20, 2025',
    category: 'Data Science & BI',
    fileType: 'pdf',
    fileUrl: '/certificates/Database Management System - Science Graduates.pdf',
  },
  {
    id: 'infosys-er-modeling',
    title: 'Introduction to Entity Relationship ER Modeling',
    issuer: 'Infosys Springboard',
    date: 'Jun 14, 2025',
    category: 'Data Science & BI',
    fileType: 'pdf',
    fileUrl: '/certificates/Introduction to Entity Relationship ER Modeling.pdf',
  },
  {
    id: 'infosys-multidimensional-modeling',
    title: 'Multidimensional Data Modeling',
    issuer: 'Infosys Springboard',
    date: 'Jun 9, 2025',
    category: 'Data Science & BI',
    fileType: 'pdf',
    fileUrl: '/certificates/Multidimensional Data Modeling__INFOSYS.pdf',
  },
  {
    id: 'infosys-business-intelligence',
    title: 'Introduction to Business Intelligence',
    issuer: 'Infosys Springboard',
    date: 'Jun 2, 2025',
    category: 'Data Science & BI',
    fileType: 'pdf',
    fileUrl: '/certificates/Introduction to Business Intelligence__INFOSYS.pdf',
  },
  {
    id: 'infosys-se-agile',
    title: 'Software Engineering and Agile Software Development',
    issuer: 'Infosys Springboard',
    date: 'Jun 23, 2025',
    category: 'Software & Agile',
    fileType: 'pdf',
    fileUrl: '/certificates/Software Engineering and Agile software development- infosys.pdf',
  },
  {
    id: 'infosys-agile-scrum',
    title: 'Agile Scrum in Practice',
    issuer: 'Infosys Springboard',
    date: 'Jun 22, 2025',
    category: 'Software & Agile',
    fileType: 'pdf',
    fileUrl: '/certificates/Agile Scrum in Practice - infosys.pdf',
  },
  {
    id: 'infosys-presentations',
    title: 'High Impact Presentations',
    issuer: 'Infosys Springboard',
    date: 'Jun 28, 2025',
    category: 'Communication',
    fileType: 'pdf',
    fileUrl: '/certificates/High Impact Presentations- infosys.pdf',
  },
  {
    id: 'infosys-email-writing',
    title: 'Email Writing Skills',
    issuer: 'Infosys Springboard',
    date: 'Jun 24, 2025',
    category: 'Communication',
    fileType: 'pdf',
    fileUrl: '/certificates/Email Writing Skills-infosys.pdf',
  },
]
