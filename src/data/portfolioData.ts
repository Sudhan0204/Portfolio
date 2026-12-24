export type SkillCategoryId =
  | 'backend'
  | 'frontend'
  | 'database'
  | 'programming'
  | 'cloud-ai'
  | 'tools';

export interface PavilionLayer {
  code: string;
  label: string;
  categoryId: SkillCategoryId;
  technologies: string;
  accentTone: 'accent' | 'primary' | 'solid-primary';
  indentClass: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  icon: 'dns' | 'web' | 'database' | 'code' | 'cloud' | 'build';
  items: string[];
}

export interface TimelineSubEntry {
  id: string;
  title: string;
  organization: string;
  duration: string;
  summary?: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  architectureHighlights: string[];
}

export const PROFILE = {
  name: 'Sudharsan R',
  monogram: 'S',
  statusKicker: 'JUNIOR SOFTWARE ENGINEER · COIMBATORE, INDIA',
  headline: 'Junior Software Engineer | Backend Developer',
  bio: 'Junior Software Engineer with 1.5+ years of experience building scalable backend services for a multi-tenant industrial railway operations platform. Engineered 50+ Node.js/Express REST APIs on PostgreSQL and Oracle, offline-first synchronization workflows, and OCR/document-AI integrations. Also delivered a full-stack customer application end to end.',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'sudharsansudhan0204@gmail.com',
  phoneDisplay: '+91 9659415347',
  phoneHref: 'tel:+919659415347',
  resumeHref: '/Sudharsan-R-Resume.pdf',
  portraitPath:
    'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c92852bb-a510-405a-85ab-ffa0fde136a4_1600w.jpg',
  linkedinUrl: 'https://linkedin.com/in/sudharsan-07-10-rs002',
  githubUrl: 'https://github.com/Sudhan0204',
  emailHref: 'mailto:sudharsansudhan0204@gmail.com',
} as const;

export const PAVILION_LAYERS: PavilionLayer[] = [
  {
    code: 'L01',
    label: 'Backend Development',
    categoryId: 'backend',
    technologies: 'Node.js, Express.js, REST APIs, Knex.js, PHP, JWT, RBAC',
    accentTone: 'accent',
    indentClass: '',
  },
  {
    code: 'L02',
    label: 'Frontend Development',
    categoryId: 'frontend',
    technologies: 'React.js, JavaScript (ES6+), HTML5, CSS3, IndexedDB',
    accentTone: 'primary',
    indentClass: 'ml-2',
  },
  {
    code: 'L03',
    label: 'Databases',
    categoryId: 'database',
    technologies: 'PostgreSQL, Oracle, MySQL, MongoDB, SQL',
    accentTone: 'primary',
    indentClass: 'ml-4',
  },
  {
    code: 'L04',
    label: 'Programming Languages',
    categoryId: 'programming',
    technologies: 'JavaScript, Python, Java, SQL, PHP',
    accentTone: 'primary',
    indentClass: 'ml-6',
  },
  {
    code: 'L05',
    label: 'Cloud & AI',
    categoryId: 'cloud-ai',
    technologies: 'AWS (EC2, S3, IAM), OCR / Document-AI Integration, Docker, Linux, Nginx',
    accentTone: 'accent',
    indentClass: 'ml-8',
  },
  {
    code: 'L06',
    label: 'Development Tools',
    categoryId: 'tools',
    technologies: 'Git, GitHub, Postman, LibreOffice Automation',
    accentTone: 'solid-primary',
    indentClass: 'ml-10',
  },
];

export const ABOUT_CARDS = [
  {
    kicker: 'PROFESSIONAL INTRODUCTION',
    body: 'I am a Backend-focused Software Engineer based in Coimbatore, Tamil Nadu, India, with 1.5+ years of hands-on production experience building multi-tenant enterprise platforms and full-stack web applications.',
  },
  {
    kicker: 'JOURNEY & CURRENT EXPERIENCE',
    body: 'Currently working as a Junior Software Engineer at Bright UI Technologies, where I architect and maintain 50+ REST APIs across 10+ modules of an industrial railway operations platform, handling multi-tenant data isolation, offline-first field workflows, and automated document-AI pipelines.',
  },
  {
    kicker: 'EDUCATION',
    body: 'B.E. in Electronics & Communication Engineering from K.S.R. College of Engineering (2020 – 2024).',
  },
  {
    kicker: 'PERSONAL APPROACH',
    body: 'I focus on writing clean, reliable backend logic, optimizing data pipelines for real-world performance, and building resilient offline-capable systems that solve practical operational problems.',
  },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend',
    icon: 'dns',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Knex.js',
      'PHP',
      'JWT',
      'Role-Based Access Control (RBAC)',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'web',
    items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'IndexedDB'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'database',
    items: ['PostgreSQL', 'Oracle', 'MySQL', 'MongoDB', 'SQL'],
  },
  {
    id: 'programming',
    title: 'Programming',
    icon: 'code',
    items: ['JavaScript', 'Python', 'Java', 'SQL', 'PHP'],
  },
  {
    id: 'cloud-ai',
    title: 'Cloud & AI',
    icon: 'cloud',
    items: [
      'AWS (EC2, S3, IAM)',
      'OCR / Document-AI APIs',
      'Docker',
      'Linux',
      'Nginx',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'build',
    items: ['Git', 'GitHub', 'Postman', 'LibreOffice CLI'],
  },
];

export const PRIMARY_EXPERIENCE = {
  role: 'Junior Software Engineer',
  company: 'Bright UI Technologies — Coimbatore, Tamil Nadu',
  duration: 'Apr 2025 – Present',
  bullets: [
    'Built and maintained 50+ REST APIs (Node.js, Express.js, Knex.js) across 10+ modules of a multi-tenant industrial railway operations platform using tenant context isolation, JWT authentication, and RBAC on PostgreSQL and Oracle.',
    'Engineered an offline-first ticket creation workflow using IndexedDB, frontend-generated unique ticket IDs, queue-based synchronization with retry handling, and cached JWT credentials.',
    'Integrated image-based OCR/document-AI through REST APIs with confidence-threshold JSON validation, alongside railcar load inspection and package/inventory management modules.',
    'Optimized an Excel import pipeline (extraction, formula calculation, database insertion) into a single Express.js cron workflow using LibreOffice, reducing processing time from ~10 minutes to under 5 minutes for 5,000 records.',
    'Diagnosed and resolved a production Linux file-permission issue impacting web and mobile workflows; maintained Nginx configurations, staging/production environments, and error-log debugging.',
    'Verified APIs and end-to-end workflows with Postman across controllers, business logic, database queries, and authentication middleware.',
  ],
};

export const INTERNSHIPS_AND_EDUCATION: TimelineSubEntry[] = [
  {
    id: 'prodigy-intern',
    title: 'Java Developer Intern',
    organization: 'Prodigy Info Tech',
    duration: 'Oct 2024',
    summary: 'Built a web scraping application using Java and Jsoup.',
  },
  {
    id: 'smartinternz',
    title: 'Salesforce Developer Virtual Intern',
    organization: 'SmartInternz',
    duration: 'Nov 2023 – Jan 2024',
  },
  {
    id: 'ksr-be',
    title: 'B.E., Electronics & Communication Engineering',
    organization: 'K.S.R. College of Engineering',
    duration: '2020 – 2024',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'team-task-board',
    code: '01',
    title: 'Team Task Board',
    subtitle: 'Collaborative Task Management Platform',
    description:
      'Full-stack collaborative task management application built to organize team activities, assign tasks, and track project progress in real time. Built responsive React.js interfaces connected to RESTful APIs in Node.js and Express.js backed by PostgreSQL.',
    tags: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'REST API'],
    githubUrl: 'https://github.com/Sudhan0204',
    architectureHighlights: [
      'RESTful Node.js & Express.js API endpoints for board state, task assignments, and status updates',
      'Relational PostgreSQL schema preserving task ownership, ordering, and project progress history',
      'Responsive React.js interface synchronized with backend workflow states',
    ],
  },
  {
    id: 'printing-management-system',
    code: '02',
    title: 'Printing Management System (Freelance)',
    subtitle: 'End-to-End Commercial Operations Application',
    description:
      'End-to-end custom web application delivered and deployed for a commercial printing business to manage customers, products, payments, billing, and expenses with automated Excel report exports. Built directly with the client using JWT authentication, RBAC, and relational database constraints.',
    tags: ['React.js', 'PHP', 'MySQL', 'JWT', 'RBAC', 'Excel Export'],
    githubUrl: 'https://github.com/Sudhan0204',
    architectureHighlights: [
      'Delivered end-to-end with direct client collaboration from data modeling through deployment',
      'JWT authentication and Role-Based Access Control (RBAC) across billing, payments, and expense ledgers',
      'Relational MySQL constraints and automated Excel report exports for operational accounting',
    ],
  },
];
